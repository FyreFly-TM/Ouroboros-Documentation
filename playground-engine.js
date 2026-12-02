/* Playground engine: the stage 0 interpreter compiled to WebAssembly, shipped encrypted as playground-bundle.bin.
   The token decrypts it in this tab; each run gets a fresh Web Worker that is terminated when the time limit passes. */
window.OURO_PLAYGROUND_ENGINE = (() => {
  const BUNDLE_FILE = 'playground-bundle.bin';
  const WORKER_FILE = 'playground-worker.js';
  /* index.html carries this meta tag only when the bundle ships beside it. Its value versions every Playground request
     so a new release never mixes with cached files. URLs stay relative for sites under a subpath. */
  const versionMeta = document.querySelector('meta[name="ouro-playground-version"]');
  const VERSION = versionMeta ? versionMeta.content : '';
  const versioned = file => `${file}?v=${encodeURIComponent(VERSION)}`;

  function stoppedResult(fields, started) {
    return {exitCode: -1, stdout: '', stderr: '', diagnostics: [], timedOut: false, outputTruncated: false, memoryLimitExceeded: false, durationMs: Math.round(performance.now() - started), ...fields};
  }

  function browserEngine() {
    const bundleApi = window.OURO_PLAYGROUND_BUNDLE;
    let bundle = null;
    let key = null;
    let warm = null;
    const engine = {
      limits: null,
      async unlock(token) {
        if (!bundle) {
          let response;
          try {
            response = await fetch(versioned(BUNDLE_FILE), {credentials: 'omit'});
          } catch {
            return {ok: false, message: 'Playground unavailable right now. Check your connection and try again.'};
          }
          if (!response.ok) return {ok: false, message: 'Playground unavailable right now. Please try again later.'};
          bundle = new Uint8Array(await response.arrayBuffer());
        }
        let unlocked;
        try {
          unlocked = await bundleApi.unlock(bundle, token);
        } catch (error) {
          if (error instanceof bundleApi.BundleLockedError) return {ok: false, message: 'That token wasn\'t accepted. Check it and try again.'};
          return {ok: false, message: 'Playground unavailable right now. Please try again later.'};
        }
        const manifest = JSON.parse(new TextDecoder().decode(unlocked.files.get('playground.json')));
        key = unlocked.key;
        engine.limits = {timeoutSeconds: manifest.timeoutSeconds, maxSourceBytes: manifest.maxSourceBytes, maxOutputBytes: manifest.maxOutputBytes};
        warm = spawn();
        return {ok: true};
      },
      async run(source) {
        if (!key) return {signOut: 'Enter your access token again.'};
        const slot = warm || spawn();
        warm = null;
        const ready = await slot.ready;
        if (!ready.ok) {
          slot.worker.terminate();
          warm = spawn();
          return {problem: 'The Playground could not start. Reload the page and try again.'};
        }
        const started = performance.now();
        const outcome = await new Promise(resolve => {
          const timer = setTimeout(() => resolve({type: 'timeout'}), engine.limits.timeoutSeconds * 1000);
          slot.worker.onmessage = ({data}) => { clearTimeout(timer); resolve(data); };
          slot.worker.onerror = event => { clearTimeout(timer); resolve({type: 'crashed', reason: 'crash', message: event.message}); };
          slot.worker.postMessage({type: 'run', names: ['main.ouro'], contents: [source], maxOutputBytes: engine.limits.maxOutputBytes});
        });
        slot.worker.terminate();
        if (key) warm = spawn();
        if (outcome.type === 'result') return {result: {timedOut: false, ...outcome.result}};
        if (outcome.type === 'timeout') return {result: stoppedResult({timedOut: true}, started)};
        if (outcome.reason === 'memory') return {result: stoppedResult({memoryLimitExceeded: true, stderr: 'Out of memory.'}, started)};
        if (outcome.reason === 'stack') return {problem: 'This program is nested too deeply to run in the browser. Reduce the nesting, or run it with chimera run.'};
        return {problem: 'The program stopped unexpectedly. Reload the page and try again.'};
      },
      lock() {
        key = null;
        engine.limits = null;
        if (warm) warm.worker.terminate();
        warm = null;
      }
    };

    function spawn() {
      const worker = new Worker(versioned(WORKER_FILE));
      const ready = new Promise(resolve => {
        worker.onmessage = ({data}) => resolve(data.type === 'ready' ? {ok: true} : {ok: false, message: data.message});
        worker.onerror = event => resolve({ok: false, message: event.message || 'the worker script failed to load'});
      });
      worker.postMessage({type: 'init', key, bundle});
      return {worker, ready};
    }

    return engine;
  }

  async function detect() {
    if (location.protocol === 'file:') {
      return {ok: false, reason: 'Open the handbook from its website to use the Playground.'};
    }
    if (!VERSION) {
      return {ok: false, reason: 'Please try again later.'};
    }
    if (!window.OURO_PLAYGROUND_BUNDLE || typeof Worker !== 'function' || typeof WebAssembly !== 'object' || !(window.crypto && crypto.subtle)) {
      return {ok: false, reason: 'This browser cannot run it. Try a current version of Chrome, Edge, Firefox or Safari.'};
    }
    return {ok: true, engine: browserEngine()};
  }

  return {detect};
})();
