/* Web Worker that hosts the in-browser interpreter for one run.
   playground-engine.js creates a fresh worker per run; Stop terminates it, which ends a program that never finishes. */
'use strict';

// dotnet.js treats a worker without this flag as one of its own thread workers and never starts the runtime.
self.dotnetSidecar = true;
// The worker URL carries the publish version (?v=...); reusing it keeps this script and the bundle helpers from one publish.
importScripts(`playground-bundle.js${self.location.search}`);

const bundleApi = self.OURO_PLAYGROUND_BUNDLE;
const runtimeMessages = [];
const consoleError = console.error.bind(console);
console.error = (...parts) => {
  runtimeMessages.push(parts.map(String).join(' '));
  consoleError(...parts);
};

let runProgram = null;
// The interpreter calls this while the program runs, so printed text reaches the page before the run ends.
self.ouroPlaygroundOutput = text => self.postMessage({type: 'output', text});

async function loadRuntime(key, bundle) {
  const files = bundleApi.unpack(await bundleApi.decrypt(bundle, key));
  const manifest = JSON.parse(new TextDecoder().decode(files.get('playground.json')));
  const virtualBase = new URL('playground-runtime/', self.location.href).href;
  const moduleUrls = new Map();
  const moduleUrl = name => {
    if (!moduleUrls.has(name)) {
      const bytes = files.get(name);
      if (!bytes) throw new Error(`the bundle has no ${name}`);
      // Blob URLs cannot resolve relative paths, so each module sees a virtual URL instead; every file is served from memory below.
      const text = new TextDecoder().decode(bytes).replaceAll('import.meta.url', JSON.stringify(virtualBase + name));
      moduleUrls.set(name, URL.createObjectURL(new Blob([text], {type: 'text/javascript'})));
    }
    return moduleUrls.get(name);
  };
  const {dotnet} = await import(moduleUrl(manifest.entry));
  const api = await dotnet.withResourceLoader((type, name) => {
    if (name.endsWith('.js')) return moduleUrl(name);
    const bytes = files.get(name);
    if (!bytes) throw new Error(`the bundle has no ${name}`);
    const contentType = name.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream';
    return Promise.resolve(new Response(bytes, {headers: {'content-type': contentType}}));
  }).create();
  const exported = await api.getAssemblyExports(api.getConfig().mainAssemblyName);
  return exported.Ouroboros.Playground.Wasm.PlaygroundEntry.Run;
}

function crashReason(error) {
  const text = `${runtimeMessages.join('\n')}\n${error && (error.stack || error.message) || error}`;
  if (/StackOverflow|Maximum call stack/i.test(text)) return 'stack';
  if (/OutOfMemory|out of memory|Cannot enlarge memory/i.test(text)) return 'memory';
  return 'crash';
}

self.onmessage = async ({data}) => {
  if (data.type === 'init') {
    try {
      runProgram = await loadRuntime(data.key, data.bundle);
      self.postMessage({type: 'ready'});
    } catch (error) {
      self.postMessage({type: 'failed', message: String(error && error.message || error)});
    }
    return;
  }
  if (data.type === 'run') {
    try {
      const json = runProgram(data.names, data.contents, true);
      self.postMessage({type: 'result', result: JSON.parse(json)});
    } catch (error) {
      self.postMessage({type: 'crashed', reason: crashReason(error), message: String(error && error.message || error)});
    }
  }
};
