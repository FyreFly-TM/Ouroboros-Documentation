/* Playground engine: the stage 0 interpreter compiled to WebAssembly, shipped encrypted as playground-bundle.bin.
   The token decrypts it in this tab. Each run gets a fresh Web Worker, so the page stays responsive however long a
   program runs; stop() terminates the worker, which is the only way a program that never finishes ends. */
window.OURO_PLAYGROUND_ENGINE = (() => {
  const BUNDLE_FILE = 'playground-bundle.bin';
  const WORKER_FILE = 'playground-worker.js';
  /* index.html carries this meta tag only when the bundle ships beside it. Its value versions every Playground request
     so a new release never mixes with cached files. URLs stay relative for sites under a subpath. */
  const VERSION_FORMAT = /^[0-9a-f]{12}$/;
  const INDEX_VERSION_TAG = /<meta\s+name="ouro-playground-version"\s+content="([0-9a-f]{12})"/;
  const versionMeta = document.querySelector('meta[name="ouro-playground-version"]');
  let version = versionMeta && VERSION_FORMAT.test(versionMeta.content) ? versionMeta.content : '';
  const versioned = file => `${file}?v=${encodeURIComponent(version)}`;

  /* Every failure has a stable code that readers can quote. The code and a short detail (never a token) also go to the console. */
  const MESSAGES = {
    'PG-FILE': 'Open the handbook from its website to use the Playground.',
    'PG-VER': 'The Playground isn\'t available on this copy of the handbook.',
    'PG-SEC': 'The Playground needs a secure connection. Open this page over https.',
    'PG-ENV': 'This browser can\'t run the Playground. Try a current version of Chrome, Edge, Firefox or Safari.',
    'PG-NET': 'The Playground files couldn\'t be downloaded. Check your connection and try again.',
    'PG-NET-404': 'The Playground files couldn\'t be found on this site. Reload the page, and tell the site owner if it keeps happening.',
    'PG-NET-HTTP': 'The site couldn\'t send the Playground files right now. Try again in a moment.',
    'PG-BAD': 'The Playground files on the site are damaged or incomplete. Reload the page, and tell the site owner if it keeps happening.',
    'PG-OLD': 'This page is out of date. Reload it (Ctrl+F5) and try again.',
    'PG-DEC': 'That token wasn\'t accepted. Check it and try again.',
    'PG-WRK': 'The Playground\'s helper script couldn\'t be loaded. Reload the page and try again.',
    'PG-RT': 'The Playground couldn\'t start in this browser. Reload the page and try again.',
    'PG-RUN': 'The program stopped unexpectedly. Reload the page and try again.',
    'PG-ERR': 'The Playground ran into an unexpected problem. Reload the page and try again.'
  };

  function failure(code, detail = '') {
    const text = String(detail).slice(0, 200);
    console.error(`Ouroboros Playground ${code}${text ? `: ${text}` : ''}`);
    const message = MESSAGES[code] || (code.startsWith('PG-NET-') ? MESSAGES['PG-NET-HTTP'] : MESSAGES['PG-ERR']);
    return {ok: false, code, message};
  }

  function stoppedResult(fields, started) {
    return {exitCode: -1, stdout: '', stderr: '', diagnostics: [], stopped: false, memoryLimitExceeded: false, durationMs: Math.round(performance.now() - started), ...fields};
  }

  const errorName = error => (error && error.name) || 'Error';

  function browserEngine() {
    const bundleApi = window.OURO_PLAYGROUND_BUNDLE;
    let bundle = null;
    let key = null;
    let warm = null;
    let active = null;

    async function download() {
      let response;
      try {
        // no-cache revalidates with the server every time, so a redeploy is picked up even while the old page is cached.
        response = await fetch(versioned(BUNDLE_FILE), {credentials: 'omit', cache: 'no-cache'});
      } catch (error) {
        return failure('PG-NET', errorName(error));
      }
      if (!response.ok) return failure(`PG-NET-${response.status}`, `HTTP ${response.status}`);
      let bytes;
      try {
        bytes = new Uint8Array(await response.arrayBuffer());
      } catch (error) {
        return failure('PG-NET', errorName(error));
      }
      if (!bundleApi.isBundle(bytes)) return failure('PG-BAD', `${bytes.length} bytes that are not a bundle`);
      return {ok: true, bytes};
    }

    const engine = {
      get running() { return active !== null; },
      async unlock(token) {
        if (!bundle) {
          const downloaded = await download();
          if (!downloaded.ok) return downloaded;
          bundle = downloaded.bytes;
        }
        let unlocked;
        try {
          unlocked = await bundleApi.unlock(bundle, token);
        } catch (error) {
          if (error instanceof bundleApi.BundleLockedError) {
            // A bundle whose fingerprint differs from index.html belongs to another publish, so the token is not necessarily wrong.
            const stale = await bundleApi.fingerprint(bundle) !== version;
            if (stale) bundle = null;
            return failure(stale ? 'PG-OLD' : 'PG-DEC', `bundle ${version}`);
          }
          bundle = null;
          return failure('PG-BAD', errorName(error));
        }
        try {
          JSON.parse(new TextDecoder().decode(unlocked.files.get('playground.json')));
        } catch (error) {
          bundle = null;
          return failure('PG-BAD', `manifest: ${errorName(error)}`);
        }
        key = unlocked.key;
        warm = spawn();
        const ready = await warm.ready;
        if (!ready.ok) {
          const started = failure(ready.code, ready.detail);
          engine.lock();
          return started;
        }
        return {ok: true};
      },
      /* Runs one program. names and contents list the workspace files with the entry .ouro file first; onOutput gets
         printed text while the program runs. Only one program runs at a time. */
      async run(names, contents, onOutput = () => {}) {
        if (!key) return {signOut: 'Enter your access token again.'};
        if (active) return {problem: 'A program is already running. Stop it first.'};
        let stopRequested = false;
        const run = {stop: () => { stopRequested = true; }};
        active = run;
        const slot = warm || spawn();
        warm = null;
        const ready = await slot.ready;
        if (!ready.ok || stopRequested) {
          slot.worker.terminate();
          active = null;
          if (key) warm = spawn();
          if (stopRequested) return {result: stoppedResult({stopped: true}, performance.now())};
          const started = failure(ready.code, ready.detail);
          return {problem: started.message, code: started.code};
        }
        const started = performance.now();
        let printed = '';
        const outcome = await new Promise(resolve => {
          run.stop = () => resolve({type: 'stopped'});
          slot.worker.onmessage = ({data}) => {
            if (data.type !== 'output') { resolve(data); return; }
            printed += data.text;
            onOutput(data.text);
          };
          slot.worker.onerror = event => resolve({type: 'crashed', reason: 'crash', message: event.message});
          slot.worker.postMessage({type: 'run', names, contents});
        });
        slot.worker.terminate();
        active = null;
        if (key) warm = spawn();
        if (outcome.type === 'result') return {result: {stopped: false, ...outcome.result}};
        if (outcome.type === 'stopped') return {result: stoppedResult({stopped: true, stdout: printed}, started)};
        if (outcome.reason === 'memory') return {result: stoppedResult({memoryLimitExceeded: true, stdout: printed, stderr: 'Out of memory.'}, started)};
        if (outcome.reason === 'stack') return {problem: 'This program ran out of stack space in the browser. Make its recursion or nesting shallower and run it again.'};
        const crashed = failure('PG-RUN', outcome.message || '');
        return {problem: crashed.message, code: crashed.code};
      },
      /* Ends the running program; its run() call then reports stopped: true with the text printed so far. */
      stop() {
        if (active) active.stop();
      },
      lock() {
        key = null;
        if (active) active.stop();
        if (warm) warm.worker.terminate();
        warm = null;
      }
    };

    function spawn() {
      let worker;
      try {
        worker = new Worker(versioned(WORKER_FILE));
      } catch (error) {
        return {worker: {terminate() {}}, ready: Promise.resolve({ok: false, code: 'PG-WRK', detail: errorName(error)})};
      }
      const ready = new Promise(resolve => {
        worker.onmessage = ({data}) => resolve(data.type === 'ready' ? {ok: true} : {ok: false, code: 'PG-RT', detail: data.message});
        worker.onerror = event => resolve({ok: false, code: 'PG-WRK', detail: event.message || 'the worker script failed to load'});
      });
      worker.postMessage({type: 'init', key, bundle});
      return {worker, ready};
    }

    return engine;
  }

  /* A browser can pair an index.html cached before the Playground was published with scripts that are already new.
     The published index.html is then read once without the cache; only a current page that lacks the tag means this copy has no Playground. */
  async function readVersionFromServer() {
    let response;
    try {
      response = await fetch(`index.html?fresh=${Date.now()}`, {credentials: 'omit', cache: 'no-store'});
    } catch (error) {
      return failure('PG-NET', `index.html: ${errorName(error)}`);
    }
    if (!response.ok) return failure(`PG-NET-${response.status}`, `index.html: HTTP ${response.status}`);
    let html;
    try {
      html = await response.text();
    } catch (error) {
      return failure('PG-NET', `index.html: ${errorName(error)}`);
    }
    const tag = INDEX_VERSION_TAG.exec(html);
    if (!tag) return failure('PG-VER', 'index.html has no version tag, also when fetched without the cache');
    version = tag[1];
    return {ok: true};
  }

  async function detect() {
    if (location.protocol === 'file:') return failure('PG-FILE');
    if (window.isSecureContext === false) return failure('PG-SEC');
    if (!window.OURO_PLAYGROUND_BUNDLE || typeof Worker !== 'function' || typeof WebAssembly !== 'object' || !(window.crypto && crypto.subtle)) return failure('PG-ENV');
    if (!version) {
      const found = await readVersionFromServer();
      if (!found.ok) return found;
    }
    return {ok: true, engine: browserEngine()};
  }

  return {detect};
})();
