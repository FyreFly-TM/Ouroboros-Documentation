  /* Playground workspace: the .ouro, .nod and .var files a reader edits, kept in localStorage. Pure functions over a plain state
   {files: {path: text}, active, entry, pristine, open: [path], saved: {path: text}}; `open` lists the editor tabs in order
   and `saved` holds each file as it was last saved, so a file whose text differs from it has unsaved changes.
   playground.js draws it and the tests run it without a browser. */
(root => {
  const STORAGE_KEY = 'ouro-playground-workspace';
  const FORMAT = 2;
  const DEFAULT_ENTRY = 'main.ouro';
  const DEFAULT_SOURCE = '// Edit this program, then press Ctrl+Enter to run it\nnode main\n    "Hello from the playground\\n" -> Print\nend\n';
  const KINDS = {ouro: '.ouro', nod: '.nod', var: '.var'};
  const FORBIDDEN = /[\\:*?"<>|\u0000-\u001f\u007f]/;

  const byPath = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const kindOf = path => (path.endsWith('.ouro') ? 'ouro' : path.endsWith('.nod') ? 'nod' : path.endsWith('.var') ? 'var' : null);
  const paths = state => Object.keys(state.files).sort(byPath);
  const ouroFiles = state => paths(state).filter(path => kindOf(path) === 'ouro');
  const findPath = (state, path) => paths(state).find(existing => existing.toLowerCase() === path.toLowerCase()) || null;

  /* Resolves '.' and '..' parts; null when the path climbs above the workspace or is empty. */
  function normalizePath(path) {
    const parts = [];
    for (const part of String(path).split('/')) {
      if (part === '' || part === '.') continue;
      if (part === '..') {
        if (parts.length === 0) return null;
        parts.pop();
      } else {
        parts.push(part);
      }
    }
    return parts.length ? parts.join('/') : null;
  }

  const folderOf = path => (path.includes('/') ? path.slice(0, path.lastIndexOf('/') + 1) : '');
  const baseName = path => path.slice(path.lastIndexOf('/') + 1);

  /* Every folder that holds a file, as 'lib' or 'lib/geo', sorted. */
  function folders(state) {
    const found = new Set();
    for (const path of paths(state)) {
      const parts = path.split('/');
      for (let i = 1; i < parts.length; i++) found.add(parts.slice(0, i).join('/'));
    }
    return [...found].sort(byPath);
  }

  const findFolder = (state, folder) => folders(state).find(existing => existing.toLowerCase() === folder.toLowerCase()) || null;

  function partsProblem(parts) {
    if (parts.some(part => part === '' || part === '.' || part === '..')) return 'Use folder names separated by /, without empty, "." or ".." parts.';
    if (parts.some(part => FORBIDDEN.test(part) || part !== part.trim())) return 'File and folder names cannot contain \\ : * ? " < > | or start or end with a space.';
    return null;
  }

  /* Checks a name typed for a new or renamed file. A name without an extension gets the one of its kind. */
  function validateName(state, typed, kind, current = null) {
    const extension = KINDS[kind];
    let name = String(typed || '').trim().replace(/^\.\/+/, '');
    if (!name) return {ok: false, message: `Enter a file name, for example ${kind === 'ouro' ? 'main.ouro' : kind === 'var' ? 'types.var or lib/types.var' : 'shapes.nod or lib/shapes.nod'}.`};
    if (!kindOf(name) && !/\.[^./]*$/.test(name.split('/').pop())) name += extension;
    if (!name.endsWith(extension)) return {ok: false, message: `A ${extension} file name must end in ${extension}.`};
    if (name.startsWith('/')) return {ok: false, message: 'Use folder names separated by /, without empty, "." or ".." parts.'};
    const problem = partsProblem(name.split('/'));
    if (problem) return {ok: false, message: problem};
    if (baseName(name) === extension) return {ok: false, message: `Give the file a name before ${extension}.`};
    const clash = findPath(state, name);
    if (clash && clash !== current) return {ok: false, message: `${clash} already exists.`};
    if (findFolder(state, name)) return {ok: false, message: `${findFolder(state, name)} is a folder.`};
    return {ok: true, path: name};
  }

  /* Checks a folder name typed to rename a folder; the folder path comes back without a trailing /. */
  function validateFolderName(state, typed, current) {
    const name = String(typed || '').trim().replace(/^\.\/+/, '').replace(/\/+$/, '');
    if (!name) return {ok: false, message: 'Enter a folder name, for example lib or lib/geometry.'};
    if (name.startsWith('/')) return {ok: false, message: 'Use folder names separated by /, without empty, "." or ".." parts.'};
    const problem = partsProblem(name.split('/'));
    if (problem) return {ok: false, message: problem};
    if (kindOf(name)) return {ok: false, message: 'A folder name cannot end in .ouro, .nod or .var.'};
    if (name.toLowerCase() === current.toLowerCase()) return {ok: true, path: name};
    if (name.toLowerCase().startsWith(`${current.toLowerCase()}/`)) return {ok: false, message: 'A folder cannot move into itself.'};
    const clash = findFolder(state, name) || findPath(state, name);
    if (clash) return {ok: false, message: `${clash} already exists.`};
    return {ok: true, path: name};
  }

  /* The file that runs: the chosen one, or the only .ouro file. Null when there is none or several and none was chosen. */
  function entryOf(state) {
    if (state.entry && state.files[state.entry] !== undefined) return state.entry;
    const candidates = ouroFiles(state);
    return candidates.length === 1 ? candidates[0] : null;
  }

  const touched = (state, changes) => ({...state, ...changes, pristine: false});

  /* The tab list with `path` added right after the open file, as an editor opens a file next to the current tab. */
  function withTab(state, path) {
    if (state.open.includes(path)) return state.open;
    const at = state.active ? state.open.indexOf(state.active) : -1;
    return at === -1 ? [...state.open, path] : [...state.open.slice(0, at + 1), path, ...state.open.slice(at + 1)];
  }

  function create(state, path, text = '') {
    const files = {...state.files, [path]: text};
    const next = touched(state, {files, active: path, open: withTab(state, path), saved: {...state.saved, [path]: text}});
    next.entry = entryOf(state) || (kindOf(path) === 'ouro' && ouroFiles(next).length === 1 ? path : null);
    return next;
  }

  function rename(state, from, to) {
    const files = {};
    const saved = {};
    for (const path of paths(state)) {
      files[path === from ? to : path] = state.files[path];
      saved[path === from ? to : path] = state.saved[path];
    }
    const entry = entryOf(state);
    return touched(state, {
      files,
      active: state.active === from ? to : state.active,
      entry: entry === from ? (kindOf(to) === 'ouro' ? to : null) : entry,
      open: state.open.map(path => (path === from ? to : path)),
      saved
    });
  }

  function remove(state, path) {
    const order = paths(state);
    const index = order.indexOf(path);
    const files = {...state.files};
    const saved = {...state.saved};
    delete files[path];
    delete saved[path];
    const rest = order.filter(existing => existing !== path);
    const active = state.active === path ? (rest[Math.min(index, rest.length - 1)] || null) : state.active;
    const open = state.open.filter(existing => existing !== path);
    const next = touched(state, {files, active, open: active && !open.includes(active) ? [...open, active] : open, saved});
    const previous = entryOf(state);
    next.entry = previous && previous !== path ? previous : null;
    if (!next.entry) next.entry = entryOf({...next, entry: null});
    return next;
  }

  const inFolder = (path, folder) => path.startsWith(`${folder}/`);

  /* Moves every file of `from` (and its subfolders) under `to`, keeping tabs, the entry and saved text with the files. */
  function renameFolder(state, from, to) {
    let next = state;
    for (const path of paths(state).filter(existing => inFolder(existing, from))) next = rename(next, path, `${to}${path.slice(from.length)}`);
    return next;
  }

  function removeFolder(state, folder) {
    let next = state;
    for (const path of paths(state).filter(existing => inFolder(existing, folder))) next = remove(next, path);
    return next;
  }

  const edit = (state, path, text) => (state.files[path] === text ? state : touched(state, {files: {...state.files, [path]: text}}));
  const setActive = (state, path) => (state.files[path] === undefined ? state : {...state, active: path, open: withTab(state, path)});
  const setEntry = (state, path) => (kindOf(path) === 'ouro' && state.files[path] !== undefined ? {...state, entry: path} : state);

  /* Closes a tab; when it was the open file, the tab to its right (or else its left) becomes the open file. */
  function closeTab(state, path) {
    const index = state.open.indexOf(path);
    if (index === -1) return state;
    const open = state.open.filter(existing => existing !== path);
    const active = state.active === path ? (open[Math.min(index, open.length - 1)] || null) : state.active;
    return {...state, open, active};
  }

  /* Moves a tab to position `index` of the tab list (clamped). */
  function moveTab(state, path, index) {
    const from = state.open.indexOf(path);
    if (from === -1) return state;
    const open = state.open.filter(existing => existing !== path);
    const at = Math.max(0, Math.min(index, open.length));
    open.splice(at, 0, path);
    return open.every((existing, i) => existing === state.open[i]) ? state : {...state, open};
  }

  const isDirty = (state, path) => state.files[path] !== undefined && state.saved[path] !== state.files[path];
  const dirtyPaths = state => paths(state).filter(path => isDirty(state, path));

  /* Records the current text of the given files (every file when none are given) as saved. */
  function markSaved(state, which = paths(state)) {
    const changed = which.filter(path => isDirty(state, path));
    if (!changed.length) return state;
    const saved = {...state.saved};
    for (const path of changed) saved[path] = state.files[path];
    return {...state, saved};
  }

  const revert = (state, path) => (isDirty(state, path) ? edit(state, path, state.saved[path]) : state);

  /* The explorer tree: folders first, then files, each sorted by name. */
  function tree(state) {
    const rootNode = {folders: new Map(), files: []};
    for (const path of paths(state)) {
      const parts = path.split('/');
      let node = rootNode;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!node.folders.has(parts[i])) node.folders.set(parts[i], {folders: new Map(), files: []});
        node = node.folders.get(parts[i]);
      }
      node.files.push(path);
    }
    const build = (node, prefix) => [
      ...[...node.folders.keys()].sort(byPath).map(name => ({type: 'folder', name, path: `${prefix}${name}`, children: build(node.folders.get(name), `${prefix}${name}/`)})),
      ...node.files.sort(byPath).map(path => ({type: 'file', name: baseName(path), path, kind: kindOf(path)}))
    ];
    return build(rootNode, '');
  }

  /* Files in the order the interpreter takes them: the entry first, then every other file by path. */
  function runOrder(state) {
    const entry = entryOf(state);
    if (!entry) return null;
    const names = [entry, ...paths(state).filter(path => path !== entry)];
    return {names, contents: names.map(path => state.files[path])};
  }

  /* Diagnostics name files relative to the entry file's folder (DIAG-001); this maps them back to workspace paths. */
  function diagnosticPath(state, label) {
    const entry = entryOf(state);
    if (!label || !entry) return null;
    const path = normalizePath(folderOf(entry) + label);
    return path && state.files[path] !== undefined ? path : null;
  }

  const defaultState = () => ({files: {[DEFAULT_ENTRY]: DEFAULT_SOURCE}, active: DEFAULT_ENTRY, entry: DEFAULT_ENTRY, pristine: true, open: [DEFAULT_ENTRY], saved: {[DEFAULT_ENTRY]: DEFAULT_SOURCE}});

  function fromExample(item) {
    const files = {[DEFAULT_ENTRY]: item.ouro.endsWith('\n') ? item.ouro : `${item.ouro}\n`};
    for (const [name, text] of Object.entries(item.nod || {})) files[name] = text;
    for (const [name, text] of Object.entries(item.var || {})) files[name] = text;
    return {files, active: DEFAULT_ENTRY, entry: DEFAULT_ENTRY, pristine: true, open: [DEFAULT_ENTRY], saved: {...files}};
  }

  const serialize = state => JSON.stringify({format: FORMAT, files: state.files, active: state.active, entry: state.entry, pristine: state.pristine, open: state.open, saved: state.saved});

  /* Reads saved text back; anything that is not a workspace this code wrote gives null, and the page starts fresh.
     Format 1 (before tabs and saved text) loads with the open file as the only tab and every file saved. */
  function parse(text) {
    let data;
    try { data = JSON.parse(text); } catch { return null; }
    if (!data || (data.format !== 1 && data.format !== FORMAT) || !data.files || typeof data.files !== 'object' || Array.isArray(data.files)) return null;
    const state = {files: {}, active: null, entry: null, pristine: data.pristine === true, open: [], saved: {}};
    for (const [path, content] of Object.entries(data.files)) {
      if (typeof content !== 'string') return null;
      const check = validateName(state, path, kindOf(path) || 'ouro');
      if (!check.ok || check.path !== path) return null;
      state.files[path] = content;
    }
    state.active = typeof data.active === 'string' && state.files[data.active] !== undefined ? data.active : (paths(state)[0] || null);
    state.entry = typeof data.entry === 'string' && kindOf(data.entry) === 'ouro' && state.files[data.entry] !== undefined ? data.entry : null;
    const savedData = data.saved && typeof data.saved === 'object' && !Array.isArray(data.saved) ? data.saved : {};
    for (const path of Object.keys(state.files)) state.saved[path] = typeof savedData[path] === 'string' ? savedData[path] : state.files[path];
    const openData = Array.isArray(data.open) ? data.open : [];
    state.open = openData.filter((path, i) => typeof path === 'string' && state.files[path] !== undefined && openData.indexOf(path) === i);
    if (state.active && !state.open.includes(state.active)) state.open.push(state.active);
    return state;
  }

  function load(storage) {
    let text = null;
    try { text = storage.getItem(STORAGE_KEY); } catch { return defaultState(); }
    return (text !== null && parse(text)) || defaultState();
  }

  /* False when the browser refuses to store the workspace (storage full or blocked); the files then live until the page closes. */
  function save(storage, state) {
    try { storage.setItem(STORAGE_KEY, serialize(state)); return true; } catch { return false; }
  }

  function clear(storage) {
    try { storage.removeItem(STORAGE_KEY); } catch { /* nothing was stored */ }
  }

  root.OURO_PLAYGROUND_WORKSPACE = {
    STORAGE_KEY, DEFAULT_ENTRY, DEFAULT_SOURCE, kindOf, paths, ouroFiles, folderOf, baseName, folders, normalizePath, validateName,
    validateFolderName, entryOf, create, rename, remove, renameFolder, removeFolder, edit, setActive, setEntry, closeTab, moveTab,
    isDirty, dirtyPaths, markSaved, revert, tree, runOrder, diagnosticPath, defaultState, fromExample, serialize, parse, load, save, clear
  };
})(typeof window === 'undefined' ? globalThis : window);
