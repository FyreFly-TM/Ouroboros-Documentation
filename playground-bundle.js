/* Reads the encrypted Playground bundle: magic, PBKDF2 iteration count, salt, nonce, then AES-256-GCM ciphertext and tag.
   Shared by playground-engine.js and playground-worker.js. Uses only WebCrypto and DecompressionStream. */
(root => {
  'use strict';
  const MAGIC = 'OUROPG01';
  const HEADER_BYTES = 40;
  const TAG_BYTES = 16;
  const MIN_ITERATIONS = 100000;
  const MAX_ITERATIONS = 10000000;

  class BundleLockedError extends Error {
    constructor() {
      super('the token does not unlock this bundle, or the bundle was changed');
      this.name = 'BundleLockedError';
    }
  }

  function isBundle(bytes) {
    const view = new Uint8Array(bytes);
    return view.length >= HEADER_BYTES + TAG_BYTES && String.fromCharCode(...view.subarray(0, MAGIC.length)) === MAGIC;
  }

  function parse(bytes) {
    const view = new Uint8Array(bytes);
    if (!isBundle(view)) throw new Error('not a playground bundle');
    const iterations = new DataView(view.buffer, view.byteOffset, view.byteLength).getUint32(8, true);
    if (iterations < MIN_ITERATIONS || iterations > MAX_ITERATIONS) throw new Error(`unsupported PBKDF2 iteration count ${iterations}`);
    return {iterations, salt: view.slice(12, 28), nonce: view.slice(28, HEADER_BYTES), header: view.slice(0, HEADER_BYTES), body: view.slice(HEADER_BYTES)};
  }

  /* The form of a token that keys the bundle, matching AccessToken.Normalize in the publisher: invisible format characters are
     removed, Unicode is normalized to NFKC, and all whitespace is removed. A valid token is printable ASCII without whitespace
     (the publisher refuses anything else), so none of this changes a valid token. Whitespace inside the text comes from copying a
     token that was wrapped across lines: a browser turns each pasted line break in a one-line field into a space. */
  const WHITESPACE = /[\t\n\v\f\r \u0085\u1680\u2028\u2029]+/g;
  function normalizeToken(text) {
    return String(text ?? '').replace(/\p{Cf}/gu, '').normalize('NFKC').replace(WHITESPACE, '');
  }

  async function deriveKey(token, bytes) {
    const {iterations, salt} = parse(bytes);
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalizeToken(token)), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({name: 'PBKDF2', hash: 'SHA-256', salt, iterations}, material, {name: 'AES-GCM', length: 256}, false, ['decrypt']);
  }

  async function decrypt(bytes, key) {
    const {nonce, header, body} = parse(bytes);
    let compressed;
    try {
      compressed = await crypto.subtle.decrypt({name: 'AES-GCM', iv: nonce, additionalData: header, tagLength: TAG_BYTES * 8}, key, body);
    } catch (error) {
      if (error && error.name === 'OperationError') throw new BundleLockedError();
      throw error;
    }
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  function unpack(archive) {
    const view = new DataView(archive.buffer, archive.byteOffset, archive.byteLength);
    const decoder = new TextDecoder('utf-8', {fatal: true});
    const files = new Map();
    const need = (offset, length) => {
      if (offset + length > archive.byteLength) throw new Error('the bundle archive is truncated');
    };
    need(0, 4);
    const count = view.getUint32(0, true);
    let offset = 4;
    for (let i = 0; i < count; i++) {
      need(offset, 2);
      const nameLength = view.getUint16(offset, true);
      offset += 2;
      need(offset, nameLength);
      const name = decoder.decode(archive.subarray(offset, offset + nameLength));
      offset += nameLength;
      need(offset, 4);
      const dataLength = view.getUint32(offset, true);
      offset += 4;
      need(offset, dataLength);
      files.set(name, archive.slice(offset, offset + dataLength));
      offset += dataLength;
    }
    if (offset !== archive.byteLength) throw new Error('the bundle archive has trailing bytes');
    return files;
  }

  /* The publish version: the first 12 hex digits of the bundle's SHA-256, also written into index.html. */
  async function fingerprint(bytes) {
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    return Array.from(digest.subarray(0, 6), byte => byte.toString(16).padStart(2, '0')).join('');
  }

  async function unlock(bytes, token) {
    const key = await deriveKey(token, bytes);
    const files = unpack(await decrypt(bytes, key));
    return {key, files};
  }

  root.OURO_PLAYGROUND_BUNDLE = {BundleLockedError, isBundle, fingerprint, normalizeToken, deriveKey, decrypt, unpack, unlock};
})(typeof self !== 'undefined' ? self : globalThis);
