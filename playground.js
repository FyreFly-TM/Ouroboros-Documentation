/* Playground page: a workspace of .ouro and .nod files (playground-workspace.js) edited in the browser and run with the
   encrypted in-browser interpreter (playground-engine.js). */
(() => {
  const {add, section, esc} = window.OURO_DOC_HELPERS;
  const W = window.OURO_PLAYGROUND_WORKSPACE;

  const TOKEN_KEY = 'ouro-playground-token';
  const LEGACY_KEYS = ['ouro-playground-source', 'ouro-playground-files'];
  const CATEGORY_LABELS = {
    overview: 'Overview', quickstart: 'Getting started', 'tokens-kw': 'Keywords', 'tokens-op': 'Operators',
    'tokens-punct': 'Punctuation', 'tokens-lit': 'Literals', guide: 'Language guide', stdlib: 'Standard library',
    cookbook: 'Cookbook', opt: 'Optimization', errors: 'Compiler errors'
  };
  const INDENT = '    ';
  /* Output beyond this many characters stays downloadable in full; the page shows its end so the tab stays responsive. */
  const SHOWN_CHARS = 500000;
  const SAVE_DELAY_MS = 400;

  const session = {
    get(key) { try { return sessionStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { sessionStorage.setItem(key, value); } catch { /* storage unavailable: the token then lives only until the next page change */ } },
    remove(key) { try { sessionStorage.removeItem(key); } catch { /* nothing stored to remove */ } }
  };
  const local = (() => { try { return window.localStorage; } catch { return null; } })();
  const fmt = n => Number(n).toLocaleString('en-US');
  const byteLength = text => new TextEncoder().encode(text).length;
  const seconds = ms => `${(ms / 1000).toFixed(ms < 10000 ? 1 : 0)} s`;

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

  function shownText(text) {
    return text.length > SHOWN_CHARS ? text.slice(text.length - SHOWN_CHARS) : text;
  }

  function mount(root, ui) {
    const app = root.querySelector('#pg-app');
    if (!app) return;
    let engine = null;
    let token = session.get(TOKEN_KEY);
    let busy = false;
    let editor = null;
    let state = local ? W.load(local) : W.defaultState();
    let saved = true;
    let saveTimer = 0;
    let errorLines = new Map();
    let runState = null;
    let naming = null;
    let downloadUrl = '';
    const views = new Map();
    LEGACY_KEYS.forEach(key => session.remove(key));

    const alive = () => app.isConnected;
    const show = html => { editor = null; app.innerHTML = html; };

    function saveNow() {
      clearTimeout(saveTimer);
      saveTimer = 0;
      saved = local ? W.save(local, state) : false;
      if (editor) renderSaveNote();
    }

    function scheduleSave() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveNow, SAVE_DELAY_MS);
    }

    function setState(next) {
      if (next === state) return;
      state = next;
      scheduleSave();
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
      busy = false;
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
      if (outcome.ok) { token = candidate; session.set(TOKEN_KEY, token); return showWorkspace(); }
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
      show(`<div class="pg-toolbar"><label class="pg-field"><span>Load an example</span><select id="pg-example" aria-label="Load an example from the handbook into the workspace"><option value="">Choose an example…</option><option value="__hello__">Hello world (default program)</option>${exampleOptions()}</select></label><div class="pg-actions"><button class="button" type="button" id="pg-run" data-pg="run">Run <kbd>Ctrl</kbd><kbd>Enter</kbd></button><button class="button danger" type="button" id="pg-stop" data-pg="stop" hidden>Stop</button><button class="button secondary" type="button" data-pg="signout">Sign out</button></div></div>`
        + '<div class="pg-workspace"><div class="pg-filebar"><div class="pg-tabs" id="pg-tabs" role="tablist" aria-label="Workspace files"></div>'
        + '<div class="pg-filetools" role="group" aria-label="File actions"><button type="button" class="pg-tool" data-pg="new" data-kind="ouro">+ .ouro</button><button type="button" class="pg-tool" data-pg="new" data-kind="nod">+ .nod</button><button type="button" class="pg-tool" id="pg-rename" data-pg="rename">Rename</button><button type="button" class="pg-tool" id="pg-delete" data-pg="delete">Delete</button><button type="button" class="pg-tool" data-pg="reset">Reset</button></div></div>'
        + '<form class="pg-nameform" id="pg-nameform" data-pg="name" hidden autocomplete="off"><label for="pg-name" id="pg-name-label">File name</label><div class="pg-row"><input id="pg-name" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="pg-name-error"><button class="button" type="submit" id="pg-name-ok">Create</button><button class="button secondary" type="button" data-pg="name-cancel">Cancel</button></div><p class="pg-error" id="pg-name-error" role="alert"></p></form>'
        + '<div class="pg-runbar"><label class="pg-entry" for="pg-entry">Runs</label><select id="pg-entry" aria-label="The .ouro file that runs"></select><span class="pg-status" id="pg-status" role="status"></span></div>'
        + '<div class="pg-editor"><div class="pg-gutter" aria-hidden="true"></div><div class="pg-code"><pre class="pg-highlight" aria-hidden="true"><code data-language="ouro"></code></pre><textarea id="pg-source" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off" aria-label="Ouroboros source code" placeholder="No file is open. Create one with + .ouro or + .nod."></textarea></div></div></div>'
        + '<div class="pg-meta"><span id="pg-count"></span><span id="pg-save"></span><span>Runs in this browser until it finishes or you stop it</span><span>Tab indents · Esc then Tab leaves the editor</span></div>'
        + '<div id="pg-result" aria-live="polite"><p class="pg-idle">Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> or choose Run. Output and compiler diagnostics appear here.</p></div>');
      editor = {
        area: app.querySelector('#pg-source'),
        code: app.querySelector('.pg-highlight code'),
        highlightPane: app.querySelector('.pg-highlight'),
        gutter: app.querySelector('.pg-gutter'),
        tabs: app.querySelector('#pg-tabs'),
        rename: app.querySelector('#pg-rename'),
        remove: app.querySelector('#pg-delete'),
        nameForm: app.querySelector('#pg-nameform'),
        nameLabel: app.querySelector('#pg-name-label'),
        nameInput: app.querySelector('#pg-name'),
        nameOk: app.querySelector('#pg-name-ok'),
        nameError: app.querySelector('#pg-name-error'),
        entry: app.querySelector('#pg-entry'),
        status: app.querySelector('#pg-status'),
        count: app.querySelector('#pg-count'),
        save: app.querySelector('#pg-save'),
        run: app.querySelector('#pg-run'),
        stop: app.querySelector('#pg-stop'),
        result: app.querySelector('#pg-result'),
        tabEscapes: false
      };
      editor.area.addEventListener('input', onEdit);
      editor.area.addEventListener('scroll', syncScroll);
      editor.area.addEventListener('keydown', editorKeys);
      naming = null;
      renderFiles();
      openFile(state.active, false);
      renderSaveNote();
      renderRunning();
    }

    function renderSaveNote() {
      editor.save.textContent = saved ? 'Saved in this browser' : 'Not saved: this browser blocks or has no room for local storage, so the files last until you close the page';
      editor.save.classList.toggle('over', !saved);
    }

    function renderFiles() {
      const active = state.active;
      const entry = W.entryOf(state);
      editor.tabs.innerHTML = W.paths(state).map(path => {
        const folder = W.folderOf(path);
        const marks = errorLines.get(path);
        const classes = `pg-tab${path === active ? ' is-active' : ''}${marks && marks.size ? ' has-error' : ''}`;
        return `<button type="button" role="tab" class="${classes}" aria-selected="${path === active}" data-pg="open" data-path="${esc(path)}" title="${esc(path)}">${folder ? `<span class="pg-tab-dir">${esc(folder)}</span>` : ''}<span>${esc(path.slice(folder.length))}</span>${path === entry ? '<span class="pg-tab-entry" aria-label="(runs)">▶</span>' : ''}</button>`;
      }).join('') || '<span class="pg-tabs-empty">No files</span>';
      editor.rename.disabled = !active;
      editor.remove.disabled = !active;
      const candidates = W.ouroFiles(state);
      editor.entry.innerHTML = candidates.length === 0
        ? '<option value="">Add a .ouro file to run</option>'
        : (entry ? '' : '<option value="" selected disabled>Choose the .ouro file to run…</option>') + candidates.map(path => `<option value="${esc(path)}"${path === entry ? ' selected' : ''}>${esc(path)}</option>`).join('');
      editor.entry.disabled = candidates.length < 2;
      editor.run.disabled = busy || !entry;
    }

    function rememberView() {
      if (!editor || !state.active || editor.area.disabled) return;
      const {selectionStart, selectionEnd, scrollTop, scrollLeft} = editor.area;
      views.set(state.active, {selectionStart, selectionEnd, scrollTop, scrollLeft});
    }

    function openFile(path, focus = true) {
      rememberView();
      state = path && state.files[path] !== undefined ? W.setActive(state, path) : {...state, active: null};
      scheduleSave();
      const text = state.active ? state.files[state.active] : '';
      editor.area.disabled = !state.active;
      editor.area.value = text;
      editor.area.setAttribute('aria-label', state.active ? `Source of ${state.active}` : 'No file open');
      const view = views.get(state.active);
      if (view) {
        editor.area.setSelectionRange(view.selectionStart, view.selectionEnd);
        editor.area.scrollTop = view.scrollTop;
        editor.area.scrollLeft = view.scrollLeft;
      } else {
        editor.area.setSelectionRange(0, 0);
        editor.area.scrollTop = 0;
      }
      renderFiles();
      refreshEditor();
      if (focus && state.active) editor.area.focus({preventScroll: true});
    }

    function onEdit() {
      if (!state.active) return;
      setState(W.edit(state, state.active, editor.area.value));
      if (errorLines.delete(state.active)) renderFiles();
      refreshEditor();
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
      editor.gutter.innerHTML = state.active ? lineNumbers(text, errorLines.get(state.active) || new Set()) : '';
      const total = W.paths(state).reduce((sum, path) => sum + byteLength(state.files[path]), 0);
      const fileCount = W.paths(state).length;
      editor.count.textContent = state.active
        ? `${state.active}: ${fmt(byteLength(text))} bytes · ${fmt(fileCount)} file${fileCount === 1 ? '' : 's'}, ${fmt(total)} bytes`
        : `${fmt(fileCount)} file${fileCount === 1 ? '' : 's'}`;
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

    function replaceWorkspace(next, message) {
      views.clear();
      errorLines = new Map();
      runState = null;
      closeNameForm();
      state = next;
      saveNow();
      openFile(state.active, false);
      editor.result.innerHTML = `<p class="pg-idle">${esc(message)}</p>`;
    }

    function loadExample(id) {
      const item = id === '__hello__' ? null : (window.OURO_EXAMPLES || {})[id];
      if (id !== '__hello__' && !item) return;
      rememberView();
      if (!state.pristine && !window.confirm('Replace the files in your workspace with this example? Your current files will be lost.')) return;
      replaceWorkspace(item ? W.fromExample(item) : W.defaultState(), 'Example loaded. Run it to see its output.');
    }

    function resetWorkspace() {
      if (!window.confirm('Reset the workspace? Every file is deleted and the default program comes back.')) return;
      if (local) W.clear(local);
      replaceWorkspace(W.defaultState(), 'The workspace was reset.');
    }

    function openNameForm(mode) {
      naming = mode;
      const renaming = mode.action === 'rename';
      editor.nameLabel.textContent = renaming
        ? `New name for ${mode.path}`
        : `Name of the new ${mode.kind === 'ouro' ? '.ouro program' : '.nod node library'} file (folders with /, for example lib/shapes${mode.kind === 'ouro' ? '.ouro' : '.nod'})`;
      editor.nameOk.textContent = renaming ? 'Rename' : 'Create';
      editor.nameInput.value = renaming ? mode.path : '';
      editor.nameError.textContent = '';
      editor.nameForm.hidden = false;
      editor.nameInput.focus();
      if (renaming) {
        const stem = mode.path.length - (W.kindOf(mode.path) === 'ouro' ? 5 : 4);
        editor.nameInput.setSelectionRange(mode.path.lastIndexOf('/') + 1, stem);
      }
    }

    function closeNameForm() {
      naming = null;
      if (editor) editor.nameForm.hidden = true;
    }

    function submitName() {
      if (!naming) return;
      const mode = naming;
      const kind = mode.action === 'rename' ? W.kindOf(mode.path) : mode.kind;
      const check = W.validateName(state, editor.nameInput.value, kind, mode.action === 'rename' ? mode.path : null);
      if (!check.ok) { editor.nameError.textContent = check.message; return; }
      closeNameForm();
      rememberView();
      if (mode.action === 'rename') {
        if (check.path === mode.path) { editor.area.focus(); return; }
        if (views.has(mode.path)) { views.set(check.path, views.get(mode.path)); views.delete(mode.path); }
        if (errorLines.has(mode.path)) { errorLines.set(check.path, errorLines.get(mode.path)); errorLines.delete(mode.path); }
        state = W.rename(state, mode.path, check.path);
      } else {
        state = W.create(state, check.path, mode.kind === 'ouro' ? 'node main\n    \nend\n' : '');
      }
      saveNow();
      openFile(state.active);
    }

    function deleteActive() {
      const path = state.active;
      if (!path || !window.confirm(`Delete ${path}? This cannot be undone.`)) return;
      closeNameForm();
      views.delete(path);
      errorLines.delete(path);
      state = W.remove(state, path);
      saveNow();
      openFile(state.active);
    }

    function jumpTo(path, line, column) {
      if (state.files[path] === undefined) return;
      if (state.active !== path) openFile(path, false);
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

    function outputBlock(label, text, failed, extraLabel = '') {
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
      downloadUrl = '';
      let note = '';
      if (text.length > SHOWN_CHARS) {
        downloadUrl = URL.createObjectURL(new Blob([text], {type: 'text/plain'}));
        note = `<p class="pg-note">Showing the last ${fmt(SHOWN_CHARS)} of ${fmt(text.length)} characters. <a href="${downloadUrl}" download="output.txt">Download the whole output</a>.</p>`;
      }
      return `<div class="ex-out${failed ? ' is-err' : ''}"><div class="ex-out-label"><span>${esc(label)}</span>${extraLabel ? `<span>${esc(extraLabel)}</span>` : ''}</div><pre>${esc(text === '' ? '(no stdout)' : shownText(text))}</pre></div>${note}`;
    }

    /* Where a diagnostic points in the workspace, or null when it names no line of a workspace file. */
    function diagnosticTarget(d) {
      if (!d.line || !runState) return null;
      const path = d.file ? W.diagnosticPath(runState, d.file) : W.entryOf(runState);
      return path && state.files[path] !== undefined ? path : null;
    }

    function resultHtml(r, printed) {
      const failed = r.diagnostics.some(d => d.severity === 'error');
      const pills = [];
      if (r.stopped) pills.push(['warn', `Stopped after ${seconds(r.durationMs)}`]);
      else if (r.memoryLimitExceeded) pills.push(['bad', 'Stopped: the browser ran out of memory']);
      else if (failed) pills.push(['bad', `Error · exit ${r.exitCode}`]);
      else pills.push([r.exitCode === 0 ? 'ok' : 'warn', `Exit code ${r.exitCode}`]);
      if (!r.stopped) pills.push(['', `${fmt(r.durationMs)} ms`]);

      const nav = r.diagnostics.length
        ? `<div class="pg-diags" role="list" aria-label="Compiler diagnostics">${r.diagnostics.map(d => {
          const where = `${d.file ? `${d.file}:` : ''}${d.line ? `${d.line}${d.column ? `:${d.column}` : ''}` : ''}` || 'no location';
          const target = diagnosticTarget(d);
          const attrs = target ? ` data-pg="jump" data-path="${esc(target)}" data-line="${d.line}" data-column="${d.column || 1}"` : ' disabled';
          return `<button type="button" class="pg-diag ${esc(d.severity)}" role="listitem"${attrs}><span class="pg-diag-code">${esc(d.code)}</span><span class="pg-diag-loc">${esc(where)}</span><span class="pg-diag-msg">${esc(d.message)}</span></button>`;
        }).join('')}</div>`
        : '';
      const rendered = r.diagnostics.length ? r.stderr : '';
      const compilerText = rendered
        ? `<div class="ex-out pg-compiler${failed ? ' is-err' : ''}"><div class="ex-out-label"><span>Compiler output</span></div><pre class="pg-diagtext" tabindex="0">${esc(rendered)}</pre></div>`
        : '';
      const stderrExtra = rendered ? '' : r.stderr.split('\n').filter(line => line.trim()).join('\n');
      const discarded = !r.stopped && failed && r.stdout === '' && printed !== ''
        ? `<details class="pg-printed"><summary>Printed before the error (${fmt(printed.length)} characters)</summary><pre>${esc(shownText(printed))}</pre><p class="pg-note">A run that ends in an error reports no stdout; this is what the program printed while it ran.</p></details>`
        : '';
      return `<div class="pg-pills">${pills.map(([kind, text]) => `<span class="pg-pill ${kind}">${esc(text)}</span>`).join('')}</div>`
        + nav
        + compilerText
        + outputBlock(r.stopped ? 'Output so far (stdout)' : 'Output (stdout)', r.stdout, !(r.exitCode === 0 && !failed) && !r.stopped, r.stopped ? 'stopped' : `exit ${r.exitCode}`)
        + discarded
        + (stderrExtra ? `<div class="ex-out is-err"><div class="ex-out-label"><span>Error output (stderr)</span></div><pre>${esc(stderrExtra)}</pre></div>` : '');
    }

    function renderRunning(startedAt = 0) {
      if (!editor) return;
      editor.run.hidden = busy;
      editor.stop.hidden = !busy;
      editor.stop.disabled = false;
      editor.stop.textContent = 'Stop';
      editor.status.classList.toggle('is-running', busy);
      editor.status.textContent = busy ? `Running ${runState ? W.entryOf(runState) : ''} · ${seconds(performance.now() - startedAt)}` : '';
      renderFiles();
    }

    async function run() {
      if (busy || !editor) return;
      saveNow();
      const order = W.runOrder(state);
      if (!order) {
        editor.result.innerHTML = problem(W.ouroFiles(state).length ? 'Choose which .ouro file runs, in the Runs list above the editor.' : 'Add a .ouro file with a node main to run.', 'notice');
        return;
      }
      busy = true;
      runState = state;
      errorLines = new Map();
      const startedAt = performance.now();
      renderRunning(startedAt);
      refreshEditor();
      editor.result.innerHTML = '<div class="ex-out pg-live"><div class="ex-out-label"><span>Output so far (stdout)</span><span>running</span></div><pre id="pg-live"></pre></div>';
      let printed = '';
      let frame = 0;
      const paint = () => {
        frame = 0;
        const live = app.querySelector('#pg-live');
        if (!live) return;
        const atEnd = live.scrollTop + live.clientHeight >= live.scrollHeight - 4;
        live.textContent = shownText(printed);
        if (atEnd) live.scrollTop = live.scrollHeight;
      };
      const ticker = setInterval(() => { if (alive() && editor && busy) editor.status.textContent = `Running ${W.entryOf(runState)} · ${seconds(performance.now() - startedAt)}`; }, 100);
      let outcome;
      try {
        outcome = await engine.run(order.names, order.contents, text => {
          printed += text;
          if (!frame) frame = requestAnimationFrame(paint);
        });
      } catch (error) {
        console.error(`Ouroboros Playground PG-ERR: ${(error && error.name) || 'Error'}`);
        outcome = {problem: 'The Playground stopped working. Reload the page to start it again.', code: 'PG-ERR'};
      }
      clearInterval(ticker);
      if (frame) cancelAnimationFrame(frame);
      busy = false;
      if (!alive() || !editor) return;
      renderRunning();
      if (outcome.result) {
        for (const d of outcome.result.diagnostics) {
          const target = d.severity === 'error' ? diagnosticTarget(d) : null;
          if (!target) continue;
          if (!errorLines.has(target)) errorLines.set(target, new Set());
          errorLines.get(target).add(d.line);
        }
        renderFiles();
        refreshEditor();
        editor.result.innerHTML = resultHtml(outcome.result, printed);
      } else if (outcome.signOut) {
        signOut(outcome.signOut);
      } else {
        editor.result.innerHTML = problem(outcome.code ? `${outcome.problem} (Error code ${outcome.code})` : outcome.problem);
      }
    }

    function stop() {
      if (!busy || !engine) return;
      editor.stop.disabled = true;
      editor.stop.textContent = 'Stopping…';
      engine.stop();
    }

    app.addEventListener('click', event => {
      const target = event.target.closest('[data-pg]');
      if (!target || target.tagName === 'FORM') return;
      const action = target.dataset.pg;
      if (action === 'recheck') start();
      else if (action === 'run') run();
      else if (action === 'stop') stop();
      else if (action === 'signout') { saveNow(); signOut('Signed out.'); }
      else if (action === 'jump') jumpTo(target.dataset.path, Number(target.dataset.line), Number(target.dataset.column));
      else if (action === 'open') { closeNameForm(); openFile(target.dataset.path); }
      else if (action === 'new') openNameForm({action: 'new', kind: target.dataset.kind});
      else if (action === 'rename' && state.active) openNameForm({action: 'rename', path: state.active});
      else if (action === 'delete') deleteActive();
      else if (action === 'reset') resetWorkspace();
      else if (action === 'name-cancel') { closeNameForm(); if (state.active) editor.area.focus(); }
    });
    app.addEventListener('submit', event => {
      event.preventDefault();
      if (event.target.dataset.pg === 'name') { submitName(); return; }
      const input = app.querySelector('#pg-token');
      const candidate = input ? window.OURO_PLAYGROUND_BUNDLE.normalizeToken(input.value) : '';
      if (!candidate) { app.querySelector('#pg-signin-error').textContent = 'Enter your access token.'; return; }
      signIn(candidate);
    });
    app.addEventListener('keydown', event => {
      if (event.key === 'Escape' && naming && event.target === editor.nameInput) { closeNameForm(); if (state.active) editor.area.focus(); }
    });
    app.addEventListener('change', event => {
      if (event.target.id === 'pg-example' && event.target.value) { loadExample(event.target.value); event.target.value = ''; }
      if (event.target.id === 'pg-entry' && event.target.value) { setState(W.setEntry(state, event.target.value)); renderFiles(); }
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

    const flush = () => { if (saveTimer) saveNow(); };
    const leave = () => setTimeout(() => {
      if (alive()) return;
      flush();
      if (engine) engine.lock();
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
      window.removeEventListener('hashchange', leave);
      window.removeEventListener('pagehide', flush);
    });
    window.addEventListener('hashchange', leave);
    window.addEventListener('pagehide', flush);
    start();
  }

  add('playground', 'Playground', 'Playground', 'Write Ouroboros code and run it in your browser.', [
    section('pg-try', 'Try Ouroboros',
      '<div class="pg-app" id="pg-app"><p class="pg-checking">Loading the Playground…</p></div>'),
    section('pg-workspace', 'Files and imports',
      '<p>The Playground keeps a workspace of <code>.ouro</code> program files and <code>.nod</code> node libraries, saved in this browser so they are still there after a reload. Use <strong>+ .ouro</strong> and <strong>+ .nod</strong> to add files; a name can include folders, such as <code>lib/shapes.nod</code>. <code>Import "lib/shapes.nod"</code> finds a file relative to the folder of the file that imports it, and <code>../</code> climbs to the parent folder. When the workspace has more than one <code>.ouro</code> file, choose the one that runs in the <strong>Runs</strong> list. Selecting a diagnostic opens its file at the reported line. Loading an example replaces the workspace with the example\'s files, and <strong>Reset</strong> brings back the default program.</p>'),
    section('pg-limits', 'What runs here',
      '<p>Your program runs in a background worker, so the page stays responsive while it runs. There is no time limit, no output limit and no source size limit: a program runs until it finishes or you press <strong>Stop</strong>, and its output appears while it runs. Very large output is shown from its end, with a link to download all of it.</p>'
      + '<p>Two limits come from the browser rather than the Playground. Memory is whatever the browser gives the page; a program that needs more stops with an out-of-memory notice. The browser\'s call stack is small: recursion about 1,800 node calls deep, or source nested about 600 levels deep, stops with <code>CH3002</code> (out of stack space) instead of crashing. Prefer loops such as <code>~[ n &gt; 0 ]~&gt;</code> or <code>0..n ~&gt;</code> for long repetitions.</p>'),
    section('pg-systems', 'Where it runs',
      '<p>The Playground runs in any current browser, on a computer, a phone or a tablet. Your program compiles and runs inside the page; nothing is installed. New to Ouroboros? Start with <a href="#quickstart">Your first program</a>.</p>')
  ], {nav: 'Run Ouroboros code', onRender: mount});
})();
