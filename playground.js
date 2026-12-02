/* Playground page: edits a program in the browser and runs it with the encrypted in-browser interpreter
   (playground-engine.js). */
(() => {
  const {add, section, esc} = window.OURO_DOC_HELPERS;

  const TOKEN_KEY = 'ouro-playground-token';
  const SOURCE_KEY = 'ouro-playground-source';
  const FILES_KEY = 'ouro-playground-files';
  const DEFAULT_SOURCE = '// Edit this program, then press Ctrl+Enter to run it\nnode main\n    "Hello from the playground\\n" -> Print\nend\n';
  const CATEGORY_LABELS = {
    overview: 'Overview', quickstart: 'Getting started', 'tokens-kw': 'Keywords', 'tokens-op': 'Operators',
    'tokens-punct': 'Punctuation', 'tokens-lit': 'Literals', guide: 'Language guide', stdlib: 'Standard library',
    cookbook: 'Cookbook', opt: 'Optimization', errors: 'Compiler errors'
  };
  const INDENT = '    ';

  const session = {
    get(key) { try { return sessionStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { sessionStorage.setItem(key, value); } catch { /* storage unavailable: the token then lives only until the next page change */ } },
    remove(key) { try { sessionStorage.removeItem(key); } catch { /* nothing stored to remove */ } }
  };
  const fmt = n => Number(n).toLocaleString('en-US');
  const byteLength = text => new TextEncoder().encode(text).length;

  function exampleOptions() {
    const examples = window.OURO_EXAMPLES || {};
    const groups = new Map();
    Object.entries(examples).forEach(([id, item]) => {
      const category = id.split('/')[0];
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category).push([id, item]);
    });
    return [...groups].map(([category, items]) =>
      `<optgroup label="${esc(CATEGORY_LABELS[category] || category)}">${items.map(([id, item]) =>
        `<option value="${esc(id)}">${esc(item.title)}${item.errorCode ? ` (${esc(item.errorCode)})` : ''}</option>`).join('')}</optgroup>`
    ).join('');
  }

  function lineNumbers(text, errorLines) {
    const count = text.split('\n').length;
    let html = '';
    for (let i = 1; i <= count; i++) html += `<span class="pg-ln${errorLines.has(i) ? ' err' : ''}">${i}</span>`;
    return html;
  }

  function mount(root, ui) {
    const app = root.querySelector('#pg-app');
    if (!app) return;
    let engine = null;
    let limits = null;
    let token = session.get(TOKEN_KEY);
    let busy = false;
    let errorLines = new Set();
    let editor = null;
    let siblings = readSiblings();

    const alive = () => app.isConnected;
    const show = html => { editor = null; app.innerHTML = html; };

    function readSiblings() {
      try {
        const saved = JSON.parse(session.get(FILES_KEY) || '{}');
        return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
      } catch { return {}; }
    }

    function setSiblings(files) {
      siblings = files;
      session.set(FILES_KEY, JSON.stringify(files));
      renderSiblings();
    }

    function renderSiblings() {
      if (!editor) return;
      const names = Object.keys(siblings).sort();
      editor.files.hidden = names.length === 0;
      editor.files.innerHTML = names.length
        ? `<summary>Imported .nod files (${names.length})</summary>${names.map(name => `<p class="pg-file-name">${esc(name)}</p><pre class="pg-file"><code>${esc(siblings[name])}</code></pre>`).join('')}`
        : '';
    }

    function showChecking() {
      show('<p class="pg-checking" role="status">Loading the Playground…</p>');
    }

    const withCode = outcome => `${outcome.message} (Error code ${outcome.code})`;

    function showOffline(outcome) {
      show(`<div class="callout warning"><strong>Playground unavailable right now</strong>${esc(outcome.message)}<span class="pg-errcode">Error code ${esc(outcome.code)}</span></div><div class="button-row"><button class="button secondary" type="button" data-pg="recheck">Try again</button></div>`);
    }

    function showSignin(message = '') {
      show('<form class="pg-signin" data-pg="signin" autocomplete="off"><label for="pg-token">Access token</label><div class="pg-row"><input id="pg-token" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Paste your access token" aria-describedby="pg-signin-note"><button class="button" type="submit">Unlock</button></div><p class="pg-note" id="pg-signin-note">You need an access token to run code here. Ask the site owner for one.</p><p class="pg-error" id="pg-signin-error" role="alert"></p></form>');
      app.querySelector('#pg-signin-error').textContent = message;
      app.querySelector('#pg-token').focus({preventScroll: true});
    }

    function signOut(message = '') {
      token = null;
      engine.lock();
      session.remove(TOKEN_KEY);
      showSignin(message);
    }

    async function signIn(candidate) {
      showChecking();
      let outcome;
      try {
        outcome = await engine.unlock(candidate);
      } catch (error) {
        console.error(`Ouroboros Playground PG-ERR: ${(error && error.name) || 'Error'}`);
        outcome = {ok: false, code: 'PG-ERR', message: 'The Playground ran into an unexpected problem. Reload the page and try again.'};
      }
      if (!alive()) return;
      if (outcome.ok) { token = candidate; limits = engine.limits; session.set(TOKEN_KEY, token); return showWorkspace(); }
      if (outcome.code === 'PG-DEC') {
        token = null;
        session.remove(TOKEN_KEY);
        return showSignin(withCode(outcome));
      }
      // The token itself was not refused, so keep it for the retry button.
      token = candidate;
      return showOffline(outcome);
    }

    function showWorkspace() {
      const initial = session.get(SOURCE_KEY) ?? DEFAULT_SOURCE;
      show(`<div class="pg-toolbar"><label class="pg-field"><span>Load an example</span><select id="pg-example" aria-label="Load an example from the handbook"><option value="">Choose an example…</option><option value="__hello__">Hello world (default program)</option>${exampleOptions()}</select></label><div class="pg-actions"><button class="button" type="button" id="pg-run" data-pg="run">Run <kbd>Ctrl</kbd><kbd>Enter</kbd></button><button class="button secondary" type="button" data-pg="signout">Sign out</button></div></div>`
        + '<div class="pg-editor"><div class="pg-gutter" aria-hidden="true"></div><div class="pg-code"><pre class="pg-highlight" aria-hidden="true"><code data-language="ouro"></code></pre><textarea id="pg-source" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off" aria-label="Ouroboros source code"></textarea></div></div>'
        + '<details class="pg-files" id="pg-files" hidden></details>'
        + `<div class="pg-meta"><span id="pg-count"></span><span>${fmt(limits.timeoutSeconds)} s time limit · ${fmt(Math.round(limits.maxOutputBytes / 1024))} KiB output · runs in this browser</span><span>Tab indents · Esc then Tab leaves the editor</span></div>`
        + '<div id="pg-result" aria-live="polite"><p class="pg-idle">Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> or choose Run. Output and compiler diagnostics appear here.</p></div>');
      editor = {
        area: app.querySelector('#pg-source'),
        code: app.querySelector('.pg-highlight code'),
        highlightPane: app.querySelector('.pg-highlight'),
        gutter: app.querySelector('.pg-gutter'),
        files: app.querySelector('#pg-files'),
        count: app.querySelector('#pg-count'),
        run: app.querySelector('#pg-run'),
        result: app.querySelector('#pg-result'),
        tabEscapes: false
      };
      editor.area.value = initial;
      editor.area.addEventListener('input', () => { errorLines = new Set(); refreshEditor(); });
      editor.area.addEventListener('scroll', syncScroll);
      editor.area.addEventListener('keydown', editorKeys);
      refreshEditor();
      renderSiblings();
    }

    function syncScroll() {
      editor.highlightPane.scrollTop = editor.area.scrollTop;
      editor.highlightPane.scrollLeft = editor.area.scrollLeft;
      editor.gutter.scrollTop = editor.area.scrollTop;
    }

    function refreshEditor() {
      const text = editor.area.value;
      editor.code.textContent = text.endsWith('\n') ? `${text} ` : text;
      ui.highlight(editor.code);
      editor.gutter.innerHTML = lineNumbers(text, errorLines);
      const size = byteLength(text);
      const over = size > limits.maxSourceBytes;
      editor.count.textContent = `${fmt(size)} / ${fmt(limits.maxSourceBytes)} bytes`;
      editor.count.classList.toggle('over', over);
      editor.run.disabled = busy || over;
      session.set(SOURCE_KEY, text);
      syncScroll();
    }

    function replaceRange(start, end, text, selectStart, selectEnd) {
      const area = editor.area;
      area.focus();
      area.setSelectionRange(start, end);
      if (!document.execCommand('insertText', false, text)) {
        area.setRangeText(text, start, end, 'end');
        area.dispatchEvent(new Event('input', {bubbles: true}));
      }
      area.setSelectionRange(selectStart, selectEnd);
    }

    function lineBounds() {
      const {value, selectionStart, selectionEnd} = editor.area;
      const start = value.lastIndexOf('\n', selectionStart - 1) + 1;
      let end = value.indexOf('\n', selectionEnd > selectionStart && value[selectionEnd - 1] === '\n' ? selectionEnd - 1 : selectionEnd);
      if (end === -1) end = value.length;
      return {start, end};
    }

    function indentSelection(outdent) {
      const area = editor.area;
      const {selectionStart, selectionEnd, value} = area;
      const multiline = value.slice(selectionStart, selectionEnd).includes('\n');
      if (!outdent && !multiline) { replaceRange(selectionStart, selectionEnd, INDENT, selectionStart + INDENT.length, selectionStart + INDENT.length); return; }
      const {start, end} = lineBounds();
      const lines = value.slice(start, end).split('\n');
      const changed = lines.map(line => outdent ? line.replace(/^(?: {1,4}|\t)/, '') : (line ? INDENT + line : line));
      const text = changed.join('\n');
      const delta = (changed[0] || '').length - (lines[0] || '').length;
      replaceRange(start, end, text, Math.max(start, selectionStart + delta), selectionEnd + (text.length - (end - start)));
    }

    function editorKeys(event) {
      if (event.key === 'Escape') { editor.tabEscapes = true; return; }
      if (event.key === 'Tab' && !event.ctrlKey && !event.altKey && !event.metaKey) {
        if (editor.tabEscapes) { editor.tabEscapes = false; return; }
        event.preventDefault();
        indentSelection(event.shiftKey);
        return;
      }
      editor.tabEscapes = false;
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); run(); return; }
      if (event.key === 'Enter' && !event.shiftKey && !event.altKey && editor.area.selectionStart === editor.area.selectionEnd) {
        const {value, selectionStart} = editor.area;
        const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
        const lead = /^[ \t]*/.exec(value.slice(lineStart, selectionStart))[0];
        event.preventDefault();
        replaceRange(selectionStart, selectionStart, `\n${lead}`, selectionStart + 1 + lead.length, selectionStart + 1 + lead.length);
      }
    }

    function loadExample(id) {
      let text = DEFAULT_SOURCE;
      let files = {};
      if (id !== '__hello__') {
        const item = (window.OURO_EXAMPLES || {})[id];
        if (!item) return;
        text = item.ouro.endsWith('\n') ? item.ouro : `${item.ouro}\n`;
        files = item.nod ? {...item.nod} : {};
      }
      setSiblings(files);
      editor.area.focus();
      editor.area.select();
      if (!document.execCommand('insertText', false, text)) {
        editor.area.value = text;
        editor.area.dispatchEvent(new Event('input', {bubbles: true}));
      }
      editor.area.setSelectionRange(0, 0);
      editor.area.scrollTop = 0;
      editor.result.innerHTML = '<p class="pg-idle">Example loaded. Run it to see its output.</p>';
    }

    function jumpTo(line, column) {
      const area = editor.area;
      const lines = area.value.split('\n');
      const row = Math.min(Math.max(line, 1), lines.length);
      let offset = 0;
      for (let i = 0; i < row - 1; i++) offset += lines[i].length + 1;
      offset += Math.min(Math.max((column || 1) - 1, 0), lines[row - 1].length);
      area.focus();
      area.setSelectionRange(offset, offset);
      const lineHeight = parseFloat(getComputedStyle(area).lineHeight) || 20;
      area.scrollTop = Math.max(0, (row - 1) * lineHeight - area.clientHeight / 3);
      syncScroll();
    }

    function problem(message, kind = 'warning') {
      return `<div class="callout ${kind === 'warning' ? 'warning' : ''}"><strong>${kind === 'warning' ? 'Could not run the program' : 'Notice'}</strong>${esc(message)}</div>`;
    }

    function resultHtml(r) {
      const failed = r.diagnostics.some(d => d.severity === 'error');
      const pills = [];
      if (r.timedOut) pills.push(['bad', `Stopped after ${fmt(limits.timeoutSeconds)} s (time limit)`]);
      else if (r.memoryLimitExceeded) pills.push(['bad', 'Stopped: out of memory']);
      else if (failed) pills.push(['bad', `Compile error · exit ${r.exitCode}`]);
      else pills.push([r.exitCode === 0 ? 'ok' : 'warn', `Exit code ${r.exitCode}`]);
      if (r.outputTruncated) pills.push(['warn', `Output cut at ${fmt(Math.round(limits.maxOutputBytes / 1024))} KiB`]);
      pills.push(['', `${fmt(r.durationMs)} ms`]);

      const inEntry = d => !d.file || d.file === 'main.ouro';
      const nav = r.diagnostics.length
        ? `<div class="pg-diags" role="list" aria-label="Compiler diagnostics">${r.diagnostics.map(d => {
          const where = `${d.file ? `${d.file}:` : ''}${d.line ? `${d.line}${d.column ? `:${d.column}` : ''}` : ''}` || 'no location';
          const attrs = d.line && inEntry(d) ? ` data-pg="jump" data-line="${d.line}" data-column="${d.column || 1}"` : ' disabled';
          return `<button type="button" class="pg-diag ${esc(d.severity)}" role="listitem"${attrs}><span class="pg-diag-code">${esc(d.code)}</span><span class="pg-diag-loc">${esc(where)}</span><span class="pg-diag-msg">${esc(d.message)}</span></button>`;
        }).join('')}</div>`
        : '';
      const rendered = r.diagnostics.length ? r.stderr : '';
      const compilerText = rendered
        ? `<div class="ex-out pg-compiler${failed ? ' is-err' : ''}"><div class="ex-out-label"><span>Compiler output</span></div><pre class="pg-diagtext" tabindex="0">${esc(rendered)}</pre></div>`
        : '';
      const stderrExtra = rendered ? '' : r.stderr.split('\n').filter(line => line.trim()).join('\n');      const noStdout = r.stdout === '' ? '(no stdout)' : r.stdout;
      return `<div class="pg-pills">${pills.map(([kind, text]) => `<span class="pg-pill ${kind}">${esc(text)}</span>`).join('')}</div>`
        + nav
        + compilerText
        + `<div class="ex-out${r.exitCode === 0 && !failed ? '' : ' is-err'}"><div class="ex-out-label"><span>Output (stdout)</span><span>exit ${r.exitCode}</span></div><pre>${esc(noStdout)}</pre></div>`
        + (stderrExtra ? `<div class="ex-out is-err"><div class="ex-out-label"><span>Error output (stderr)</span></div><pre>${esc(stderrExtra)}</pre></div>` : '');
    }

    async function run() {
      if (busy || !editor) return;
      const text = editor.area.value;
      if (byteLength(text) > limits.maxSourceBytes) return;
      busy = true;
      editor.run.disabled = true;
      editor.result.innerHTML = '<p class="pg-idle" role="status">Running…</p>';
      let outcome;
      try {
        outcome = await engine.run(text, siblings);
      } catch (error) {
        console.error(`Ouroboros Playground PG-ERR: ${(error && error.name) || 'Error'}`);
        outcome = {problem: 'The Playground stopped working. Reload the page to start it again.', code: 'PG-ERR'};
      }
      busy = false;
      if (!alive() || !editor) return;
      editor.run.disabled = false;
      if (outcome.result) {
        errorLines = new Set(outcome.result.diagnostics.filter(d => d.severity === 'error' && d.line && (!d.file || d.file === 'main.ouro')).map(d => d.line));
        editor.gutter.innerHTML = lineNumbers(editor.area.value, errorLines);
        editor.result.innerHTML = resultHtml(outcome.result);
      } else if (outcome.signOut) {
        signOut(outcome.signOut);
      } else {
        editor.result.innerHTML = problem(outcome.code ? `${outcome.problem} (Error code ${outcome.code})` : outcome.problem);
      }
    }
    app.addEventListener('click', event => {
      const target = event.target.closest('[data-pg]');
      if (!target) return;
      const action = target.dataset.pg;
      if (action === 'recheck') start();
      else if (action === 'run') run();
      else if (action === 'signout') signOut('Signed out.');
      else if (action === 'jump') jumpTo(Number(target.dataset.line), Number(target.dataset.column));
    });
    app.addEventListener('submit', event => {
      event.preventDefault();
      const input = app.querySelector('#pg-token');
      const candidate = input ? window.OURO_PLAYGROUND_BUNDLE.normalizeToken(input.value) : '';
      if (!candidate) { app.querySelector('#pg-signin-error').textContent = 'Enter your access token.'; return; }
      signIn(candidate);
    });
    app.addEventListener('change', event => {
      if (event.target.id === 'pg-example' && event.target.value) { loadExample(event.target.value); event.target.value = ''; }
    });

    async function start() {
      if (engine) engine.lock();
      showChecking();
      const found = await window.OURO_PLAYGROUND_ENGINE.detect();
      if (!alive()) return;
      if (!found.ok) { engine = null; showOffline(found); return; }
      engine = found.engine;
      if (token) await signIn(token); else showSignin();
    }

    const leave = () => setTimeout(() => {
      if (alive()) return;
      if (engine) engine.lock();
      window.removeEventListener('hashchange', leave);
    });
    window.addEventListener('hashchange', leave);
    start();
  }

  add('playground', 'Playground', 'Playground', 'Write Ouroboros code and run it in your browser.', [
    section('pg-try', 'Try Ouroboros',
      '<div class="pg-app" id="pg-app"><p class="pg-checking">Loading the Playground…</p></div>'),
    section('pg-systems', 'Systems and native executables',
      '<p>The Playground runs in any current browser on Windows, Linux or macOS, and runs your program on the interpreter, like <code>chimera run</code>. It does not write executables. To get a native file, build Chimera Stage 0 (see <a href="#quickstart">Installation &amp; first program</a>) and run <code>chimera build</code> on the system you want it for: a PE <code>.exe</code> on Windows, an ELF executable on Linux.</p>')
  ], {nav: 'Run Ouroboros code', onRender: mount});
})();