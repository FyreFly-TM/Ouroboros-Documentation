/* Playground code editor: a textarea for input, selection, undo and accessibility, under a layer that draws only the
   visible lines with Ouroboros colours, bracket matching and diagnostic squiggles, beside a line-number gutter.
   The text helpers are pure (offsets in, edits out) so the tests run them without a browser; create() wires them to the page.
   An edit is {from, to, insert, selectionStart, selectionEnd}: replace text[from..to) with insert, then select. */
(root => {
  const INDENT = '    ';
  const TAB_WIDTH = 4;
  const OPENERS = {'(': ')', '[': ']', '{': '}'};
  const CLOSERS = {')': '(', ']': '[', '}': '{'};
  const QUOTES = new Set(['"', '\'']);
  /* Bracket matching looks this many lines away from the caret at most, so moving the caret in a huge file stays instant. */
  const MATCH_SCAN_LINES = 5000;
  /* Lines drawn above and below the visible ones, so fast scrolling never shows undrawn text. */
  const OVERSCAN_LINES = 6;

  const KEYWORDS = new Set(['node', 'end', 'In', 'Out', 'struct', 'record', 'Import', 'and', 'or', 'not', 'is', 'true', 'false']);
  const TYPES = new Set(['bool', 'string', 'char', 'List', 'Int8', 'Int16', 'Int32', 'Int64', 'UInt8', 'UInt16', 'UInt32', 'UInt64', 'Float32', 'Float64']);
  const CALLS = new Set(['Print', 'Exit', 'main']);
  const TOKEN = /\/\/.*|"(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?|\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|\]~>|->|<-|~>|:=|=:|-\[|\]-|~\[|\.\.|\*\*|<<=|>>=|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|<<|>>|[-+*/%=<>!&|^]/g;
  const WORD = /[A-Za-z0-9_]/;

  const escapeHtml = text => text.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  /* The coloured parts of one line as [from, to, kind]; Ouroboros strings and comments never span lines. */
  function tokenizeLine(line) {
    const tokens = [];
    for (const match of line.matchAll(TOKEN)) {
      const text = match[0];
      const first = text[0];
      let kind;
      if (text.startsWith('//')) kind = 'comment';
      else if (first === '"' || first === '\'') kind = 'string';
      else if (/\d/.test(first)) kind = 'number';
      else if (WORD.test(first)) kind = KEYWORDS.has(text) ? 'keyword' : TYPES.has(text) ? 'type' : CALLS.has(text) ? 'call' : null;
      else kind = 'op';
      if (kind) tokens.push([match.index, match.index + text.length, kind]);
    }
    return tokens;
  }

  const CLOSED_QUOTE = /^(["'])(?:\\.|(?!\1)[^\\])*\1$/;

  /* What column `at` (0-based, between characters) of a line is inside: {kind: 'comment'}, {kind: 'string', quote}, or null for code. */
  function contextAt(line, at) {
    for (const [from, to, kind] of tokenizeLine(line)) {
      if (at <= from) break;
      if (kind === 'comment') return {kind};
      if (kind === 'string' && (at < to || !CLOSED_QUOTE.test(line.slice(from, to)))) return {kind, quote: line[from]};
    }
    return null;
  }

  /* Columns of the brackets of a line that are code, not part of a string or comment. */
  function bracketColumns(line) {
    const skip = tokenizeLine(line).filter(([, , kind]) => kind === 'comment' || kind === 'string');
    const found = [];
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if ((OPENERS[c] || CLOSERS[c]) && !skip.some(([from, to]) => i >= from && i < to)) found.push(i);
    }
    return found;
  }

  function lineStartOf(text, offset) { return text.lastIndexOf('\n', offset - 1) + 1; }
  function lineEndOf(text, offset) { const end = text.indexOf('\n', offset); return end === -1 ? text.length : end; }

  /* 1-based line and column of an offset. */
  function positionOf(text, offset) {
    let line = 1;
    for (let i = text.indexOf('\n'); i !== -1 && i < offset; i = text.indexOf('\n', i + 1)) line++;
    return {line, column: offset - lineStartOf(text, offset) + 1};
  }

  /* Offset of a 1-based line and column, clamped to the text. */
  function offsetOf(text, line, column) {
    let start = 0;
    for (let row = 1; row < line; row++) {
      const next = text.indexOf('\n', start);
      if (next === -1) break;
      start = next + 1;
    }
    return start + Math.min(Math.max((column || 1) - 1, 0), lineEndOf(text, start) - start);
  }

  const leadingIndent = line => /^[ \t]*/.exec(line)[0];
  const codeOf = line => {
    let code = '';
    let last = 0;
    for (const [from, to, kind] of tokenizeLine(line)) {
      if (kind !== 'comment' && kind !== 'string') continue;
      code += line.slice(last, from) + (kind === 'string' ? ' '.repeat(to - from) : '');
      last = to;
    }
    return code + line.slice(last);
  };
  const isBlockOpener = code => /^\s*(?:(?:struct|record)\s+)?node\b/.test(code) && !/\bend\s*$/.test(code);

  /* True when the next line should be indented one level deeper: a node header, or more brackets opened than closed. */
  function opensBlock(line) {
    const code = codeOf(line);
    if (isBlockOpener(code)) return true;
    let depth = 0;
    for (const c of code) {
      if (OPENERS[c]) depth++;
      else if (CLOSERS[c]) depth = Math.max(0, depth - 1);
    }
    return depth > 0;
  }

  /* Indentation of the node header an `end` on the line starting at `lineStart` closes, or null when there is none. */
  function blockOpenerIndent(text, lineStart) {
    let depth = 0;
    let end = lineStart - 1;
    for (let scanned = 0; end >= 0 && scanned < MATCH_SCAN_LINES; scanned++) {
      const start = lineStartOf(text, end);
      const code = codeOf(text.slice(start, end));
      if (/^\s*end\b/.test(code)) depth++;
      else if (isBlockOpener(code)) {
        if (depth === 0) return leadingIndent(code);
        depth--;
      }
      end = start - 1;
    }
    return null;
  }

  /* Offset of the bracket that pairs with the one at `offset`, or -1. Brackets in strings and comments do not count. */
  function pairOf(text, offset) {
    const c = text[offset];
    const forward = Boolean(OPENERS[c]);
    const open = forward ? c : CLOSERS[c];
    const close = OPENERS[open];
    let depth = 0;
    let start = lineStartOf(text, offset);
    for (let scanned = 0; scanned < MATCH_SCAN_LINES; scanned++) {
      const end = lineEndOf(text, start);
      const line = text.slice(start, end);
      let columns = bracketColumns(line).filter(col => line[col] === open || line[col] === close);
      if (!forward) columns = columns.reverse();
      for (const col of columns) {
        const at = start + col;
        if (forward ? at < offset : at > offset) continue;
        depth += (line[col] === open) === forward ? 1 : -1;
        if (depth === 0) return at;
      }
      if (forward ? end >= text.length : start === 0) return -1;
      start = forward ? end + 1 : lineStartOf(text, start - 1);
    }
    return -1;
  }

  const isCodeBracket = (text, offset) => {
    const start = lineStartOf(text, offset);
    return bracketColumns(text.slice(start, lineEndOf(text, start))).includes(offset - start);
  };

  /* The bracket pair at the caret as [open, close] offsets: the bracket just before the caret first, then the one after it. */
  function matchBracket(text, caret) {
    for (const at of [caret - 1, caret]) {
      if (at < 0 || at >= text.length || !(OPENERS[text[at]] || CLOSERS[text[at]]) || !isCodeBracket(text, at)) continue;
      const other = pairOf(text, at);
      if (other !== -1) return at < other ? [at, other] : [other, at];
    }
    return null;
  }

  /* Columns [from, to) to underline for a diagnostic at a 1-based column: the word, string or character there,
     or the last character of the line when the column is past its end; null for an empty line. */
  function diagnosticRange(line, column) {
    const at = Math.max(0, (column || 1) - 1);
    if (at >= line.length || /\s/.test(line[at])) {
      const trimmed = line.trimEnd();
      if (at < line.length && trimmed.length > at) return [at, at + 1];
      return trimmed.length ? [trimmed.length - 1, trimmed.length] : null;
    }
    const token = tokenizeLine(line).find(([from, to]) => at >= from && at < to);
    if (token) return [token[0], token[1]];
    let end = at + 1;
    if (WORD.test(line[at])) while (end < line.length && WORD.test(line[end])) end++;
    return [at, end];
  }

  /* HTML for one line: token colours plus decorations [{from, to, className}] that may overlap them and each other. */
  function renderLine(line, decorations = []) {
    if (!line && !decorations.length) return '';
    const cuts = new Set([0, line.length]);
    const tokens = tokenizeLine(line);
    for (const [from, to] of tokens) { cuts.add(from); cuts.add(to); }
    for (const d of decorations) { cuts.add(Math.max(0, Math.min(d.from, line.length))); cuts.add(Math.max(0, Math.min(d.to, line.length))); }
    const points = [...cuts].sort((a, b) => a - b);
    let html = '';
    for (let i = 0; i < points.length - 1; i++) {
      const from = points[i];
      const to = points[i + 1];
      if (from === to) continue;
      const token = tokens.find(([a, b]) => from >= a && to <= b);
      const classes = [token ? `tok-${token[2]}` : '', ...decorations.filter(d => from >= d.from && to <= d.to).map(d => d.className)].filter(Boolean);
      const text = escapeHtml(line.slice(from, to));
      html += classes.length ? `<span class="${classes.join(' ')}">${text}</span>` : text;
    }
    return html;
  }

  const edit = (from, to, insert, selectionStart, selectionEnd = selectionStart) => ({from, to, insert, selectionStart, selectionEnd});

  /* Enter: keep the line's indentation, one level more after a node header or an open bracket; between a bracket pair the
     closing bracket moves to its own line. */
  function enter(text, start, end) {
    const lineStart = lineStartOf(text, start);
    const before = text.slice(lineStart, start);
    const lead = leadingIndent(before);
    const deeper = opensBlock(before) ? INDENT : '';
    if (start === end && text[start] && OPENERS[text[start - 1]] === text[start] && !contextAt(before, before.length - 1)) {
      const inner = `\n${lead}${INDENT}`;
      return edit(start, end, `${inner}\n${lead}`, start + inner.length);
    }
    const insert = `\n${lead}${deeper}`;
    return edit(start, end, insert, start + insert.length);
  }

  /* Rewrites every line touched by the selection. change(line) gives {line, at, delta}: the new line, the column where text
     was inserted or removed, and how many characters were (negative for removed). A caret or selection edge after that
     column moves with the text; one at or before it stays, so a selection of whole lines keeps covering them. */
  function editLines(text, start, end, change) {
    const lineStart = lineStartOf(text, start);
    const blockEnd = lineEndOf(text, end > start && text[end - 1] === '\n' ? end - 1 : end);
    const lines = text.slice(lineStart, blockEnd).split('\n');
    const changes = lines.map(change);
    const insert = changes.map(c => c.line).join('\n');
    if (insert === lines.join('\n')) return null;
    const move = offset => {
      if (offset > blockEnd) return offset + insert.length - (blockEnd - lineStart);
      let oldStart = lineStart;
      let newStart = lineStart;
      for (let i = 0; i < lines.length; i++) {
        if (offset <= oldStart + lines[i].length) {
          const column = offset - oldStart;
          const {at, delta} = changes[i];
          return newStart + (column <= at ? column : Math.max(at, column + delta));
        }
        oldStart += lines[i].length + 1;
        newStart += changes[i].line.length + 1;
      }
      return newStart;
    };
    return edit(lineStart, blockEnd, insert, move(start), move(end));
  }

  /* Tab and Shift+Tab. Without a multi-line selection Tab inserts spaces to the next tab stop; otherwise every selected
     line moves one level. */
  function indent(text, start, end, outdent) {
    const lineStart = lineStartOf(text, start);
    if (!outdent && !text.slice(start, end).includes('\n')) {
      const spaces = ' '.repeat(TAB_WIDTH - ((start - lineStart) % TAB_WIDTH));
      return edit(start, end, spaces, start + spaces.length);
    }
    return editLines(text, start, end, line => {
      if (!outdent) return line ? {line: INDENT + line, at: 0, delta: INDENT.length} : {line, at: 0, delta: 0};
      const removed = /^(?: {1,4}|\t)?/.exec(line)[0].length;
      return {line: line.slice(removed), at: 0, delta: -removed};
    });
  }

  /* Ctrl+/: comments the selected lines out with `// `, or uncomments them when every non-blank one is a comment. */
  function toggleComment(text, start, end) {
    const lineStart = lineStartOf(text, start);
    const blockEnd = lineEndOf(text, end > start && text[end - 1] === '\n' ? end - 1 : end);
    const filled = text.slice(lineStart, blockEnd).split('\n').filter(line => line.trim());
    if (!filled.length) return null;
    const commented = filled.every(line => line.trimStart().startsWith('//'));
    const column = Math.min(...filled.map(line => leadingIndent(line).length));
    return editLines(text, start, end, line => {
      if (!line.trim()) return {line, at: 0, delta: 0};
      if (!commented) return {line: `${line.slice(0, column)}// ${line.slice(column)}`, at: column, delta: 3};
      const at = leadingIndent(line).length;
      const marker = line.startsWith('// ', at) ? 3 : 2;
      return {line: line.slice(0, at) + line.slice(at + marker), at, delta: -marker};
    });
  }

  /* A typed character with editor behaviour, or null to let the browser insert it: brackets and quotes close themselves and
     wrap a selection, a typed closer steps over the same closer, and `end` or a closer typed first on a line lines up
     with what it closes. Nothing happens inside strings and comments. */
  function typeChar(text, start, end, ch) {
    const lineStart = lineStartOf(text, start);
    const lineEnd = lineEndOf(text, end);
    const before = text.slice(lineStart, start);
    const after = text.slice(end, lineEnd);
    const next = text[end];
    const inside = contextAt(text.slice(lineStart, lineEnd), start - lineStart);
    if (inside) return QUOTES.has(ch) && inside.quote === ch && next === ch && start === end ? edit(start, start, '', start + 1) : null;
    const freeAfter = next === undefined || next === '\n' || /\s/.test(next) || Boolean(CLOSERS[next]) || next === ',';

    if (OPENERS[ch] || QUOTES.has(ch)) {
      const close = OPENERS[ch] || ch;
      if (start !== end) {
        const selected = text.slice(start, end);
        return edit(start, end, `${ch}${selected}${close}`, start + 1, end + 1);
      }
      if (!freeAfter || (QUOTES.has(ch) && WORD.test(text[start - 1] || ''))) return null;
      return edit(start, start, `${ch}${close}`, start + 1);
    }

    if (CLOSERS[ch] && start === end) {
      if (next === ch) return edit(start, start, '', start + 1);
      if (!before.trim()) {
        const lead = closerIndent(text, start, ch);
        if (lead !== null && lead !== before) return edit(lineStart, start, `${lead}${ch}`, lineStart + lead.length + 1);
      }
      return null;
    }

    if (ch === 'd' && start === end && before.trim() === 'en' && !after.trim()) {
      const lead = blockOpenerIndent(text, lineStart);
      if (lead !== null && lead !== leadingIndent(before)) return edit(lineStart, start, `${lead}end`, lineStart + lead.length + 3);
    }
    return null;
  }

  /* Indentation of the line holding the unmatched opener that `closer`, typed at `offset`, would close. */
  function closerIndent(text, offset, closer) {
    const probe = `${text.slice(0, offset)}${closer}${text.slice(offset)}`;
    const open = pairOf(probe, offset);
    if (open === -1) return null;
    const start = lineStartOf(probe, open);
    return leadingIndent(probe.slice(start, open));
  }

  /* Backspace: deletes an empty bracket or quote pair together, and spaces back to the previous tab stop in indentation. */
  function backspace(text, start, end) {
    if (start !== end || start === 0) return null;
    const prev = text[start - 1];
    const lineStart = lineStartOf(text, start);
    const before = text.slice(lineStart, start);
    const pairCode = !contextAt(text.slice(lineStart, lineEndOf(text, start)), before.length - 1);
    if (pairCode && ((OPENERS[prev] && OPENERS[prev] === text[start]) || (QUOTES.has(prev) && text[start] === prev))) {
      return edit(start - 1, start + 1, '', start - 1);
    }
    if (before.length >= 2 && /^ +$/.test(before)) {
      const remove = ((before.length - 1) % TAB_WIDTH) + 1;
      return edit(start - remove, start, '', start - remove);
    }
    return null;
  }

  /* ----------------------------------------------------------------- browser editor */

  function create(host, options = {}) {
    const onChange = options.onChange || (() => {});
    const onCursor = options.onCursor || (() => {});
    host.classList.add('ide-editor');
    host.innerHTML = '<div class="ide-gutter" aria-hidden="true"><div class="ide-gutter-lines"></div></div>'
      + '<div class="ide-code"><div class="ide-cursorline" aria-hidden="true"></div><div class="ide-layer" aria-hidden="true"><div class="ide-lines"></div></div>'
      + '<textarea class="ide-input" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off" aria-multiline="true"></textarea></div>';
    const gutter = host.querySelector('.ide-gutter');
    const gutterLines = host.querySelector('.ide-gutter-lines');
    const code = host.querySelector('.ide-code');
    const cursorLine = host.querySelector('.ide-cursorline');
    const layer = host.querySelector('.ide-lines');
    const area = host.querySelector('.ide-input');
    area.setAttribute('aria-label', options.label || 'Source code');

    let cachedText = null;
    let lines = [''];
    let diagnostics = new Map();
    let frame = 0;
    let tabEscapes = false;
    let metrics = null;

    const measure = () => {
      const style = getComputedStyle(area);
      metrics = {lineHeight: parseFloat(style.lineHeight) || 20, padTop: parseFloat(style.paddingTop) || 0, padLeft: parseFloat(style.paddingLeft) || 0};
    };
    const linesOf = () => {
      if (area.value !== cachedText) { cachedText = area.value; lines = cachedText.split('\n'); }
      return lines;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };

    function cursor() {
      const text = area.value;
      const head = area.selectionDirection === 'backward' ? area.selectionStart : area.selectionEnd;
      const {line, column} = positionOf(text, head);
      return {line, column, selected: Math.abs(area.selectionEnd - area.selectionStart)};
    }

    function render() {
      frame = 0;
      if (!metrics) measure();
      const all = linesOf();
      const {lineHeight, padTop} = metrics;
      const top = area.scrollTop;
      const first = Math.max(0, Math.floor((top - padTop) / lineHeight) - OVERSCAN_LINES);
      const last = Math.min(all.length, Math.ceil((top + area.clientHeight) / lineHeight) + OVERSCAN_LINES);
      const text = area.value;
      const focused = document.activeElement === area;
      const pair = focused && area.selectionStart === area.selectionEnd ? matchBracket(text, area.selectionStart) : null;
      const pairAt = pair ? pair.map(offset => positionOf(text, offset)) : [];
      const current = cursor().line;
      let body = '';
      let numbers = '';
      for (let i = first; i < last; i++) {
        const row = i + 1;
        const decorations = [];
        for (const p of pairAt) if (p.line === row) decorations.push({from: p.column - 1, to: p.column, className: 'ide-bracket'});
        const marks = diagnostics.get(row) || [];
        for (const d of marks) {
          const range = diagnosticRange(all[i], d.column);
          if (range) decorations.push({from: range[0], to: range[1], className: d.severity === 'error' ? 'ide-squiggle-error' : 'ide-squiggle-warning'});
        }
        body += `<div class="ide-line">${renderLine(all[i], decorations)}</div>`;
        const worst = marks.some(d => d.severity === 'error') ? 'error' : marks.length ? 'warning' : '';
        const title = marks.length ? ` title="${escapeHtml(marks.map(d => `${d.code ? `${d.code}: ` : ''}${d.message}`).join('\n'))}"` : '';
        numbers += `<div class="ide-ln${row === current ? ' is-current' : ''}${worst ? ` has-${worst}` : ''}" data-line="${row}"${title}>${row}</div>`;
      }
      layer.innerHTML = body;
      gutterLines.innerHTML = numbers;
      const offsetY = padTop + first * lineHeight - top;
      layer.style.transform = `translate(${-area.scrollLeft}px, ${offsetY}px)`;
      gutterLines.style.transform = `translateY(${offsetY}px)`;
      gutter.style.setProperty('--ide-digits', String(Math.max(2, String(all.length).length)));
      cursorLine.style.transform = `translateY(${padTop + (current - 1) * lineHeight - top}px)`;
      cursorLine.hidden = area.disabled || area.selectionStart !== area.selectionEnd;
    }

    function apply(change) {
      if (!change) return false;
      area.focus();
      if (change.from === change.to && change.insert === '') {
        area.setSelectionRange(change.selectionStart, change.selectionEnd);
      } else {
        area.setSelectionRange(change.from, change.to);
        const done = change.insert === '' ? document.execCommand('delete') : document.execCommand('insertText', false, change.insert);
        if (!done || area.value.slice(change.from, change.from + change.insert.length) !== change.insert) {
          area.setRangeText(change.insert, change.from, change.to, 'end');
          area.dispatchEvent(new Event('input', {bubbles: true}));
        }
        area.setSelectionRange(change.selectionStart, change.selectionEnd);
      }
      changedCursor();
      return true;
    }

    function changedCursor() {
      onCursor(cursor());
      schedule();
    }

    area.addEventListener('keydown', event => {
      if (event.isComposing || area.disabled) return;
      const {selectionStart: start, selectionEnd: end, value: text} = area;
      const plain = !event.ctrlKey && !event.metaKey && !event.altKey;
      if (event.key === 'Escape') { tabEscapes = true; return; }
      if (event.key === 'Tab' && plain) {
        if (tabEscapes) { tabEscapes = false; return; }
        event.preventDefault();
        apply(indent(text, start, end, event.shiftKey));
        return;
      }
      tabEscapes = false;
      const comment = (event.ctrlKey || event.metaKey) && !event.altKey && event.key === '/';
      let change = null;
      if (comment) change = toggleComment(text, start, end);
      else if (event.key === 'Enter' && plain && !event.shiftKey) change = enter(text, start, end);
      else if (event.key === 'Backspace' && plain && !event.shiftKey) change = backspace(text, start, end);
      else if (event.key.length === 1 && plain) change = typeChar(text, start, end, event.key);
      if (change || comment) event.preventDefault();
      apply(change);
    });
    area.addEventListener('input', () => {
      if (diagnostics.size) diagnostics = new Map();
      onChange(area.value);
      changedCursor();
    });
    area.addEventListener('scroll', schedule);
    for (const type of ['select', 'keyup', 'pointerup', 'focus', 'blur']) area.addEventListener(type, changedCursor);
    const selectionChanged = () => { if (document.activeElement === area) changedCursor(); };
    document.addEventListener('selectionchange', selectionChanged);
    gutter.addEventListener('pointerdown', event => {
      const row = event.target.closest('.ide-ln');
      if (!row || area.disabled) return;
      event.preventDefault();
      const text = area.value;
      const start = offsetOf(text, Number(row.dataset.line), 1);
      const lineEnd = lineEndOf(text, start);
      area.focus({preventScroll: true});
      area.setSelectionRange(start, lineEnd < text.length ? lineEnd + 1 : lineEnd);
      changedCursor();
    });
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { measure(); schedule(); }) : null;
    if (resize) resize.observe(code);

    return {
      element: host,
      textarea: area,
      get value() { return area.value; },
      /* Shows a file; `view` restores the selection and scroll it had. */
      setDocument(text, view = null, label = '') {
        area.disabled = text === null;
        area.value = text === null ? '' : text;
        diagnostics = new Map();
        area.setAttribute('aria-label', label || options.label || 'Source code');
        area.setSelectionRange(view ? view.selectionStart : 0, view ? view.selectionEnd : 0);
        area.scrollTop = view ? view.scrollTop : 0;
        area.scrollLeft = view ? view.scrollLeft : 0;
        measure();
        changedCursor();
      },
      view() {
        return {selectionStart: area.selectionStart, selectionEnd: area.selectionEnd, scrollTop: area.scrollTop, scrollLeft: area.scrollLeft};
      },
      /* Marks diagnostics [{line, column, severity, code, message}] in the gutter and under the text until the next edit. */
      setDiagnostics(list) {
        diagnostics = new Map();
        for (const d of list) {
          if (!diagnostics.has(d.line)) diagnostics.set(d.line, []);
          diagnostics.get(d.line).push(d);
        }
        schedule();
      },
      /* Puts the caret at a 1-based line and column and scrolls it a third of the way down the editor. */
      reveal(line, column) {
        const offset = offsetOf(area.value, line, column);
        area.focus({preventScroll: true});
        area.setSelectionRange(offset, offset);
        if (!metrics) measure();
        const row = positionOf(area.value, offset).line;
        area.scrollTop = Math.max(0, (row - 1) * metrics.lineHeight - area.clientHeight / 3);
        changedCursor();
      },
      focus() { if (!area.disabled) area.focus({preventScroll: true}); },
      cursor,
      refresh() { measure(); schedule(); },
      destroy() {
        document.removeEventListener('selectionchange', selectionChanged);
        if (resize) resize.disconnect();
        if (frame) cancelAnimationFrame(frame);
      }
    };
  }

  root.OURO_PLAYGROUND_EDITOR = {
    INDENT, tokenizeLine, renderLine, positionOf, offsetOf, opensBlock, blockOpenerIndent, matchBracket, diagnosticRange,
    enter, indent, toggleComment, typeChar, backspace, create
  };
})(typeof window === 'undefined' ? globalThis : window);
