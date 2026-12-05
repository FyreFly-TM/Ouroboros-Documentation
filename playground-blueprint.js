/* Playground blueprint (P1): custom SVG graph of Ouroboros nodes/ports/wires/guards/sinks.
   Pure parse + layout helpers for tests; create() mounts the interactive view (drag, Auto-sort, pan/zoom).
   Positions persist per file; Auto-sort never runs unless asked (or first open with no saved positions). */
(root => {
  const STORE_KEY = 'ouro-playground-blueprint';
  const MODES = ['code', 'split', 'blueprint'];
  const FRAME_PAD = 18;
  const NODE_W = 168;
  const NODE_H = 44;
  const PIN = 6;
  const GAP_X = 56;
  const GAP_Y = 28;
  const FRAME_GAP = 48;

  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  /* ------------------------------------------------------------------ storage */

  function loadStore(local) {
    const out = {mode: 'code', splitRatio: 0.48, files: {}};
    if (!local) return out;
    try {
      const data = JSON.parse(local.getItem(STORE_KEY));
      if (!data || typeof data !== 'object') return out;
      if (MODES.includes(data.mode)) out.mode = data.mode;
      if (Number.isFinite(data.splitRatio)) out.splitRatio = Math.min(0.8, Math.max(0.2, data.splitRatio));
      if (data.files && typeof data.files === 'object') {
        for (const [path, file] of Object.entries(data.files)) {
          if (!file || typeof file !== 'object') continue;
          const positions = {};
          if (file.positions && typeof file.positions === 'object') {
            for (const [id, pos] of Object.entries(file.positions)) {
              if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y)) positions[id] = {x: pos.x, y: pos.y};
            }
          }
          const camera = file.camera && Number.isFinite(file.camera.x) && Number.isFinite(file.camera.y) && Number.isFinite(file.camera.zoom)
            ? {x: file.camera.x, y: file.camera.y, zoom: Math.min(2.5, Math.max(0.35, file.camera.zoom))}
            : {x: 0, y: 0, zoom: 1};
          out.files[path] = {positions, camera};
        }
      }
    } catch { /* keep defaults */ }
    return out;
  }

  function saveStore(local, store) {
    if (!local) return;
    try { local.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* lasts until the tab closes */ }
  }

  /* ------------------------------------------------------------------ parse */

  function stripLineComment(line) {
    let inStr = null;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (inStr) {
        if (c === '\\') { i++; continue; }
        if (c === inStr) inStr = null;
        continue;
      }
      if (c === '"' || c === "'") { inStr = c; continue; }
      if (c === '/' && line[i + 1] === '/') return line.slice(0, i);
    }
    return line;
  }

  function parsePorts(header) {
    const ports = [];
    for (const kind of ['In', 'Out']) {
      const re = new RegExp(`\\b${kind}\\[([^\\]]*)\\]`, 'g');
      let m;
      while ((m = re.exec(header))) {
        const inner = m[1].trim();
        if (!inner) continue;
        for (const part of inner.split(',')) {
          const bits = part.trim().split(/\s+/).filter(Boolean);
          if (bits.length === 0) continue;
          const name = bits[bits.length - 1];
          const type = bits.length > 1 ? bits.slice(0, -1).join(' ') : '';
          ports.push({kind: kind.toLowerCase(), name, type, at: m.index});
        }
      }
    }
    return ports;
  }

  function parseBodyLine(raw, offset, parentId) {
    const line = stripLineComment(raw).trim();
    if (!line) return null;
    const idBase = `${parentId}:${offset}`;

    const guard = line.match(/^-\[\s*(.+?)\s*\]-(?:\s*>\s*(\S+))?\s*$/);
    if (guard) {
      return {
        id: `guard@${idBase}`,
        kind: 'guard',
        label: guard[1].length > 42 ? `${guard[1].slice(0, 40)}…` : guard[1],
        detail: guard[1],
        sink: guard[2] || '',
        start: offset
      };
    }

    const wire = line.match(/^(.*?)\s*(->|>-|-<)\s*([A-Za-z_][A-Za-z0-9_]*)\s*$/);
    if (wire) {
      const left = wire[1].trim();
      const target = wire[3];
      const sink = /^(Print|PrintError|Exit|Raise)$/.test(target);
      if (/^[A-Za-z_][A-Za-z0-9_]*\s*:=\s*/.test(left) || left.includes(':=')) {
        const bind = left.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*(.*)$/);
        if (bind) {
          return {
            id: `bind@${idBase}`,
            kind: 'bind',
            label: `${bind[1]} := … → ${target}`,
            name: bind[1],
            target,
            sink,
            start: offset,
            wire: true
          };
        }
      }
      return {
        id: `wire@${idBase}`,
        kind: sink ? 'sink' : 'call',
        label: sink ? `${left || '·'} → ${target}` : `${left || '·'} → ${target}`,
        target,
        left,
        sink,
        start: offset
      };
    }

    const declare = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*(.+)$/);
    if (declare) {
      return {
        id: `bind@${idBase}`,
        kind: 'bind',
        label: `${declare[1]} := ${declare[2].length > 28 ? `${declare[2].slice(0, 26)}…` : declare[2]}`,
        name: declare[1],
        start: offset
      };
    }

    const assign = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/);
    if (assign) {
      return {
        id: `store@${idBase}`,
        kind: 'store',
        label: `${assign[1]} = …`,
        name: assign[1],
        start: offset
      };
    }

    if (/^try\b/i.test(line) || /^catch\b/i.test(line) || /^finally\b/i.test(line)) {
      return {id: `try@${idBase}`, kind: 'try', label: line.slice(0, 40), start: offset};
    }

    if (/^(while|for)\b/.test(line) || /~\[/.test(line) || /\]~>/.test(line)) {
      return {id: `loop@${idBase}`, kind: 'loop', label: line.length > 40 ? `${line.slice(0, 38)}…` : line, start: offset};
    }

    return {id: `stmt@${idBase}`, kind: 'stmt', label: line.length > 40 ? `${line.slice(0, 38)}…` : line, start: offset};
  }

  function parse(source, filePath = 'main.ouro') {
    const text = String(source ?? '');
    const frames = [];
    const edges = [];
    let incomplete = false;
    let i = 0;
    const len = text.length;

    while (i < len) {
      const nodeAt = text.slice(i).search(/(?:^|\n)[ \t]*(?:(?:struct|record)[ \t]+)?node\b/);
      if (nodeAt < 0) break;
      const abs = i + nodeAt + (text[i + nodeAt] === '\n' ? 1 : 0);
      const headerEnd = text.indexOf('\n', abs);
      const headerLineEnd = headerEnd < 0 ? len : headerEnd;
      const header = stripLineComment(text.slice(abs, headerLineEnd)).trim();
      const nameMatch = header.match(/\bnode\s+([A-Za-z_][A-Za-z0-9_]*)/);
      if (!nameMatch) { i = headerLineEnd + 1; incomplete = true; continue; }
      const name = nameMatch[1];
      const frameId = `${filePath}#node@${abs}:${name}`;
      const ports = parsePorts(header).map((p, idx) => ({
        ...p,
        id: `${frameId}:port:${p.kind}:${p.name}:${idx}`
      }));

      let depth = 1;
      let bodyStart = headerLineEnd + 1;
      let pos = bodyStart;
      let endAt = -1;
      while (pos < len) {
        const lineEnd = text.indexOf('\n', pos);
        const stop = lineEnd < 0 ? len : lineEnd;
        const code = stripLineComment(text.slice(pos, stop)).trim();
        if (/^(?:(?:struct|record)\s+)?node\b/.test(code) && !/\bend\s*$/.test(code)) depth++;
        else if (/^end\b/.test(code)) {
          depth--;
          if (depth === 0) { endAt = pos; break; }
        }
        pos = stop + 1;
      }
      if (endAt < 0) {
        incomplete = true;
        endAt = len;
      }

      const children = [];
      let linePos = bodyStart;
      while (linePos < endAt) {
        const lineEnd = text.indexOf('\n', linePos);
        const stop = lineEnd < 0 || lineEnd > endAt ? endAt : lineEnd;
        const child = parseBodyLine(text.slice(linePos, stop), linePos, frameId);
        if (child) children.push(child);
        linePos = stop + 1;
      }

      frames.push({
        id: frameId,
        kind: 'frame',
        name,
        start: abs,
        end: endAt,
        ports,
        children
      });

      for (let c = 0; c < children.length; c++) {
        const child = children[c];
        if (c > 0) {
          edges.push({id: `ctrl:${children[c - 1].id}->${child.id}`, kind: 'control', from: children[c - 1].id, to: child.id});
        }
      }

      for (const port of ports.filter(p => p.kind === 'in')) {
        const first = children[0];
        if (first) edges.push({id: `data:${port.id}->${first.id}`, kind: 'data', from: port.id, to: first.id});
      }
      for (const port of ports.filter(p => p.kind === 'out')) {
        const last = children[children.length - 1];
        if (last) edges.push({id: `data:${last.id}->${port.id}`, kind: 'data', from: last.id, to: port.id});
      }

      i = endAt + 1;
    }

    return {filePath, frames, edges, incomplete};
  }

  /* ------------------------------------------------------------------ layout */

  function measureChild(child) {
    if (child.kind === 'guard') return {w: Math.max(NODE_W, 200), h: 52};
    if (child.kind === 'sink') return {w: Math.max(NODE_W - 20, 140), h: NODE_H};
    if (child.kind === 'try' || child.kind === 'loop') return {w: Math.max(NODE_W, 190), h: 48};
    return {w: NODE_W, h: NODE_H};
  }

  function autoLayout(ir) {
    const positions = {};
    let frameY = 24;
    for (const frame of ir.frames) {
      const inPorts = frame.ports.filter(p => p.kind === 'in');
      const outPorts = frame.ports.filter(p => p.kind === 'out');
      const childSizes = frame.children.map(measureChild);
      const bodyW = frame.children.length ? Math.max(...childSizes.map(s => s.w), NODE_W) : NODE_W;
      const portCol = 22;
      const bodyX = FRAME_PAD + (inPorts.length ? portCol + 36 : 0);
      let y = FRAME_PAD + 36;
      for (let i = 0; i < inPorts.length; i++) {
        positions[inPorts[i].id] = {x: FRAME_PAD, y: FRAME_PAD + 40 + i * 28};
      }
      for (let i = 0; i < frame.children.length; i++) {
        const size = childSizes[i];
        positions[frame.children[i].id] = {x: bodyX, y};
        y += size.h + GAP_Y;
      }
      const bodyBottom = Math.max(y, FRAME_PAD + 80);
      for (let i = 0; i < outPorts.length; i++) {
        positions[outPorts[i].id] = {x: bodyX + bodyW + GAP_X * 0.4, y: FRAME_PAD + 40 + i * 28};
      }
      const width = bodyX + bodyW + (outPorts.length ? GAP_X + 24 : FRAME_PAD) + FRAME_PAD;
      const height = Math.max(bodyBottom, FRAME_PAD + 40 + Math.max(inPorts.length, outPorts.length, 1) * 28) + FRAME_PAD;
      positions[frame.id] = {x: 32, y: frameY, w: width, h: height};
      frameY += height + FRAME_GAP;
    }
    return positions;
  }

  function mergePositions(ir, saved) {
    const next = autoLayout(ir);
    if (!saved) return {positions: next, didAuto: true};
    let usedSaved = false;
    for (const id of Object.keys(next)) {
      if (saved[id]) {
        next[id] = {...next[id], x: saved[id].x, y: saved[id].y};
        usedSaved = true;
      }
    }
    return {positions: next, didAuto: !usedSaved};
  }

  /* ------------------------------------------------------------------ SVG view */

  function pinPoint(positions, id, side) {
    const p = positions[id];
    if (!p) return null;
    const w = p.w || NODE_W;
    const h = p.h || NODE_H;
    if (side === 'in') return {x: p.x, y: p.y + h / 2};
    if (side === 'out') return {x: p.x + w, y: p.y + h / 2};
    return {x: p.x + w / 2, y: p.y + h / 2};
  }

  function route(a, b) {
    const dx = Math.max(40, (b.x - a.x) / 2);
    return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
  }

  function nodeClass(kind) {
    if (kind === 'sink') return 'bp-node is-sink';
    if (kind === 'guard') return 'bp-node is-guard';
    if (kind === 'call') return 'bp-node is-call';
    if (kind === 'try') return 'bp-node is-try';
    if (kind === 'loop') return 'bp-node is-loop';
    if (kind === 'store') return 'bp-node is-store';
    return 'bp-node';
  }

  function renderSvg(ir, positions, camera) {
    const parts = [];
    parts.push(`<g class="bp-world" transform="translate(${camera.x} ${camera.y}) scale(${camera.zoom})">`);

    for (const frame of ir.frames) {
      const fp = positions[frame.id] || {x: 0, y: 0, w: 240, h: 120};
      parts.push(`<g class="bp-frame" data-id="${esc(frame.id)}">`);
      parts.push(`<rect class="bp-frame-box" x="${fp.x}" y="${fp.y}" width="${fp.w}" height="${fp.h}" rx="8"/>`);
      parts.push(`<rect class="bp-frame-title" x="${fp.x}" y="${fp.y}" width="${fp.w}" height="28" rx="8"/>`);
      parts.push(`<text class="bp-frame-label" x="${fp.x + 12}" y="${fp.y + 18}">node ${esc(frame.name)}</text>`);

      const local = id => {
        const p = positions[id];
        if (!p) return null;
        return {x: fp.x + (p.x ?? 0), y: fp.y + (p.y ?? 0), w: p.w, h: p.h};
      };

      const absPos = {};
      absPos[frame.id] = fp;
      for (const port of frame.ports) {
        const p = local(port.id);
        if (!p) continue;
        absPos[port.id] = p;
        const isIn = port.kind === 'in';
        parts.push(`<g class="bp-port is-${port.kind}" data-id="${esc(port.id)}">`);
        parts.push(`<rect class="bp-port-box" x="${p.x}" y="${p.y}" width="72" height="24" rx="5"/>`);
        parts.push(`<circle class="bp-pin" cx="${isIn ? p.x : p.x + 72}" cy="${p.y + 12}" r="${PIN}"/>`);
        parts.push(`<text class="bp-port-label" x="${p.x + 10}" y="${p.y + 16}">${esc(port.name)}</text>`);
        parts.push('</g>');
      }

      for (const child of frame.children) {
        const p = local(child.id);
        if (!p) continue;
        const size = measureChild(child);
        absPos[child.id] = {x: p.x, y: p.y, w: size.w, h: size.h};
        parts.push(`<g class="${nodeClass(child.kind)}" data-id="${esc(child.id)}">`);
        parts.push(`<rect class="bp-node-box" x="${p.x}" y="${p.y}" width="${size.w}" height="${size.h}" rx="6"/>`);
        parts.push(`<circle class="bp-pin is-in" cx="${p.x}" cy="${p.y + size.h / 2}" r="${PIN}"/>`);
        parts.push(`<circle class="bp-pin is-out" cx="${p.x + size.w}" cy="${p.y + size.h / 2}" r="${PIN}"/>`);
        parts.push(`<text class="bp-node-label" x="${p.x + 12}" y="${p.y + size.h / 2 + 4}">${esc(child.label)}</text>`);
        parts.push('</g>');
      }

      for (const edge of ir.edges) {
        const fromFrame = edge.from.startsWith(frame.id);
        const toFrame = edge.to.startsWith(frame.id) || frame.ports.some(p => p.id === edge.to) || frame.children.some(c => c.id === edge.to);
        if (!fromFrame && !frame.ports.some(p => p.id === edge.from) && !frame.children.some(c => c.id === edge.from)) continue;
        const aId = edge.from;
        const bId = edge.to;
        if (!absPos[aId] || !absPos[bId]) continue;
        const a = pinPoint(absPos, aId, 'out');
        const b = pinPoint(absPos, bId, 'in');
        if (!a || !b) continue;
        const cls = edge.kind === 'control' ? 'bp-edge is-control' : 'bp-edge is-data';
        parts.push(`<path class="${cls}" d="${route(a, b)}" fill="none"/>`);
      }

      parts.push('</g>');
    }

    if (ir.frames.length === 0) {
      parts.push('<text class="bp-empty" x="24" y="40">No nodes to show. Write a node … end block in the code.</text>');
    } else if (ir.incomplete) {
      parts.push('<text class="bp-warn" x="24" y="16">Blueprint incomplete — unmatched end or partial parse.</text>');
    }

    parts.push('</g>');
    return parts.join('');
  }

  function create(host, options = {}) {
    const local = options.local || null;
    const store = loadStore(local);
    host.innerHTML = `
<div class="bp-shell">
  <div class="bp-toolbar" role="toolbar" aria-label="Blueprint">
    <button type="button" class="ide-btn ide-mini" data-bp="autosort" title="Recompute layout for this file">Auto-sort</button>
    <span class="bp-hint" data-bp="hint"></span>
  </div>
  <div class="bp-viewport" data-bp="view" tabindex="0" aria-label="Blueprint graph">
    <svg class="bp-svg" data-bp="svg" xmlns="http://www.w3.org/2000/svg"></svg>
  </div>
</div>`;
    const view = host.querySelector('[data-bp="view"]');
    const svg = host.querySelector('[data-bp="svg"]');
    const hint = host.querySelector('[data-bp="hint"]');
    let path = '';
    let source = '';
    let ir = parse('', '');
    let positions = {};
    let camera = {x: 0, y: 0, zoom: 1};
    let drag = null;
    let pan = null;
    let spaceDown = false;

    function fileState() {
      if (!store.files[path]) store.files[path] = {positions: {}, camera: {x: 0, y: 0, zoom: 1}};
      return store.files[path];
    }

    function persist() {
      if (!path) return;
      const st = fileState();
      st.positions = {};
      for (const [id, pos] of Object.entries(positions)) st.positions[id] = {x: pos.x, y: pos.y};
      st.camera = {...camera};
      saveStore(local, store);
    }

    function paint() {
      svg.innerHTML = renderSvg(ir, positions, camera);
      hint.textContent = ir.incomplete ? 'Partial graph' : `${ir.frames.length} node${ir.frames.length === 1 ? '' : 's'}`;
    }

    function refreshFromSource(nextSource, nextPath, forceAuto = false) {
      path = nextPath || path;
      source = nextSource ?? source;
      ir = parse(source, path || 'main.ouro');
      const saved = forceAuto ? null : (store.files[path]?.positions || null);
      const merged = mergePositions(ir, saved);
      positions = merged.positions;
      if (store.files[path]?.camera) camera = {...store.files[path].camera};
      if (merged.didAuto) persist();
      paint();
    }

    function autosort() {
      positions = autoLayout(ir);
      persist();
      paint();
    }

    function clientToWorld(clientX, clientY) {
      const rect = view.getBoundingClientRect();
      return {
        x: (clientX - rect.left - camera.x) / camera.zoom,
        y: (clientY - rect.top - camera.y) / camera.zoom
      };
    }

    function hitNode(world) {
      for (const frame of ir.frames) {
        const fp = positions[frame.id];
        if (!fp) continue;
        for (const child of frame.children) {
          const lp = positions[child.id];
          if (!lp) continue;
          const size = measureChild(child);
          const x = fp.x + lp.x;
          const y = fp.y + lp.y;
          if (world.x >= x && world.x <= x + size.w && world.y >= y && world.y <= y + size.h) {
            return {id: child.id, frameId: frame.id, ox: world.x - x, oy: world.y - y, local: true};
          }
        }
        for (const port of frame.ports) {
          const lp = positions[port.id];
          if (!lp) continue;
          const x = fp.x + lp.x;
          const y = fp.y + lp.y;
          if (world.x >= x && world.x <= x + 72 && world.y >= y && world.y <= y + 24) {
            return {id: port.id, frameId: frame.id, ox: world.x - x, oy: world.y - y, local: true};
          }
        }
        if (world.x >= fp.x && world.x <= fp.x + fp.w && world.y >= fp.y && world.y <= fp.y + 28) {
          return {id: frame.id, frameId: frame.id, ox: world.x - fp.x, oy: world.y - fp.y, local: false};
        }
      }
      return null;
    }

    view.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      view.focus({preventScroll: true});
      const world = clientToWorld(event.clientX, event.clientY);
      const hit = hitNode(world);
      if (hit && !spaceDown) {
        drag = {...hit, pointer: event.pointerId};
        view.setPointerCapture(event.pointerId);
        event.preventDefault();
        return;
      }
      pan = {pointer: event.pointerId, x: event.clientX, y: event.clientY, camX: camera.x, camY: camera.y};
      view.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    view.addEventListener('pointermove', event => {
      if (drag && drag.pointer === event.pointerId) {
        const world = clientToWorld(event.clientX, event.clientY);
        if (drag.local) {
          const fp = positions[drag.frameId];
          if (!fp) return;
          const lp = positions[drag.id];
          if (!lp) return;
          lp.x = world.x - fp.x - drag.ox;
          lp.y = world.y - fp.y - drag.oy;
        } else {
          const fp = positions[drag.id];
          if (!fp) return;
          fp.x = world.x - drag.ox;
          fp.y = world.y - drag.oy;
        }
        paint();
        return;
      }
      if (pan && pan.pointer === event.pointerId) {
        camera.x = pan.camX + (event.clientX - pan.x);
        camera.y = pan.camY + (event.clientY - pan.y);
        paint();
      }
    });

    const endPointer = event => {
      if (drag && drag.pointer === event.pointerId) {
        drag = null;
        persist();
      }
      if (pan && pan.pointer === event.pointerId) {
        pan = null;
        persist();
      }
    };
    view.addEventListener('pointerup', endPointer);
    view.addEventListener('pointercancel', endPointer);

    view.addEventListener('wheel', event => {
      event.preventDefault();
      const rect = view.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;
      const before = 1 / camera.zoom;
      const next = Math.min(2.5, Math.max(0.35, camera.zoom * (event.deltaY < 0 ? 1.08 : 0.92)));
      const wx = (mx - camera.x) * before;
      const wy = (my - camera.y) * before;
      camera.zoom = next;
      camera.x = mx - wx * next;
      camera.y = my - wy * next;
      persist();
      paint();
    }, {passive: false});

    view.addEventListener('keydown', event => {
      if (event.code === 'Space') { spaceDown = true; event.preventDefault(); }
    });
    view.addEventListener('keyup', event => {
      if (event.code === 'Space') spaceDown = false;
    });

    host.querySelector('[data-bp="autosort"]').addEventListener('click', () => autosort());

    paint();

    return {
      setSource(nextSource, nextPath) { refreshFromSource(nextSource, nextPath, false); },
      autosort,
      getModeStore: () => store,
      setMode(mode) {
        if (MODES.includes(mode)) {
          store.mode = mode;
          saveStore(local, store);
        }
      },
      getMode: () => store.mode,
      getSplitRatio: () => store.splitRatio,
      setSplitRatio(ratio) {
        store.splitRatio = Math.min(0.8, Math.max(0.2, ratio));
        saveStore(local, store);
      },
      resize() { /* SVG is CSS-sized */ },
      destroy() { host.innerHTML = ''; }
    };
  }

  root.OURO_PLAYGROUND_BLUEPRINT = {
    STORE_KEY,
    MODES,
    loadStore,
    saveStore,
    parse,
    autoLayout,
    mergePositions,
    create
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
