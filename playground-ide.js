/* Playground IDE: explorer, editor tabs, code editor, blueprint view, run toolbar, Problems/Output/Terminal panel and status bar around a
   workspace (playground-workspace.js), run with the in-browser interpreter that playground.js unlocked. */
(() => {
  const W = window.OURO_PLAYGROUND_WORKSPACE;
  const E = window.OURO_PLAYGROUND_EDITOR;
  const O = window.OURO_PLAYGROUND_OUTPUT;
  const BP = window.OURO_PLAYGROUND_BLUEPRINT;
  const {esc, fmt, seconds} = O;

  const SAVE_DELAY_MS = 400;
  const LAYOUT_KEY = 'ouro-playground-layout';
  const COMPACT_WIDTH = 640;
  const SIDEBAR = {min: 160, max: 560, initial: 260};
  /* Until the reader drags the panel border, the panel takes this share of the editor column. */
  const PANEL = {min: 96, share: 0.36};
  const FIT_GAP = 12;
  const EDITOR_MIN = 120;
  const KEY_STEP = 16;
  const NEW_TEXT = {ouro: 'node main\n    \nend\n', nod: ''};
  const LANGUAGES = {ouro: 'Ouroboros', nod: 'Ouroboros node library'};
  const VIEWS = ['problems', 'output', 'terminal'];
  const CATEGORY_LABELS = {
    overview: 'Overview', quickstart: 'Getting started', 'tokens-kw': 'Keywords', 'tokens-op': 'Operators',
    'tokens-punct': 'Punctuation', 'tokens-lit': 'Literals', guide: 'Language guide', stdlib: 'Standard library',
    cookbook: 'Cookbook', opt: 'Optimization', errors: 'Compiler errors'
  };

  const ICONS = {
    files: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    problems: '<circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/>',
    output: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    terminal: '<path d="M5 17l5-5-5-5"/><path d="M12 19h7"/>',
    run: '<path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',
    newOuro: '<path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/><path d="M13 3l5 5v4"/><path d="M18 15v6M15 18h6"/>',
    collapse: '<path d="M7 9l5-5 5 5M7 20l5-5 5 5"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/>',
    ouro: '<circle cx="11" cy="12" r="6.5"/><path d="M17.5 12l2.5-2.5M17.5 12L15 9.5"/>',
    nod: '<path d="M12 3.5l7.5 4.25v8.5L12 20.5l-7.5-4.25v-8.5z"/><circle cx="12" cy="12" r="2.4"/>',
    more: '<circle cx="6" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="18" cy="12" r="1.5" fill="currentColor"/>',
    close: '<path d="M7 7l10 10M17 7L7 17"/>',
    maximize: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    restore: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    panelDown: '<path d="M6 9l6 6 6-6"/>',
    panelUp: '<path d="M6 15l6-6 6 6"/>',
    reset: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4v5h5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    signout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5M5 12h11"/>',
    clear: '<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>'
  };
  const icon = (name, extra = '') => `<svg class="ide-svg${extra ? ` ${extra}` : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
  const fileIcon = path => icon(W.kindOf(path) === 'nod' ? 'nod' : 'ouro', `ide-ficon is-${W.kindOf(path) || 'ouro'}`);
  const parentOf = path => (path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '');
  const under = (path, folder) => path.startsWith(`${folder}/`);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function exampleOptions() {
    const groups = new Map();
    Object.entries(window.OURO_EXAMPLES || {}).forEach(([id, item]) => {
      const category = id.split('/')[0];
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category).push([id, item]);
    });
    return [...groups].map(([category, items]) =>
      `<optgroup label="${esc(CATEGORY_LABELS[category] || category)}">${items.map(([id, item]) =>
        `<option value="${esc(id)}">${esc(item.title)}${item.errorCode ? ` (${esc(item.errorCode)})` : ''}</option>`).join('')}</optgroup>`
    ).join('');
  }

  function loadLayout(local) {
    const layout = {sidebarWidth: SIDEBAR.initial, panelHeight: null, sidebar: true, panel: true, view: 'output', collapsed: []};
    let data = null;
    try { data = local ? JSON.parse(local.getItem(LAYOUT_KEY)) : null; } catch { return layout; }
    if (!data || typeof data !== 'object') return layout;
    if (Number.isFinite(data.sidebarWidth)) layout.sidebarWidth = clamp(data.sidebarWidth, SIDEBAR.min, SIDEBAR.max);
    if (Number.isFinite(data.panelHeight)) layout.panelHeight = Math.max(PANEL.min, data.panelHeight);
    if (typeof data.sidebar === 'boolean') layout.sidebar = data.sidebar;
    if (typeof data.panel === 'boolean') layout.panel = data.panel;
    if (VIEWS.includes(data.view)) layout.view = data.view;
    if (Array.isArray(data.collapsed)) layout.collapsed = data.collapsed.filter(path => typeof path === 'string');
    return layout;
  }

  const SHELL = `<div class="ide" data-sidebar="open" data-panel="open">
<div class="ide-toolbar" role="toolbar" aria-label="Playground">
<button type="button" class="ide-btn ide-icon" data-pg="toggle-sidebar" aria-controls="pg-sidebar" title="Explorer · Ctrl+B" aria-label="Show or hide the explorer">${icon('menu')}</button>
<div class="ide-rungroup"><button type="button" class="ide-btn ide-run" id="pg-run" data-pg="run" title="Run · F5 or Ctrl+Enter">${icon('run')}<span>Run</span></button><button type="button" class="ide-btn ide-stop" id="pg-stop" data-pg="stop" title="Stop · Shift+F5" hidden>${icon('stop')}<span>Stop</span></button>
<label class="ide-entry" title="The .ouro file that runs"><span class="ide-entry-label">Entry</span><select id="pg-entry" aria-label="The .ouro file that runs"></select></label></div>
<label class="ide-examples"><span class="ide-sr">Load an example</span><select id="pg-example" aria-label="Load an example from the handbook into the workspace"><option value="">Open an example…</option><option value="__hello__">Hello world (default program)</option>${exampleOptions()}</select></label>
<div class="ide-viewmode" role="group" aria-label="Editor view">
<button type="button" class="ide-btn ide-mode" data-pg="viewmode" data-mode="code" aria-pressed="true" title="Code only">Code</button>
<button type="button" class="ide-btn ide-mode" data-pg="viewmode" data-mode="split" aria-pressed="false" title="Code and blueprint">Split</button>
<button type="button" class="ide-btn ide-mode" data-pg="viewmode" data-mode="blueprint" aria-pressed="false" title="Blueprint only">Blueprint</button>
</div>
<span class="ide-spacer"></span>
<button type="button" class="ide-btn" data-pg="reset" title="Delete every file and bring back the default program">${icon('reset')}<span>Reset</span></button>
<button type="button" class="ide-btn ide-icon" data-pg="maximize" id="pg-max" aria-pressed="false" title="Fill the window · Esc to leave" aria-label="Fill the window">${icon('maximize')}</button>
<button type="button" class="ide-btn ide-icon" data-pg="signout" title="Sign out" aria-label="Sign out">${icon('signout')}</button>
</div>
<div class="ide-body">
<nav class="ide-activity" aria-label="Views">
<button type="button" class="ide-act" data-pg="toggle-sidebar" id="pg-act-explorer" title="Explorer · Ctrl+B" aria-label="Explorer">${icon('files')}</button>
<button type="button" class="ide-act" data-pg="view" data-view="problems" title="Problems · Ctrl+Shift+M" aria-label="Problems">${icon('problems')}<span class="ide-act-badge" id="pg-act-badge" hidden></span></button>
<button type="button" class="ide-act" data-pg="view" data-view="output" title="Output · Ctrl+Shift+U" aria-label="Output">${icon('output')}</button>
<button type="button" class="ide-act" data-pg="view" data-view="terminal" title="Terminal · Ctrl+\`" aria-label="Terminal">${icon('terminal')}</button>
</nav>
<aside class="ide-sidebar" id="pg-sidebar" aria-label="Explorer">
<div class="ide-side-head"><span class="ide-side-title">Explorer</span><span class="ide-side-actions">
<button type="button" class="ide-btn ide-mini" data-pg="new" data-kind="ouro" title="New .ouro file">${icon('newOuro')}<span>.ouro</span></button>
<button type="button" class="ide-btn ide-mini" data-pg="new" data-kind="nod" title="New .nod file">${icon('newOuro')}<span>.nod</span></button>
<button type="button" class="ide-btn ide-mini ide-icon" data-pg="collapse-all" title="Collapse folders" aria-label="Collapse folders">${icon('collapse')}</button>
</span></div>
<div class="ide-tree" id="pg-tree" role="tree" aria-label="Workspace files"></div>
<p class="ide-side-note" id="pg-storage-note"></p>
</aside>
<div class="ide-scrim" data-pg="close-drawer" aria-hidden="true"></div>
<div class="ide-split ide-split-v" id="pg-split-v" role="separator" aria-orientation="vertical" aria-label="Resize the explorer" aria-controls="pg-sidebar" tabindex="0"></div>
<div class="ide-main">
<div class="ide-tabs" id="pg-tabs" role="tablist" aria-label="Open files"></div>
<div class="ide-workbench" id="pg-workbench" data-mode="code">
<div class="ide-editor-host" id="pg-editor"></div>
<div class="ide-split ide-split-wb" id="pg-split-wb" role="separator" aria-orientation="vertical" aria-label="Resize code and blueprint" tabindex="0" hidden></div>
<div class="ide-blueprint-host" id="pg-blueprint" hidden></div>
</div>
<div class="ide-empty" id="pg-empty" hidden><p class="ide-empty-title">No file is open</p><p>Open a file from the explorer, or create one.</p><div class="ide-empty-actions"><button type="button" class="ide-btn" data-pg="new" data-kind="ouro">${icon('newOuro')}<span>New .ouro file</span></button><button type="button" class="ide-btn" data-pg="new" data-kind="nod">${icon('newOuro')}<span>New .nod file</span></button></div>
<dl class="ide-keys"><dt>Run</dt><dd><kbd>F5</kbd> or <kbd>Ctrl</kbd>+<kbd>Enter</kbd></dd><dt>Save</dt><dd><kbd>Ctrl</kbd>+<kbd>S</kbd></dd><dt>Explorer</dt><dd><kbd>Ctrl</kbd>+<kbd>B</kbd></dd><dt>Panel</dt><dd><kbd>Ctrl</kbd>+<kbd>J</kbd></dd></dl></div>
<div class="ide-split ide-split-h" id="pg-split-h" role="separator" aria-orientation="horizontal" aria-label="Resize the panel" aria-controls="pg-panel" tabindex="0"></div>
<section class="ide-panel" id="pg-panel" aria-label="Panel">
<div class="ide-panel-head"><div class="ide-panel-tabs" role="tablist" aria-label="Panel views">
<button type="button" role="tab" class="ide-ptab" id="pg-tab-problems" data-pg="view" data-view="problems" aria-controls="pg-view-problems">Problems<span class="ide-badge" id="pg-problem-count" hidden></span></button>
<button type="button" role="tab" class="ide-ptab" id="pg-tab-output" data-pg="view" data-view="output" aria-controls="pg-view-output">Output</button>
<button type="button" role="tab" class="ide-ptab" id="pg-tab-terminal" data-pg="view" data-view="terminal" aria-controls="pg-view-terminal">Terminal</button>
</div><span class="ide-spacer"></span>
<button type="button" class="ide-btn ide-icon" data-pg="clear-terminal" id="pg-clear" title="Clear the terminal" aria-label="Clear the terminal">${icon('clear')}</button>
<button type="button" class="ide-btn ide-icon" data-pg="toggle-panel" id="pg-panel-toggle" title="Show or hide the panel · Ctrl+J" aria-label="Show or hide the panel" aria-expanded="true">${icon('panelDown')}</button></div>
<div class="ide-view" id="pg-view-problems" role="tabpanel" aria-labelledby="pg-tab-problems" tabindex="0"></div>
<div class="ide-view" id="pg-view-output" role="tabpanel" aria-labelledby="pg-tab-output" tabindex="0" aria-live="polite"></div>
<div class="ide-view ide-terminal" id="pg-view-terminal" role="tabpanel" aria-labelledby="pg-tab-terminal" tabindex="0"></div>
</section>
</div>
</div>
<footer class="ide-status" aria-label="Status">
<button type="button" class="ide-st ide-st-run" id="pg-st-run" data-pg="view" data-view="output"></button>
<button type="button" class="ide-st" id="pg-st-problems" data-pg="view" data-view="problems" title="Problems · Ctrl+Shift+M"></button>
<span class="ide-st ide-st-file" id="pg-st-file"></span>
<span class="ide-spacer"></span>
<span class="ide-st" id="pg-st-cursor"></span>
<span class="ide-st ide-st-wide">Spaces: 4</span>
<span class="ide-st ide-st-wide" id="pg-st-lang"></span>
<span class="ide-st ide-st-wide" id="pg-st-storage"></span>
</footer>
<div class="ide-menu" id="pg-menu" role="menu" hidden></div>
</div>`;

  /* Builds the IDE inside `app`. options: engine (unlocked), local (localStorage or null), onSignOut(message). */
  function mount(app, options) {
    const {engine, local} = options;
    app.innerHTML = SHELL;
    const root = app.querySelector('.ide');
    const $ = id => root.querySelector(`#${id}`);
    const el = {
      run: $('pg-run'), stop: $('pg-stop'), entry: $('pg-entry'), max: $('pg-max'), tree: $('pg-tree'), tabs: $('pg-tabs'),
      workbench: $('pg-workbench'), editorHost: $('pg-editor'), blueprintHost: $('pg-blueprint'), splitWb: $('pg-split-wb'),
      empty: $('pg-empty'), sidebar: $('pg-sidebar'), splitV: $('pg-split-v'), splitH: $('pg-split-h'),
      panel: $('pg-panel'), panelToggle: $('pg-panel-toggle'), clear: $('pg-clear'), problemCount: $('pg-problem-count'),
      actBadge: $('pg-act-badge'), actExplorer: $('pg-act-explorer'), menu: $('pg-menu'), storageNote: $('pg-storage-note'),
      stRun: $('pg-st-run'), stProblems: $('pg-st-problems'), stFile: $('pg-st-file'), stCursor: $('pg-st-cursor'),
      stLang: $('pg-st-lang'), stStorage: $('pg-st-storage'),
      views: Object.fromEntries(VIEWS.map(view => [view, $(`pg-view-${view}`)])),
      viewTabs: Object.fromEntries(VIEWS.map(view => [view, $(`pg-tab-${view}`)]))
    };

    let state = local ? W.load(local) : W.defaultState();
    let stored = true;
    let saveTimer = 0;
    let busy = false;
    let stopping = false;
    let runState = null;
    let ran = false;
    let marks = new Map();
    let groups = [];
    let problemIndex = -1;
    let downloadUrl = '';
    let editing = null;
    let menuActions = [];
    let treeFocus = null;
    let drawer = false;
    let compact = false;
    let ideActive = false;
    let ticker = 0;
    let runStarted = 0;
    let runStatus = {kind: 'idle', label: 'Ready'};
    let flash = '';
    let flashTimer = 0;
    let draggedTab = null;
    const views = new Map();
    const layout = loadLayout(local);
    const collapsed = new Set(layout.collapsed);

    let blueprintTimer = 0;
    const blueprint = BP.create(el.blueprintHost, {
      local,
      onEmit(text, filePath) {
        if (!filePath || state.files[filePath] === undefined) return;
        rememberView();
        state = W.edit(state, filePath, text);
        scheduleSave();
        if (state.active === filePath) editor.setDocument(text, views.get(filePath) || null, `Source of ${filePath}`);
        renderTabs();
      }
    });

    function scheduleBlueprint() {
      clearTimeout(blueprintTimer);
      blueprintTimer = setTimeout(() => {
        if (!state.active) return;
        blueprint.setSource(state.files[state.active] || '', state.active);
      }, 220);
    }

    function applyViewMode(mode) {
      const next = BP.MODES.includes(mode) ? mode : 'code';
      blueprint.setMode(next);
      el.workbench.dataset.mode = next;
      el.workbench.style.setProperty('--ide-split-code', `${Math.round(blueprint.getSplitRatio() * 100)}%`);
      const showCode = next === 'code' || next === 'split';
      const showBp = next === 'blueprint' || next === 'split';
      el.editorHost.hidden = !showCode;
      el.blueprintHost.hidden = !showBp;
      el.splitWb.hidden = next !== 'split';
      root.querySelectorAll('[data-pg="viewmode"]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.mode === next));
      });
      if (showBp && state.active) blueprint.setSource(state.files[state.active] || '', state.active);
      blueprint.resize();
    }

    const editor = E.create(el.editorHost, {
      label: 'Source code',
      onChange: text => {
        if (!state.active) return;
        const wasDirty = W.isDirty(state, state.active);
        state = W.edit(state, state.active, text);
        scheduleSave();
        scheduleBlueprint();
        if (marks.delete(state.active)) { renderTree(); renderTabs(); }
        else if (wasDirty !== W.isDirty(state, state.active)) renderTabs();
      },
      onCursor: renderCursor
    });

    /* ------------------------------------------------------------- persistence */

    function saveNow() {
      clearTimeout(saveTimer);
      saveTimer = 0;
      stored = local ? W.save(local, state) : false;
      renderStorage();
    }

    function scheduleSave() {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveNow, SAVE_DELAY_MS);
    }

    function saveLayout() {
      layout.collapsed = [...collapsed];
      try { if (local) local.setItem(LAYOUT_KEY, JSON.stringify(layout)); } catch { /* the layout then lasts until the page closes */ }
    }

    function renderStorage() {
      const text = stored ? 'Saved in this browser' : 'Not saved: this browser blocks or has no room for local storage, so the files last until you close the page';
      el.storageNote.textContent = text;
      el.storageNote.classList.toggle('is-warning', !stored);
      el.stStorage.textContent = flash || (stored ? 'Saved in this browser' : 'Not saved in this browser');
      el.stStorage.title = text;
      el.stStorage.classList.toggle('is-warning', !stored);
    }

    function flashStatus(message) {
      flash = message;
      clearTimeout(flashTimer);
      flashTimer = setTimeout(() => { flash = ''; if (root.isConnected) renderStorage(); }, 1600);
      renderStorage();
    }

    /* ------------------------------------------------------------- layout */

    function applyLayout() {
      const width = root.clientWidth;
      if (width > 0 && (width < COMPACT_WIDTH) !== compact) {
        compact = width < COMPACT_WIDTH;
        drawer = false;
      }
      root.dataset.compact = String(compact);
      const open = compact ? drawer : layout.sidebar;
      root.dataset.sidebar = open ? 'open' : 'closed';
      root.dataset.panel = layout.panel ? 'open' : 'closed';
      const sideWidth = clamp(layout.sidebarWidth, SIDEBAR.min, Math.max(SIDEBAR.min, Math.min(SIDEBAR.max, (width || 1000) - 360)));
      root.style.setProperty('--ide-side', `${sideWidth}px`);
      const main = root.querySelector('.ide-main');
      const column = main.clientHeight || 500;
      const room = column - el.tabs.offsetHeight - EDITOR_MIN;
      const panelHeight = clamp(layout.panelHeight ?? Math.round(column * PANEL.share), PANEL.min, Math.max(PANEL.min, room));
      root.style.setProperty('--ide-panel', `${panelHeight}px`);
      el.splitV.setAttribute('aria-valuenow', String(Math.round(sideWidth)));
      el.splitV.setAttribute('aria-valuemin', String(SIDEBAR.min));
      el.splitV.setAttribute('aria-valuemax', String(SIDEBAR.max));
      el.splitH.setAttribute('aria-valuenow', String(Math.round(panelHeight)));
      el.splitH.setAttribute('aria-valuemin', String(PANEL.min));
      el.splitV.hidden = !open || compact;
      el.splitH.hidden = !layout.panel;
      el.actExplorer.setAttribute('aria-pressed', String(open));
      root.querySelectorAll('[data-pg="toggle-sidebar"]').forEach(button => button.setAttribute('aria-expanded', String(open)));
      el.panelToggle.setAttribute('aria-expanded', String(layout.panel));
      el.panelToggle.innerHTML = icon(layout.panel ? 'panelDown' : 'panelUp');
      VIEWS.forEach(view => {
        const shown = layout.view === view;
        el.views[view].hidden = !shown || !layout.panel;
        el.viewTabs[view].setAttribute('aria-selected', String(shown));
        el.viewTabs[view].tabIndex = shown ? 0 : -1;
        root.querySelectorAll(`.ide-act[data-view="${view}"]`).forEach(button => button.setAttribute('aria-pressed', String(shown && layout.panel)));
      });
      el.clear.hidden = layout.view !== 'terminal' || !layout.panel;
      editor.refresh();
      blueprint.resize();
    }

    function toggleSidebar(force) {
      if (compact) drawer = force === undefined ? !drawer : force;
      else { layout.sidebar = force === undefined ? !layout.sidebar : force; saveLayout(); }
      applyLayout();
      if (root.dataset.sidebar === 'open') focusTree();
    }

    function showView(view, focus = false) {
      layout.view = view;
      layout.panel = true;
      saveLayout();
      applyLayout();
      if (focus) el.views[view].focus({preventScroll: true});
    }

    function togglePanel() {
      layout.panel = !layout.panel;
      saveLayout();
      applyLayout();
    }

    function setMaximized(on) {
      root.classList.toggle('is-max', on);
      document.documentElement.classList.toggle('pg-ide-max', on);
      el.max.setAttribute('aria-pressed', String(on));
      el.max.setAttribute('aria-label', on ? 'Leave the full window' : 'Fill the window');
      el.max.innerHTML = icon(on ? 'restore' : 'maximize');
      requestAnimationFrame(applyLayout);
    }

    /* Scrolls the page so the whole IDE sits under the sticky top bar. A run's result appears in the panel and the status bar
       at the bottom of the IDE; when those are below the fold, Run looks as if it did nothing. */
    function fitInView(forRun) {
      if (!root.isConnected || root.classList.contains('is-max')) return;
      const bar = document.querySelector('.topbar');
      const top = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0;
      const box = root.getBoundingClientRect();
      const room = window.innerHeight - top;
      if (box.top >= top && box.bottom <= window.innerHeight) return;
      let offset;
      if (box.height <= room) offset = box.top - top - Math.min(FIT_GAP, (room - box.height) / 2);
      else offset = forRun ? box.bottom - window.innerHeight : box.top - top;
      window.scrollTo({top: Math.max(0, window.scrollY + offset), behavior: forRun ? 'smooth' : 'instant'});
    }

    function splitter(handle, axis) {
      const resize = position => {
        if (axis === 'v') {
          layout.sidebarWidth = clamp(position - el.sidebar.getBoundingClientRect().left, SIDEBAR.min, SIDEBAR.max);
        } else {
          layout.panelHeight = Math.max(PANEL.min, el.panel.getBoundingClientRect().bottom - position);
        }
        applyLayout();
      };
      handle.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        event.preventDefault();
        handle.setPointerCapture(event.pointerId);
        root.classList.add('is-resizing');
        const move = e => resize(axis === 'v' ? e.clientX : e.clientY);
        const done = () => {
          root.classList.remove('is-resizing');
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', done);
          handle.removeEventListener('pointercancel', done);
          saveLayout();
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', done);
        handle.addEventListener('pointercancel', done);
      });
      handle.addEventListener('keydown', event => {
        const grow = axis === 'v' ? {ArrowRight: 1, ArrowLeft: -1} : {ArrowUp: 1, ArrowDown: -1};
        if (!(event.key in grow)) return;
        event.preventDefault();
        if (axis === 'v') layout.sidebarWidth = clamp(layout.sidebarWidth + grow[event.key] * KEY_STEP, SIDEBAR.min, SIDEBAR.max);
        else layout.panelHeight = Math.max(PANEL.min, el.panel.getBoundingClientRect().height + grow[event.key] * KEY_STEP);
        applyLayout();
        saveLayout();
      });
    }

    /* ------------------------------------------------------------- files */

    function rememberView() {
      if (state.active && !editor.textarea.disabled) views.set(state.active, editor.view());
    }

    function showActive(focus = false) {
      const path = state.active;
      el.workbench.hidden = !path;
      el.empty.hidden = Boolean(path);
      editor.setDocument(path ? state.files[path] : null, views.get(path) || null, path ? `Source of ${path}` : '');
      editor.setDiagnostics(marks.get(path) || []);
      applyViewMode(blueprint.getMode());
      if (path) blueprint.setSource(state.files[path] || '', path);
      renderTabs();
      renderTree();
      renderEntry();
      renderStatus();
      if (focus && path && (blueprint.getMode() === 'code' || blueprint.getMode() === 'split')) editor.focus();
    }

    function openFile(path, focus = true) {
      if (state.files[path] === undefined) return;
      if (path !== state.active) {
        rememberView();
        state = W.setActive(state, path);
        scheduleSave();
        showActive(focus);
      } else if (focus) {
        editor.focus();
      }
      treeFocus = path;
      if (compact && drawer) { drawer = false; applyLayout(); }
    }

    function closeTab(path) {
      if (!state.open.includes(path)) return;
      rememberView();
      const before = state.active;
      state = W.closeTab(state, path);
      scheduleSave();
      if (state.active !== before) showActive(false);
      else renderTabs();
    }

    function moveKeys(map) {
      for (const store of [views, marks]) {
        for (const path of [...store.keys()]) {
          const target = map(path);
          if (target !== path) { store.set(target, store.get(path)); store.delete(path); }
        }
      }
      if (treeFocus) treeFocus = map(treeFocus);
    }

    function forget(paths) {
      for (const path of paths) { views.delete(path); marks.delete(path); }
    }

    function saveActive() {
      if (!state.active) return;
      state = W.markSaved(state, [state.active]);
      saveNow();
      renderTabs();
      flashStatus(`Saved ${state.active}`);
    }

    function revert(path) {
      if (!W.isDirty(state, path)) return;
      rememberView();
      state = W.revert(state, path);
      saveNow();
      if (path === state.active) { views.delete(path); showActive(false); } else renderTabs();
    }

    function deleteFile(path) {
      if (!window.confirm(`Delete ${path}? This cannot be undone.`)) return;
      const fromTree = el.tree.contains(document.activeElement);
      rememberView();
      forget([path]);
      state = W.remove(state, path);
      saveNow();
      showActive(false);
      if (fromTree) focusTree();
    }

    function deleteFolder(folder) {
      const inside = W.paths(state).filter(path => under(path, folder));
      if (!window.confirm(`Delete the folder ${folder} and its ${fmt(inside.length)} file${inside.length === 1 ? '' : 's'}? This cannot be undone.`)) return;
      const fromTree = el.tree.contains(document.activeElement);
      rememberView();
      forget(inside);
      state = W.removeFolder(state, folder);
      saveNow();
      showActive(false);
      if (fromTree) focusTree();
    }

    function setEntry(path) {
      state = W.setEntry(state, path);
      scheduleSave();
      renderEntry();
      renderTree();
      renderTabs();
    }

    function replaceWorkspace(next, message) {
      views.clear();
      marks = new Map();
      groups = [];
      ran = false;
      runState = null;
      editing = null;
      runStatus = {kind: 'idle', label: 'Ready'};
      state = next;
      saveNow();
      showActive(false);
      el.views.output.innerHTML = `<p class="ide-panel-empty">${esc(message)}</p>`;
      renderProblems();
    }

    function loadExample(id) {
      const item = id === '__hello__' ? null : (window.OURO_EXAMPLES || {})[id];
      if (id !== '__hello__' && !item) return;
      rememberView();
      if (!state.pristine && !window.confirm('Replace the files in your workspace with this example? Your current files will be lost.')) return;
      replaceWorkspace(item ? W.fromExample(item) : W.defaultState(), 'Example loaded. Press F5 or Run to see its output.');
    }

    function resetWorkspace() {
      if (!window.confirm('Reset the workspace? Every file is deleted and the default program comes back.')) return;
      if (local) W.clear(local);
      replaceWorkspace(W.defaultState(), 'The workspace was reset.');
    }

    /* ------------------------------------------------------------- explorer */

    function errorCount(path) {
      return (marks.get(path) || []).filter(d => d.severity === 'error').length;
    }

    function nameInputRow(depth, kind) {
      return `<div class="ide-row is-editing" style="--depth:${depth}"><span class="ide-twisty"></span>${editing.type === 'folder' ? icon('folder', 'ide-ficon is-folder') : icon(kind === 'nod' ? 'nod' : 'ouro', `ide-ficon is-${kind}`)}<span class="ide-name-field"><input class="ide-name-input" id="pg-name" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${esc(editing.label)}" aria-describedby="pg-name-error"><span class="ide-name-error" id="pg-name-error" role="alert"></span></span></div>`;
    }

    function treeHtml(items, depth, folder) {
      let html = editing && editing.action === 'new' && editing.folder === folder ? nameInputRow(depth, editing.kind) : '';
      const entry = W.entryOf(state);
      for (const item of items) {
        if (editing && editing.action === 'rename' && editing.path === item.path) {
          html += nameInputRow(depth, item.kind);
          if (item.type === 'folder' && !collapsed.has(item.path)) html += `<div role="group">${treeHtml(item.children, depth + 1, item.path)}</div>`;
          continue;
        }
        const focused = treeFocus === item.path;
        if (item.type === 'folder') {
          const open = !collapsed.has(item.path);
          const errors = W.paths(state).filter(path => under(path, item.path)).reduce((sum, path) => sum + errorCount(path), 0);
          html += `<div class="ide-row is-folder${errors ? ' has-error' : ''}" role="treeitem" aria-level="${depth + 1}" aria-expanded="${open}" data-type="folder" data-path="${esc(item.path)}" tabindex="${focused ? 0 : -1}" style="--depth:${depth}" title="${esc(item.path)}"><span class="ide-twisty${open ? ' is-open' : ''}">${icon('chevron')}</span>${icon('folder', 'ide-ficon is-folder')}<span class="ide-name">${esc(item.name)}</span>${errors ? `<span class="ide-count">${fmt(errors)}</span>` : ''}<button type="button" class="ide-more" data-pg="row-menu" tabindex="-1" aria-label="Actions for ${esc(item.path)}">${icon('more')}</button></div>`;
          if (open) html += `<div role="group">${treeHtml(item.children, depth + 1, item.path)}</div>`;
        } else {
          const errors = errorCount(item.path);
          const active = item.path === state.active;
          html += `<div class="ide-row is-file${active ? ' is-active' : ''}${errors ? ' has-error' : ''}" role="treeitem" aria-level="${depth + 1}" aria-selected="${active}" data-type="file" data-path="${esc(item.path)}" tabindex="${focused ? 0 : -1}" style="--depth:${depth}" title="${esc(item.path)}"><span class="ide-twisty"></span>${fileIcon(item.path)}<span class="ide-name">${esc(item.name)}</span>${item.path === entry ? '<span class="ide-entry-mark" title="Runs when you press Run">▶</span>' : ''}${errors ? `<span class="ide-count">${fmt(errors)}</span>` : ''}<button type="button" class="ide-more" data-pg="row-menu" tabindex="-1" aria-label="Actions for ${esc(item.path)}">${icon('more')}</button></div>`;
        }
      }
      return html;
    }

    function renderTree() {
      const hadFocus = el.tree.contains(document.activeElement) && !editing;
      if (!treeFocus || (state.files[treeFocus] === undefined && !W.folders(state).includes(treeFocus))) treeFocus = state.active || W.tree(state)[0]?.path || null;
      const items = W.tree(state);
      el.tree.innerHTML = treeHtml(items, 0, '') || (editing ? '' : '<p class="ide-tree-empty">The workspace is empty. Create a file with the buttons above.</p>');
      if (!el.tree.querySelector('.ide-row[tabindex="0"]')) {
        const first = el.tree.querySelector('.ide-row[data-path]');
        if (first) first.tabIndex = 0;
      }
      if (editing) startNameInput();
      else if (hadFocus) focusTree();
    }

    const visibleRows = () => [...el.tree.querySelectorAll('.ide-row[data-path]')];
    const rowOf = path => visibleRows().find(row => row.dataset.path === path) || null;

    function focusTree(path = treeFocus) {
      const row = (path && rowOf(path)) || el.tree.querySelector('.ide-row[tabindex="0"]') || visibleRows()[0];
      if (!row) return;
      visibleRows().forEach(other => { other.tabIndex = other === row ? 0 : -1; });
      treeFocus = row.dataset.path;
      row.focus({preventScroll: false});
    }

    function toggleFolder(path, open) {
      const isOpen = !collapsed.has(path);
      if (open === isOpen) return false;
      if (isOpen) collapsed.add(path); else collapsed.delete(path);
      saveLayout();
      treeFocus = path;
      renderTree();
      focusTree(path);
      return true;
    }

    function treeKeys(event) {
      const row = event.target.closest('.ide-row[data-path]');
      if (!row) return;
      const rows = visibleRows();
      const index = rows.indexOf(row);
      const path = row.dataset.path;
      const folder = row.dataset.type === 'folder';
      const go = target => { if (target) { event.preventDefault(); focusTree(target.dataset.path); } };
      if (event.key === 'ArrowDown') go(rows[index + 1]);
      else if (event.key === 'ArrowUp') go(rows[index - 1]);
      else if (event.key === 'Home') go(rows[0]);
      else if (event.key === 'End') go(rows[rows.length - 1]);
      else if (event.key === 'ArrowRight' && folder) { event.preventDefault(); if (!toggleFolder(path, true)) go(rows[index + 1]); }
      else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (!(folder && toggleFolder(path, false)) && parentOf(path)) focusTree(parentOf(path));
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (folder) toggleFolder(path, collapsed.has(path));
        else openFile(path, event.key === 'Enter');
      } else if (event.key === 'F2') { event.preventDefault(); startRename(path, folder ? 'folder' : 'file'); }
      else if (event.key === 'Delete') { event.preventDefault(); if (folder) deleteFolder(path); else deleteFile(path); }
      else if (event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey)) { event.preventDefault(); openRowMenu(row); }
    }

    /* ------------------------------------------------------------- naming */

    function startNew(kind, folder = '') {
      closeMenu();
      if (folder) collapsed.delete(folder);
      if (compact) drawer = true;
      else layout.sidebar = true;
      applyLayout();
      editing = {action: 'new', type: 'file', kind, folder, label: `Name of the new .${kind} file${folder ? ` in ${folder}` : ''}`};
      renderTree();
    }

    function startRename(path, type) {
      closeMenu();
      editing = {action: 'rename', type, path, kind: W.kindOf(path), folder: parentOf(path), label: `New name for ${path}`};
      renderTree();
    }

    function startNameInput() {
      const input = el.tree.querySelector('#pg-name');
      if (!input) return;
      const name = editing.action === 'rename' ? editing.path.slice(editing.folder ? editing.folder.length + 1 : 0) : '';
      input.value = name;
      input.focus({preventScroll: false});
      const stem = editing.type === 'file' && name ? name.length - (W.kindOf(name) === 'ouro' ? 5 : 4) : name.length;
      input.setSelectionRange(0, Math.max(0, stem));
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); commitName(true); }
        else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); cancelName(); }
      });
      input.addEventListener('blur', () => { if (editing && input.isConnected) commitName(false); });
    }

    function cancelName() {
      const back = editing && editing.action === 'rename' ? editing.path : null;
      editing = null;
      renderTree();
      if (back) focusTree(back); else if (state.active) editor.focus();
    }

    /* Applies the typed name. An invalid name keeps the field open with the reason when Enter was pressed, and is dropped
       when the field lost focus. */
    function commitName(fromKey) {
      const input = el.tree.querySelector('#pg-name');
      if (!editing || !input) return;
      const mode = editing;
      const typed = input.value.trim();
      const prefix = mode.folder ? `${mode.folder}/` : '';
      if (!typed || (mode.action === 'rename' && `${prefix}${typed}` === mode.path)) { cancelName(); return; }
      let check;
      if (mode.type === 'folder') check = W.validateFolderName(state, `${prefix}${typed}`, mode.path);
      else check = W.validateName(state, `${prefix}${typed}`, mode.action === 'rename' ? mode.kind : (W.kindOf(typed) || mode.kind), mode.action === 'rename' ? mode.path : null);
      if (!check.ok) {
        if (!fromKey) { cancelName(); return; }
        el.tree.querySelector('#pg-name-error').textContent = check.message;
        input.setAttribute('aria-invalid', 'true');
        return;
      }
      editing = null;
      rememberView();
      if (mode.action === 'new') {
        state = W.create(state, check.path, NEW_TEXT[W.kindOf(check.path)]);
        saveNow();
        treeFocus = check.path;
        showActive(true);
        if (compact && drawer) { drawer = false; applyLayout(); }
        return;
      }
      if (mode.type === 'folder') {
        if (check.path === mode.path) { renderTree(); focusTree(mode.path); return; }
        moveKeys(path => (path === mode.path || under(path, mode.path) ? `${check.path}${path.slice(mode.path.length)}` : path));
        for (const path of [...collapsed]) {
          if (path === mode.path || under(path, mode.path)) { collapsed.delete(path); collapsed.add(`${check.path}${path.slice(mode.path.length)}`); }
        }
        saveLayout();
        state = W.renameFolder(state, mode.path, check.path);
      } else {
        moveKeys(path => (path === mode.path ? check.path : path));
        state = W.rename(state, mode.path, check.path);
      }
      saveNow();
      treeFocus = check.path;
      showActive(false);
      focusTree(treeFocus);
    }

    /* ------------------------------------------------------------- menus */

    function openMenu(items, x, y) {
      menuActions = items.filter(item => item !== '-').map(item => item.run);
      let index = 0;
      el.menu.innerHTML = items.map(item => (item === '-'
        ? '<div class="ide-menu-sep" role="separator"></div>'
        : `<button type="button" role="menuitem" class="ide-menu-item${item.danger ? ' is-danger' : ''}" data-menu="${index++}" tabindex="-1"><span>${esc(item.label)}</span>${item.keys ? `<kbd>${esc(item.keys)}</kbd>` : ''}</button>`)).join('');
      el.menu.hidden = false;
      const box = root.getBoundingClientRect();
      const width = el.menu.offsetWidth;
      const height = el.menu.offsetHeight;
      el.menu.style.left = `${clamp(x - box.left, 4, Math.max(4, box.width - width - 4))}px`;
      el.menu.style.top = `${clamp(y - box.top, 4, Math.max(4, box.height - height - 4))}px`;
      el.menu.querySelector('.ide-menu-item').focus();
    }

    function closeMenu(restore = null) {
      if (el.menu.hidden) return;
      el.menu.hidden = true;
      el.menu.innerHTML = '';
      menuActions = [];
      if (restore) restore.focus({preventScroll: true});
    }

    function fileMenu(path) {
      const items = [{label: 'Open', run: () => openFile(path)}];
      if (W.kindOf(path) === 'ouro' && W.entryOf(state) !== path) items.push({label: 'Run this file (set as entry)', run: () => setEntry(path)});
      if (W.isDirty(state, path)) items.push({label: 'Revert unsaved changes', run: () => revert(path)});
      items.push('-', {label: 'Rename…', keys: 'F2', run: () => startRename(path, 'file')}, {label: 'Delete', keys: 'Del', danger: true, run: () => deleteFile(path)});
      return items;
    }

    function folderMenu(folder) {
      return [
        {label: 'New .ouro file here', run: () => startNew('ouro', folder)},
        {label: 'New .nod file here', run: () => startNew('nod', folder)},
        '-',
        {label: 'Rename folder…', keys: 'F2', run: () => startRename(folder, 'folder')},
        {label: 'Delete folder', keys: 'Del', danger: true, run: () => deleteFolder(folder)}
      ];
    }

    function rootMenu() {
      return [{label: 'New .ouro file', run: () => startNew('ouro')}, {label: 'New .nod file', run: () => startNew('nod')}];
    }

    function tabMenu(path) {
      const items = [{label: 'Close', run: () => closeTab(path)}];
      if (state.open.length > 1) items.push({label: 'Close others', run: () => state.open.filter(other => other !== path).forEach(closeTab)});
      items.push({label: 'Close all', run: () => [...state.open].forEach(closeTab)});
      if (W.isDirty(state, path)) items.push('-', {label: 'Save', keys: 'Ctrl+S', run: () => { openFile(path, false); saveActive(); }}, {label: 'Revert unsaved changes', run: () => revert(path)});
      items.push('-', {label: 'Rename…', run: () => startRename(path, 'file')});
      return items;
    }

    function openRowMenu(row, x = null, y = null) {
      const rect = row.getBoundingClientRect();
      const path = row.dataset.path;
      treeFocus = path;
      openMenu(row.dataset.type === 'folder' ? folderMenu(path) : fileMenu(path), x ?? rect.left + 24, y ?? rect.bottom);
    }

    function menuKeys(event) {
      const items = [...el.menu.querySelectorAll('.ide-menu-item')];
      const index = items.indexOf(document.activeElement);
      const go = i => { event.preventDefault(); items[(i + items.length) % items.length].focus(); };
      if (event.key === 'ArrowDown') go(index + 1);
      else if (event.key === 'ArrowUp') go(index - 1);
      else if (event.key === 'Home') go(0);
      else if (event.key === 'End') go(items.length - 1);
      else if (event.key === 'Escape' || event.key === 'Tab') { event.preventDefault(); event.stopPropagation(); closeMenu(rowOf(treeFocus) || el.tree); }
    }

    /* Scrolls only `box`, never the page, so that `item` is inside it. */
    function revealInside(box, item, axis) {
      const outer = box.getBoundingClientRect();
      const inner = item.getBoundingClientRect();
      if (axis === 'x') {
        if (inner.left < outer.left) box.scrollLeft -= outer.left - inner.left;
        else if (inner.right > outer.right) box.scrollLeft += inner.right - outer.right;
      } else if (inner.top < outer.top) {
        box.scrollTop -= outer.top - inner.top;
      } else if (inner.bottom > outer.bottom) {
        box.scrollTop += inner.bottom - outer.bottom;
      }
    }

    /* ------------------------------------------------------------- tabs */

    function renderTabs() {
      const entry = W.entryOf(state);
      const names = state.open.map(path => W.baseName(path));
      el.tabs.innerHTML = state.open.map(path => {
        const name = W.baseName(path);
        const hint = names.filter(other => other === name).length > 1 && parentOf(path) ? `<span class="ide-tab-hint">${esc(parentOf(path))}</span>` : '';
        const active = path === state.active;
        const dirty = W.isDirty(state, path);
        const errors = errorCount(path);
        return `<div class="ide-tab${active ? ' is-active' : ''}${dirty ? ' is-dirty' : ''}${errors ? ' has-error' : ''}" role="tab" aria-selected="${active}" tabindex="${active ? 0 : -1}" draggable="true" data-path="${esc(path)}" title="${esc(path)}${dirty ? ' · unsaved changes' : ''}">${fileIcon(path)}<span class="ide-tab-name">${esc(name)}</span>${hint}${path === entry ? '<span class="ide-entry-mark" aria-label="(runs)">▶</span>' : ''}<button type="button" class="ide-tab-close" data-pg="close-tab" data-path="${esc(path)}" tabindex="-1" aria-label="Close ${esc(path)}${dirty ? ' (unsaved changes)' : ''}">${icon('close')}</button></div>`;
      }).join('');
      const current = el.tabs.querySelector('.ide-tab.is-active');
      if (current) revealInside(el.tabs, current, 'x');
      renderStatus();
    }

    function tabKeys(event) {
      const tab = event.target.closest('.ide-tab');
      if (!tab) return;
      const path = tab.dataset.path;
      const index = state.open.indexOf(path);
      const step = {ArrowLeft: -1, ArrowRight: 1}[event.key];
      if (step && event.shiftKey) {
        event.preventDefault();
        state = W.moveTab(state, path, index + step);
        scheduleSave();
        renderTabs();
        el.tabs.querySelector(`.ide-tab[data-path="${CSS.escape(path)}"]`)?.focus();
      } else if (step) {
        const next = state.open[clamp(index + step, 0, state.open.length - 1)];
        event.preventDefault();
        openFile(next, false);
        el.tabs.querySelector(`.ide-tab[data-path="${CSS.escape(next)}"]`)?.focus();
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openFile(path, true);
      } else if (event.key === 'Delete') {
        event.preventDefault();
        closeTab(path);
        el.tabs.querySelector('.ide-tab.is-active')?.focus();
      } else if (event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey)) {
        event.preventDefault();
        const rect = tab.getBoundingClientRect();
        openMenu(tabMenu(path), rect.left + 12, rect.bottom);
      }
    }

    function dropIndex(x) {
      const others = [...el.tabs.querySelectorAll('.ide-tab')].filter(tab => tab.dataset.path !== draggedTab);
      const at = others.findIndex(tab => { const r = tab.getBoundingClientRect(); return x < r.left + r.width / 2; });
      return {others, index: at === -1 ? others.length : at};
    }

    function clearDropMarks() {
      el.tabs.querySelectorAll('.drop-before, .drop-after').forEach(tab => tab.classList.remove('drop-before', 'drop-after'));
    }

    /* ------------------------------------------------------------- status */

    function renderEntry() {
      const candidates = W.ouroFiles(state);
      const entry = W.entryOf(state);
      el.entry.innerHTML = candidates.length === 0
        ? '<option value="">Add a .ouro file to run</option>'
        : (entry ? '' : '<option value="" selected disabled>Choose the file to run…</option>') + candidates.map(path => `<option value="${esc(path)}"${path === entry ? ' selected' : ''}>${esc(path)}</option>`).join('');
      el.entry.disabled = candidates.length < 2 || busy;
      el.run.disabled = busy || !entry;
    }

    function renderRunButtons() {
      el.run.hidden = busy;
      el.stop.hidden = !busy;
      el.stop.disabled = stopping;
      el.stop.querySelector('span').textContent = stopping ? 'Stopping…' : 'Stop';
      renderEntry();
    }

    function renderStatus() {
      const kind = busy ? 'running' : runStatus.kind;
      const label = busy ? `Running ${W.entryOf(runState) || ''} · ${seconds(performance.now() - runStarted)}` : runStatus.label;
      el.stRun.className = `ide-st ide-st-run is-${kind}`;
      el.stRun.textContent = label;
      el.stRun.title = busy ? 'Running: Shift+F5 stops the program' : 'Show the output';
      const all = groups.flatMap(group => group.items);
      const {errors, warnings} = O.counts(all.map(item => item.d));
      el.stProblems.innerHTML = `<span class="ide-sev error">⊗</span> ${fmt(errors)} <span class="ide-sev warning">⚠</span> ${fmt(warnings)}`;
      el.stProblems.setAttribute('aria-label', `${errors} error${errors === 1 ? '' : 's'}, ${warnings} warning${warnings === 1 ? '' : 's'}`);
      const path = state.active;
      el.stFile.textContent = path ? `${path}${W.isDirty(state, path) ? ' ●' : ''}` : 'No file open';
      el.stFile.title = path && W.isDirty(state, path) ? 'Unsaved changes: Ctrl+S saves' : '';
      el.stLang.textContent = path ? LANGUAGES[W.kindOf(path)] : '';
      el.stCursor.hidden = !path;
      if (path) renderCursor(editor.cursor());
    }

    function renderCursor(position) {
      if (!state.active) return;
      el.stCursor.textContent = `Ln ${fmt(position.line)}, Col ${fmt(position.column)}${position.selected ? ` (${fmt(position.selected)} selected)` : ''}`;
    }

    function renderProblems() {
      const all = groups.flatMap(group => group.items);
      el.views.problems.innerHTML = O.problemsHtml(groups, ran);
      el.problemCount.hidden = all.length === 0;
      el.problemCount.textContent = fmt(all.length);
      el.actBadge.hidden = all.length === 0;
      el.actBadge.textContent = all.length > 99 ? '99+' : String(all.length);
      problemIndex = -1;
      renderStatus();
    }

    function jumpTo(path, line, column) {
      if (state.files[path] === undefined) return;
      openFile(path, false);
      editor.reveal(line, column);
    }

    /* F8 and Shift+F8: the next or previous problem that points into a workspace file. */
    function stepProblem(direction) {
      const targets = groups.flatMap(group => group.items).filter(item => item.path && item.d.line && state.files[item.path] !== undefined);
      if (!targets.length) return;
      problemIndex = (problemIndex + direction + targets.length) % targets.length;
      const {path, d} = targets[problemIndex];
      jumpTo(path, d.line, d.column || 1);
      const buttons = [...el.views.problems.querySelectorAll('.ide-problem[data-pg="jump"]')];
      buttons.forEach(button => button.classList.remove('is-current'));
      const match = buttons.find(button => button.dataset.path === path && Number(button.dataset.line) === d.line && Number(button.dataset.column) === (d.column || 1));
      if (match) { match.classList.add('is-current'); revealInside(el.views.problems, match, 'y'); }
    }

    /* ------------------------------------------------------------- run */

    /* Where a diagnostic points in the workspace, or null when it names no line of a workspace file. */
    function diagnosticTarget(d) {
      if (!d.line || !runState) return null;
      const path = d.file ? W.diagnosticPath(runState, d.file) : W.entryOf(runState);
      return path && state.files[path] !== undefined ? path : null;
    }

    function addTerminalEntry(run) {
      const entry = document.createElement('div');
      entry.className = 'ide-term-entry';
      entry.innerHTML = O.terminalEntryHtml(run, '', null);
      const view = el.views.terminal;
      view.querySelector('.ide-panel-empty')?.remove();
      view.append(entry);
      while (view.querySelectorAll('.ide-term-entry').length > O.TERMINAL_ENTRIES) view.querySelector('.ide-term-entry').remove();
      view.scrollTop = view.scrollHeight;
      return entry;
    }

    function resetTerminal() {
      el.views.terminal.innerHTML = '<p class="ide-panel-empty">Each run is listed here with its output, the compiler\'s messages and how it ended.</p>';
    }

    async function run() {
      if (busy) return;
      const order = W.runOrder(state);
      if (!order) {
        el.views.output.innerHTML = `<div class="callout"><strong>Nothing to run</strong>${esc(W.ouroFiles(state).length ? 'Choose which .ouro file runs, in the Entry list of the toolbar.' : 'Add a .ouro file with a node main to run.')}</div>`;
        showView('output');
        return;
      }
      state = W.markSaved(state);
      saveNow();
      busy = true;
      stopping = false;
      runState = state;
      ran = true;
      marks = new Map();
      groups = [];
      editor.setDiagnostics([]);
      runStarted = performance.now();
      fitInView(true);
      renderRunButtons();
      renderProblems();
      renderTree();
      renderTabs();
      const runInfo = {entry: order.names[0], files: order.names.length};
      const term = addTerminalEntry(runInfo);
      el.views.output.innerHTML = '<div class="ide-out ide-live"><div class="ide-out-label"><span>Output so far (stdout)</span><span>running</span></div><pre id="pg-live"></pre></div>';
      if (layout.view === 'problems' || !layout.panel) showView('output');
      let printed = '';
      let frame = 0;
      const paint = () => {
        frame = 0;
        for (const pre of [root.querySelector('#pg-live'), term.querySelector('pre[data-live]')]) {
          if (!pre) continue;
          const box = pre.closest('.ide-view') || pre;
          const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 4;
          pre.textContent = O.shownText(printed, pre.id === 'pg-live' ? O.SHOWN_CHARS : O.TERMINAL_CHARS);
          if (atEnd) box.scrollTop = box.scrollHeight;
        }
      };
      ticker = setInterval(() => { if (root.isConnected && busy) renderStatus(); }, 100);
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
      ticker = 0;
      if (frame) cancelAnimationFrame(frame);
      busy = false;
      stopping = false;
      if (!root.isConnected) return;
      if (outcome.signOut) { options.onSignOut(outcome.signOut); return; }
      if (outcome.result) finishRun(outcome.result, printed, term, runInfo);
      else {
        const message = outcome.code ? `${outcome.problem} (Error code ${outcome.code})` : outcome.problem;
        runStatus = {kind: 'bad', label: 'Could not run'};
        el.views.output.innerHTML = `<div class="callout warning"><strong>Could not run the program</strong>${esc(message)}</div>`;
        term.innerHTML = O.terminalEntryHtml(runInfo, printed, {problem: message});
        renderRunButtons();
        renderStatus();
      }
    }

    function finishRun(result, printed, term, runInfo) {
      for (const d of result.diagnostics) {
        const target = diagnosticTarget(d);
        if (!target) continue;
        if (!marks.has(target)) marks.set(target, []);
        marks.get(target).push({line: d.line, column: d.column || 1, severity: d.severity, code: d.code, message: d.message});
      }
      groups = O.problemGroups(result.diagnostics, diagnosticTarget);
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
      downloadUrl = result.stdout.length > O.SHOWN_CHARS ? URL.createObjectURL(new Blob([result.stdout], {type: 'text/plain'})) : '';
      el.views.output.innerHTML = O.outputHtml(result, printed, downloadUrl);
      term.innerHTML = O.terminalEntryHtml(runInfo, printed, {result});
      el.views.terminal.scrollTop = el.views.terminal.scrollHeight;
      const outcome = O.outcomeOf(result);
      runStatus = {kind: outcome.kind, label: result.stopped ? outcome.label : `${outcome.label} · ${fmt(result.durationMs)} ms`};
      editor.setDiagnostics(marks.get(state.active) || []);
      renderRunButtons();
      renderProblems();
      renderTree();
      renderTabs();
      if (result.diagnostics.some(d => d.severity === 'error')) showView('problems');
    }

    function stop() {
      if (!busy || stopping) return;
      stopping = true;
      renderRunButtons();
      engine.stop();
    }

    /* ------------------------------------------------------------- events */

    function onClick(event) {
      if (!el.menu.hidden && !el.menu.contains(event.target)) closeMenu();
      const menuItem = event.target.closest('[data-menu]');
      if (menuItem) { const action = menuActions[Number(menuItem.dataset.menu)]; closeMenu(); if (action) action(); return; }
      const target = event.target.closest('[data-pg]');
      if (target) {
        const action = target.dataset.pg;
        if (action === 'run') run();
        else if (action === 'stop') stop();
        else if (action === 'signout') { saveNow(); options.onSignOut('Signed out.'); }
        else if (action === 'toggle-sidebar') toggleSidebar();
        else if (action === 'close-drawer') toggleSidebar(false);
        else if (action === 'view') { if (target.classList.contains('ide-act') && layout.view === target.dataset.view && layout.panel) togglePanel(); else showView(target.dataset.view); }
        else if (action === 'toggle-panel') togglePanel();
        else if (action === 'clear-terminal') resetTerminal();
        else if (action === 'maximize') setMaximized(!root.classList.contains('is-max'));
        else if (action === 'reset') resetWorkspace();
        else if (action === 'viewmode') applyViewMode(target.dataset.mode);
        else if (action === 'new') startNew(target.dataset.kind);
        else if (action === 'collapse-all') { W.folders(state).forEach(folder => collapsed.add(folder)); saveLayout(); renderTree(); }
        else if (action === 'jump') jumpTo(target.dataset.path, Number(target.dataset.line), Number(target.dataset.column));
        else if (action === 'close-tab') { event.stopPropagation(); closeTab(target.dataset.path); }
        else if (action === 'row-menu') { const row = target.closest('.ide-row'); const rect = target.getBoundingClientRect(); openRowMenu(row, rect.left, rect.bottom); }
        return;
      }
      const row = event.target.closest('.ide-row[data-path]');
      if (row) {
        treeFocus = row.dataset.path;
        if (row.dataset.type === 'folder') toggleFolder(row.dataset.path, collapsed.has(row.dataset.path));
        else { openFile(row.dataset.path, false); focusTree(row.dataset.path); }
        return;
      }
      const tab = event.target.closest('.ide-tab');
      if (tab) openFile(tab.dataset.path, true);
    }

    function onContextMenu(event) {
      const row = event.target.closest('.ide-row[data-path]');
      const tab = event.target.closest('.ide-tab');
      if (row) { event.preventDefault(); openRowMenu(row, event.clientX, event.clientY); }
      else if (tab) { event.preventDefault(); openMenu(tabMenu(tab.dataset.path), event.clientX, event.clientY); }
      else if (el.tree.contains(event.target) || event.target === el.tree) { event.preventDefault(); openMenu(rootMenu(), event.clientX, event.clientY); }
    }

    function onGlobalKey(event) {
      if (!ideActive || !root.isConnected) return;
      const ctrl = event.ctrlKey || event.metaKey;
      const key = event.key.toLowerCase();
      const handle = action => { event.preventDefault(); event.stopPropagation(); action(); };
      if (event.key === 'F5' && event.shiftKey) handle(stop);
      else if (event.key === 'F5' || (ctrl && event.key === 'Enter')) handle(run);
      else if (ctrl && !event.shiftKey && key === 's') handle(saveActive);
      else if (ctrl && !event.shiftKey && key === 'b') handle(() => toggleSidebar());
      else if (ctrl && !event.shiftKey && key === 'j') handle(togglePanel);
      else if (ctrl && event.shiftKey && key === 'm') handle(() => showView('problems', true));
      else if (ctrl && event.shiftKey && key === 'u') handle(() => showView('output', true));
      else if (ctrl && event.shiftKey && key === 'e') handle(() => { toggleSidebar(true); focusTree(); });
      else if (ctrl && (event.key === '`' || event.code === 'Backquote')) handle(() => showView('terminal', true));
      else if (event.key === 'F8') handle(() => stepProblem(event.shiftKey ? -1 : 1));
      else if (event.key === 'Escape' && !el.menu.hidden) handle(() => closeMenu(rowOf(treeFocus)));
      else if (event.key === 'Escape' && compact && drawer && !editing) handle(() => toggleSidebar(false));
      else if (event.key === 'Escape' && root.classList.contains('is-max') && event.target !== editor.textarea && !editing) handle(() => setMaximized(false));
    }

    const markActive = event => { ideActive = root.contains(event.target); };

    root.addEventListener('click', onClick);
    root.addEventListener('contextmenu', onContextMenu);
    root.addEventListener('auxclick', event => {
      const tab = event.button === 1 && event.target.closest('.ide-tab');
      if (tab) { event.preventDefault(); closeTab(tab.dataset.path); }
    });
    root.addEventListener('dblclick', event => {
      const row = event.target.closest('.ide-row.is-file');
      if (row) openFile(row.dataset.path, true);
      if (event.target.closest('.ide-split-h')) togglePanel();
    });
    root.addEventListener('change', event => {
      if (event.target.id === 'pg-example' && event.target.value) { loadExample(event.target.value); event.target.value = ''; }
      if (event.target.id === 'pg-entry' && event.target.value) setEntry(event.target.value);
    });
    el.tree.addEventListener('keydown', treeKeys);
    el.tree.addEventListener('focusin', event => {
      const row = event.target.closest('.ide-row[data-path]');
      if (row) treeFocus = row.dataset.path;
    });
    el.tabs.addEventListener('keydown', tabKeys);
    el.menu.addEventListener('keydown', menuKeys);
    el.menu.addEventListener('pointerdown', event => event.preventDefault());
    el.menu.addEventListener('focusout', event => { if (!el.menu.contains(event.relatedTarget)) closeMenu(); });
    el.tabs.addEventListener('dragstart', event => {
      const tab = event.target.closest('.ide-tab');
      if (!tab) return;
      draggedTab = tab.dataset.path;
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', draggedTab);
      tab.classList.add('is-dragging');
    });
    el.tabs.addEventListener('dragover', event => {
      if (!draggedTab) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      clearDropMarks();
      const {others, index} = dropIndex(event.clientX);
      if (others[index]) others[index].classList.add('drop-before');
      else if (others.length) others[others.length - 1].classList.add('drop-after');
    });
    el.tabs.addEventListener('drop', event => {
      if (!draggedTab) return;
      event.preventDefault();
      const {index} = dropIndex(event.clientX);
      state = W.moveTab(state, draggedTab, index);
      scheduleSave();
      draggedTab = null;
      renderTabs();
    });
    el.tabs.addEventListener('dragend', () => { draggedTab = null; clearDropMarks(); el.tabs.querySelectorAll('.is-dragging').forEach(tab => tab.classList.remove('is-dragging')); });
    document.addEventListener('keydown', onGlobalKey, true);
    document.addEventListener('pointerdown', markActive, true);
    document.addEventListener('focusin', markActive, true);
    const resized = typeof ResizeObserver === 'function' ? new ResizeObserver(() => applyLayout()) : null;
    if (resized) resized.observe(root);
    else window.addEventListener('resize', applyLayout);
    splitter(el.splitV, 'v');
    splitter(el.splitH, 'h');
    (() => {
      const handle = el.splitWb;
      let live = null;
      const onMove = event => {
        if (!live) return;
        const box = el.workbench.getBoundingClientRect();
        if (box.width < 80) return;
        const ratio = clamp((event.clientX - box.left) / box.width, 0.2, 0.8);
        blueprint.setSplitRatio(ratio);
        el.workbench.style.setProperty('--ide-split-code', `${Math.round(ratio * 100)}%`);
      };
      const onUp = () => {
        if (!live) return;
        live = null;
        root.classList.remove('is-resizing');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      handle.addEventListener('pointerdown', event => {
        if (el.workbench.dataset.mode !== 'split') return;
        live = true;
        root.classList.add('is-resizing');
        handle.setPointerCapture(event.pointerId);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        event.preventDefault();
      });
      handle.addEventListener('keydown', event => {
        if (el.workbench.dataset.mode !== 'split') return;
        const step = event.key === 'ArrowRight' ? 0.02 : event.key === 'ArrowLeft' ? -0.02 : 0;
        if (!step) return;
        event.preventDefault();
        const ratio = clamp(blueprint.getSplitRatio() + step, 0.2, 0.8);
        blueprint.setSplitRatio(ratio);
        el.workbench.style.setProperty('--ide-split-code', `${Math.round(ratio * 100)}%`);
      });
    })();

    resetTerminal();
    el.views.output.innerHTML = '<p class="ide-panel-empty">Press <kbd>F5</kbd> or <kbd>Ctrl</kbd>+<kbd>Enter</kbd>, or choose Run. The program\'s output appears here while it runs.</p>';
    renderProblems();
    renderRunButtons();
    applyLayout();
    showActive(false);
    renderStorage();
    if (!location.hash.includes('/')) requestAnimationFrame(() => fitInView(false));

    return {
      /* Writes a pending save now; called before the page goes away. */
      flush() { if (saveTimer) saveNow(); },
      dispose() {
        if (saveTimer) saveNow();
        clearInterval(ticker);
        clearTimeout(flashTimer);
        clearTimeout(blueprintTimer);
        editor.destroy();
        blueprint.destroy();
        if (resized) resized.disconnect();
        else window.removeEventListener('resize', applyLayout);
        document.removeEventListener('keydown', onGlobalKey, true);
        document.removeEventListener('pointerdown', markActive, true);
        document.removeEventListener('focusin', markActive, true);
        document.documentElement.classList.remove('pg-ide-max');
        if (downloadUrl) URL.revokeObjectURL(downloadUrl);
      }
    };
  }

  window.OURO_PLAYGROUND_IDE = {mount};
})();
