/* Playground workspace: the .ouro and .nod files a reader edits, kept in localStorage. Pure functions over a plain state
   {files: {path: text}, active, entry, pristine}; playground.js draws it and the tests run it without a browser. */
(root => {
  const STORAGE_KEY = 'ouro-playground-workspace';
  const FORMAT = 1;
  const DEFAULT_ENTRY = 'main.ouro';
  const DEFAULT_SOURCE = '// Edit this program, then press Ctrl+Enter to run it\nnode main\n    "Hello from the playground\\n" -> Print\nend\n';
  const KINDS = {ouro: '.ouro', nod: '.nod'};
  const FORBIDDEN = /[\\:*?"<>|\u0000-\u001f\u007f]/;

  const byPath = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const kindOf = path => (path.endsWith('.ouro') ? 'ouro' : path.endsWith('.nod') ? 'nod' : null);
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

  /* Checks a name typed for a new or renamed file. A name without an extension gets the one of its kind. */
  function validateName(state, typed, kind, current = null) {
    const extension = KINDS[kind];
    let name = String(typed || '').trim().replace(/^\.\/+/, '');
    if (!name) return {ok: false, message: `Enter a file name, for example ${kind === 'ouro' ? 'main.ouro' : 'shapes.nod or lib/shapes.nod'}.`};
    if (!kindOf(name) && !/\.[^./]*$/.test(name.split('/').pop())) name += extension;
    if (!name.endsWith(extension)) return {ok: false, message: `A ${extension} file name must end in ${extension}.`};
    const parts = name.split('/');
    if (name.startsWith('/') || parts.some(part => part === '' || part === '.' || part === '..')) {
      return {ok: false, message: 'Use folder names separated by /, without empty, "." or ".." parts.'};
    }
    if (parts.some(part => FORBIDDEN.test(part) || part !== part.trim())) {
      return {ok: false, message: 'File and folder names cannot contain \\ : * ? " < > | or start or end with a space.'};
    }
    if (parts[parts.length - 1] === extension) return {ok: false, message: `Give the file a name before ${extension}.`};
    const clash = findPath(state, name);
    if (clash && clash !== current) return {ok: false, message: `${clash} already exists.`};
    return {ok: true, path: name};
  }

  /* The file that runs: the chosen one, or the only .ouro file. Null when there is none or several and none was chosen. */
  function entryOf(state) {
    if (state.entry && state.files[state.entry] !== undefined) return state.entry;
    const candidates = ouroFiles(state);
    return candidates.length === 1 ? candidates[0] : null;
  }

  const touched = (state, changes) => ({...state, ...changes, pristine: false});

  function create(state, path, text = '') {
    const files = {...state.files, [path]: text};
    const next = touched(state, {files, active: path});
    next.entry = entryOf(state) || (kindOf(path) === 'ouro' && ouroFiles(next).length === 1 ? path : null);
    return next;
  }

  function rename(state, from, to) {
    const files = {};
    for (const path of paths(state)) files[path === from ? to : path] = state.files[path];
    const entry = entryOf(state);
    return touched(state, {
      files,
      active: state.active === from ? to : state.active,
      entry: entry === from ? (kindOf(to) === 'ouro' ? to : null) : entry
    });
  }

  function remove(state, path) {
    const order = paths(state);
    const index = order.indexOf(path);
    const files = {...state.files};
    delete files[path];
    const rest = order.filter(existing => existing !== path);
    const active = state.active === path ? (rest[Math.min(index, rest.length - 1)] || null) : state.active;
    const next = touched(state, {files, active});
    const previous = entryOf(state);
    next.entry = previous && previous !== path ? previous : null;
    if (!next.entry) next.entry = entryOf({...next, entry: null});
    return next;
  }

  const edit = (state, path, text) => (state.files[path] === text ? state : touched(state, {files: {...state.files, [path]: text}}));
  const setActive = (state, path) => (state.files[path] === undefined ? state : {...state, active: path});
  const setEntry = (state, path) => (kindOf(path) === 'ouro' && state.files[path] !== undefined ? {...state, entry: path} : state);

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

  const defaultState = () => ({files: {[DEFAULT_ENTRY]: DEFAULT_SOURCE}, active: DEFAULT_ENTRY, entry: DEFAULT_ENTRY, pristine: true});

  function fromExample(item) {
    const files = {[DEFAULT_ENTRY]: item.ouro.endsWith('\n') ? item.ouro : `${item.ouro}\n`};
    for (const [name, text] of Object.entries(item.nod || {})) files[name] = text;
    return {files, active: DEFAULT_ENTRY, entry: DEFAULT_ENTRY, pristine: true};
  }

  const serialize = state => JSON.stringify({format: FORMAT, files: state.files, active: state.active, entry: state.entry, pristine: state.pristine});

  /* Reads saved text back; anything that is not a workspace this code wrote gives null, and the page starts fresh. */
  function parse(text) {
    let data;
    try { data = JSON.parse(text); } catch { return null; }
    if (!data || data.format !== FORMAT || !data.files || typeof data.files !== 'object' || Array.isArray(data.files)) return null;
    const state = {files: {}, active: null, entry: null, pristine: data.pristine === true};
    for (const [path, content] of Object.entries(data.files)) {
      if (typeof content !== 'string') return null;
      const check = validateName(state, path, kindOf(path) || 'ouro');
      if (!check.ok || check.path !== path) return null;
      state.files[path] = content;
    }
    state.active = typeof data.active === 'string' && state.files[data.active] !== undefined ? data.active : (paths(state)[0] || null);
    state.entry = typeof data.entry === 'string' && kindOf(data.entry) === 'ouro' && state.files[data.entry] !== undefined ? data.entry : null;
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
    STORAGE_KEY, DEFAULT_ENTRY, DEFAULT_SOURCE, kindOf, paths, ouroFiles, folderOf, normalizePath, validateName, entryOf,
    create, rename, remove, edit, setActive, setEntry, runOrder, diagnosticPath, defaultState, fromExample, serialize, parse,
    load, save, clear
  };
})(typeof window === 'undefined' ? globalThis : window);
