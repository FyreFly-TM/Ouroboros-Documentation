/* Playground blueprint (P3): Unreal/Unity-style authorable pin graph.
   Palette + field bodies + pin connect (exec vs data) + emitSource from IR.
   Parse still projects code→graph. Auto-sort never runs unless asked. */
(root => {
  const STORE_KEY = 'ouro-playground-blueprint';
  const MODES = ['code', 'split', 'blueprint'];
  const SNAP = 16;
  const TITLE_H = 28;
  const FIELD_H = 32;
  const ROW_H = 22;
  /* Compact solid fill at 1× — ~25% under the prior oversized chrome (was 8). */
  const PIN_R = 6;
  const NODE_MIN_W = 156;
  const FRAME_PAD = 20;
  const FRAME_GAP = 48;
  const COL_GAP = 36;
  const PORT_GAP = 14;
  const EXEC_GAP = 32;
  const DATA_COL_GAP = 16;
  const FEEDER_GAP = 10;
  const REGION_BODY_PAD = 18;
  const WELL_INSET = 6;
  /*
   * Conservative glyph budgets (overestimate so measure grows / fitText
   * ellipsizes before real Inter/Cascadia paints past the fill).
   * title/ui also add letter-spacing like playground.css.
   */
  const CHAR_W_MONO = 7.2;
  const CHAR_W_TITLE = 8.0;
  const CHAR_W_UI = 7.6;
  const CHAR_W = CHAR_W_MONO;
  const TRACK_TITLE = 0.45;
  const TRACK_UI = 0.45;
  const NODE_PAD_X = 12;
  /* Soft max — prefer grow; ellipsis only past this (UE-like truncation). */
  const NODE_MAX_W = 720;
  /* Room under last data row so the circle never kisses the bottom border. */
  const CONTENT_BOTTOM = PIN_R + 18;
  /* Exec tris ~25% under prior 20/12/10/18 — still closed cream fills, not stroke-only. */
  const EXEC_TRI = 15;
  const EXEC_HALF = 9;
  const BRANCH_PIP_HALF = 8;
  /* Title clears the outboard exec tip sitting on the border. */
  const TITLE_INSET = NODE_PAD_X + EXEC_TRI;
  /* Labels/chips: past the inward pin radius, fully inside the fill. */
  const PIN_TEXT_GAP = 12;
  const LABEL_GAP = PIN_R + PIN_TEXT_GAP;
  /* Cond chip must clear True/False arm column by this many px. */
  const ARM_GUTTER = 20;
  /* Branch pip body ends this far left of the right border tip. */
  const BRANCH_PIP_BASE = 14;
  /* Pin pick radius tracks the larger of data circle / exec half. */
  const PIN_HIT = Math.max(PIN_R + 2, EXEC_HALF);
  const FRAME_LABEL_INSET = 20;
  /** Left-side text/chip X: inside fill, clear of straddling pin. */
  function fillTextLeft(box, pinX) {
    const fromFill = box.x + PIN_R + PIN_TEXT_GAP;
    const fromPin = pinX + PIN_R + PIN_TEXT_GAP;
    return Math.max(fromFill, fromPin);
  }
  /** Right-side text end X (text-anchor=end): inside fill, clear of straddling pin. */
  function fillTextRight(box, pinX) {
    const fromFill = box.x + box.w - PIN_R - PIN_TEXT_GAP;
    const fromPin = pinX - PIN_R - PIN_TEXT_GAP;
    return Math.min(fromFill, fromPin);
  }
  /** True/False arm text-anchor=end X and left edge of the wider arm glyph. */
  function branchArmMetrics(box) {
    const tipX = box.x + box.w;
    const base = tipX - BRANCH_PIP_BASE;
    const armX = Math.min(base - LABEL_GAP, fillTextRight(box, tipX));
    const armW = Math.max(textWidth('True', 'ui'), textWidth('False', 'ui'));
    return {tipX, base, armX, armW, armLeft: armX - armW};
  }
  /** Max Cond chip width that leaves ARM_GUTTER before the False label. */
  function condChipMaxWidth(box, chipLeft) {
    const {armLeft} = branchArmMetrics(box);
    return Math.max(28, armLeft - ARM_GUTTER - chipLeft);
  }
  /** Right column reserved for True/False (+ pip) inside a Branch. */
  function branchArmColumnW() {
    const armW = Math.max(textWidth('True', 'ui'), textWidth('False', 'ui'));
    return BRANCH_PIP_BASE + LABEL_GAP + armW;
  }
  const TYPE_CHOICES = ['Int64', 'Int32', 'Float64', 'Float32', 'bool', 'string', 'char', 'value'];

  function charBudget(kind = 'mono') {
    if (kind === 'title') return CHAR_W_TITLE;
    if (kind === 'ui') return CHAR_W_UI;
    return CHAR_W_MONO;
  }

  function textWidth(text, kind = 'mono') {
    const s = String(text ?? '');
    const cw = typeof kind === 'number' ? kind : charBudget(kind);
    const track = kind === 'title' ? TRACK_TITLE : (kind === 'ui' ? TRACK_UI : 0);
    return Math.ceil(s.length * cw + Math.max(0, s.length - 1) * track);
  }

  function fitText(text, maxPx, kind = 'mono') {
    const s = String(text ?? '');
    if (textWidth(s, kind) <= maxPx) return s;
    const cw = typeof kind === 'number' ? kind : charBudget(kind);
    const maxChars = Math.max(1, Math.floor(Math.max(8, maxPx) / cw));
    if (s.length <= maxChars) return s;
    return `${s.slice(0, Math.max(1, maxChars - 1))}…`;
  }

  const PALETTE = [
    {kind: 'bind', label: 'Bind', tags: ['variable', 'let', ':=']},
    {kind: 'print', label: 'Print', tags: ['sink', 'exit', 'raise', 'output']},
    {kind: 'call', label: 'Call', tags: ['node', 'invoke', '->']},
    {kind: 'guard', label: 'Branch', tags: ['if', 'else', 'true', 'guard', '-[']},
    {kind: 'loop', label: 'Loop', tags: ['while', 'for', 'foreach', '~[']},
    {kind: 'try', label: 'Try', tags: ['catch', 'finally', 'raise', 'error']},
    {kind: 'set', label: 'Set', tags: ['assign', 'write', '=']},
    {kind: 'op', label: 'Op', tags: ['math', '+', '-', '*', '/', '%']},
    {kind: 'compare', label: 'Compare', tags: ['bool', '==', '!=', '<', '>', '<=', '>=']},
    {kind: 'literal', label: 'Literal', tags: ['const', 'number', 'string', 'value'], advanced: true},
    {kind: 'get', label: 'Get', tags: ['variable', 'read', 'ref'], advanced: true}
  ];

  function filterPalette(query, opts = {}) {
    const q = String(query || '').trim().toLowerCase();
    const advanced = !!opts.advanced;
    const pool = PALETTE.filter(p => advanced || !p.advanced || q);
    if (!q) return pool.slice();
    return pool.filter(p => {
      const hay = [p.kind, p.label, ...(p.tags || [])].join(' ').toLowerCase();
      return hay.includes(q) || q.split(/\s+/).every(tok => hay.includes(tok));
    });
  }

  function isRegionEntryExec(pin) {
    return !!(pin && pin.role === 'execOut' && /^(Loop|Try|Catch)$/.test(pin.name || ''));
  }

  /** Simple compare/leaf folds into a Branch cond pin default — no floating Compare feeder. */
  function foldCondDefault(expr) {
    const s = stripOuterParens(expr);
    if (!s) return null;
    if (isInlineLeaf(s)) return s;
    const cmp = splitBinary(s, ['<=', '>=', '==', '!=', '<', '>']);
    if (!cmp) return null;
    if (isInlineLeaf(cmp.left) && isInlineLeaf(cmp.right)) {
      return `${cmp.left} ${cmp.op} ${cmp.right}`;
    }
    return null;
  }

  let uidSeq = 1;
  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const snap = (v, on) => (on ? Math.round(v / SNAP) * SNAP : v);
  const isSinkName = name => /^(Print|PrintError|Exit|Raise)$/.test(name || '');
  const isExecRole = role => role === 'execIn' || role === 'execOut';
  const isDataRole = role => role === 'dataIn' || role === 'dataOut' || role === 'cond';
  const newUid = () => `u${uidSeq++}`;

  /* ------------------------------------------------------------------ storage */

  function loadStore(local) {
    const out = {mode: 'code', splitRatio: 0.48, snap: true, files: {}};
    if (!local) return out;
    try {
      const data = JSON.parse(local.getItem(STORE_KEY));
      if (!data || typeof data !== 'object') return out;
      if (MODES.includes(data.mode)) out.mode = data.mode;
      if (Number.isFinite(data.splitRatio)) out.splitRatio = Math.min(0.8, Math.max(0.2, data.splitRatio));
      if (typeof data.snap === 'boolean') out.snap = data.snap;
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
          const collapsed = {};
          if (file.collapsed && typeof file.collapsed === 'object') {
            for (const [id, v] of Object.entries(file.collapsed)) {
              if (v) collapsed[id] = true;
            }
          }
          out.files[path] = {positions, camera, collapsed};
        }
      }
    } catch { /* defaults */ }
    return out;
  }

  function saveStore(local, store) {
    if (!local) return;
    try { local.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* tab lifetime */ }
  }

  /* ------------------------------------------------------------------ pins / factories */

  function titleOf(kind) {
    return ({
      bind: 'Bind', set: 'Set', get: 'Get', literal: 'Literal', print: 'Print', call: 'Call',
      guard: 'Branch', try: 'Try', loop: 'Loop', stmt: 'Stmt', port: 'Port',
      op: 'Op', compare: 'Compare'
    })[kind] || 'Node';
  }

  function hasExec(kind) {
    return kind === 'bind' || kind === 'set' || kind === 'print' || kind === 'call'
      || kind === 'guard' || kind === 'try' || kind === 'loop' || kind === 'stmt';
  }

  function makePins(kind, id, extra = {}) {
    const pins = [];
    if (kind === 'guard') {
      /* UE-style: True on top, Else below — both labeled exec outs on the right. */
      pins.push({id: `${id}:execIn`, role: 'execIn', name: 'exec', type: 'exec'});
      pins.push({id: `${id}:true`, role: 'execOut', name: 'true', type: 'exec'});
      pins.push({id: `${id}:else`, role: 'execOut', name: 'else', type: 'exec'});
      pins.push({id: `${id}:cond`, role: 'cond', name: 'cond', type: 'bool'});
      return pins;
    }
    if (hasExec(kind)) {
      pins.push({id: `${id}:execIn`, role: 'execIn', name: 'exec', type: 'exec'});
      pins.push({id: `${id}:execOut`, role: 'execOut', name: 'then', type: 'exec'});
    }
    if (kind === 'literal' || kind === 'get') {
      pins.push({id: `${id}:dataOut`, role: 'dataOut', name: extra.name || 'value', type: extra.type || 'value'});
    } else if (kind === 'bind') {
      pins.push({id: `${id}:dataIn`, role: 'dataIn', name: 'value', type: extra.type || 'value'});
      pins.push({id: `${id}:dataOut`, role: 'dataOut', name: extra.name || 'name', type: extra.type || 'value'});
    } else if (kind === 'set') {
      pins.push({id: `${id}:dataIn`, role: 'dataIn', name: 'value', type: 'value'});
    } else if (kind === 'print') {
      pins.push({id: `${id}:dataIn`, role: 'dataIn', name: 'value', type: 'value'});
    } else if (kind === 'call') {
      const inputs = (extra.inputs && extra.inputs.length)
        ? extra.inputs
        : [{name: 'in', type: 'value'}];
      const outputs = (extra.outputs && extra.outputs.length)
        ? extra.outputs
        : [{name: 'out', type: 'value'}];
      inputs.forEach(p => pins.push({
        id: `${id}:in:${p.name}`, role: 'dataIn', name: p.name, type: p.type || 'value'
      }));
      outputs.forEach(p => pins.push({
        id: `${id}:out:${p.name}`, role: 'dataOut', name: p.name, type: p.type || 'value'
      }));
    } else if (kind === 'op' || kind === 'compare') {
      pins.push({id: `${id}:a`, role: 'dataIn', name: 'A', type: 'value'});
      pins.push({id: `${id}:b`, role: 'dataIn', name: 'B', type: 'value'});
      pins.push({
        id: `${id}:dataOut`, role: 'dataOut', name: 'result',
        type: kind === 'compare' ? 'bool' : (extra.type || 'value')
      });
    } else if (kind === 'loop') {
      const lk = extra.loopKind || 'while';
      if (lk === 'for') {
        /* Structured Init/Cond/Step — short values, not pasted `i := 0` crumbs. */
        pins.push({id: `${id}:init`, role: 'dataIn', name: 'Init', type: 'value'});
        pins.push({id: `${id}:cond`, role: 'dataIn', name: 'Cond', type: 'bool'});
        pins.push({id: `${id}:step`, role: 'dataIn', name: 'Step', type: 'value'});
      } else if (lk === 'foreach') {
        pins.push({id: `${id}:collection`, role: 'dataIn', name: 'Collection', type: 'value'});
      } else {
        pins.push({id: `${id}:cond`, role: 'dataIn', name: 'Cond', type: 'bool'});
      }
      pins.push({id: `${id}:body`, role: 'execOut', name: 'Loop', type: 'exec'});
    } else if (kind === 'try') {
      pins.push({id: `${id}:tryBody`, role: 'execOut', name: 'Try', type: 'exec'});
      pins.push({id: `${id}:catchBody`, role: 'execOut', name: 'Catch', type: 'exec'});
      pins.push({id: `${id}:err`, role: 'dataOut', name: 'Error', type: 'string'});
    } else if (kind === 'port') {
      const isIn = extra.portKind === 'in';
      /* In ports own the function entry execOut; Out ports sit on the spine after Bind. */
      if (isIn) {
        pins.push({id: `${id}:execOut`, role: 'execOut', name: 'exec', type: 'exec'});
      } else {
        pins.push({id: `${id}:execIn`, role: 'execIn', name: 'exec', type: 'exec'});
      }
      pins.push({
        id: `${id}:pin`,
        role: isIn ? 'dataOut' : 'dataIn',
        name: extra.name || 'port',
        type: extra.type || 'value'
      });
    }
    return pins;
  }

  function primaryExecOutId(node) {
    if (!node) return null;
    if (node.kind === 'guard') return `${node.id}:else`;
    return `${node.id}:execOut`;
  }

  function callInPins(node) {
    return (node.pins || []).filter(p => p.role === 'dataIn');
  }

  function callOutPins(node) {
    return (node.pins || []).filter(p => p.role === 'dataOut');
  }

  function buildDecls(frames) {
    const decls = {};
    for (const f of frames) {
      decls[f.name] = {
        ins: f.ports.filter(p => p.portKind === 'in').map(p => ({name: p.name, type: p.type || 'value'})),
        outs: f.ports.filter(p => p.portKind === 'out').map(p => ({name: p.name, type: p.type || 'value'}))
      };
    }
    return decls;
  }

  function applyCallArity(node, decls) {
    if (node.kind !== 'call' || !node.target) return node;
    const d = decls[node.target];
    const inputs = d && d.ins.length ? d.ins.slice() : [{name: 'in', type: 'value'}];
    const outputs = d && d.outs.length ? d.outs.slice() : [{name: 'out', type: 'value'}];
    node.inputs = inputs;
    node.outputs = outputs;
    node.pins = makePins('call', node.id, {inputs, outputs});
    node.label = fieldSummary(node);
    return node;
  }

  /* Names / ops / literals only — never raw source lines in the chrome. */
  function fieldSummary(node) {
    if (node.kind === 'literal') return String(node.value ?? '');
    if (node.kind === 'bind' || node.kind === 'get' || node.kind === 'set') {
      const t = node.type && node.type !== 'value' ? ` : ${node.type}` : '';
      return `${node.name || '?'}${t}`;
    }
    if (node.kind === 'call') return node.target || 'Target';
    if (node.kind === 'print') return node.bareSink ? '' : (node.target || 'Print');
    if (node.kind === 'op' || node.kind === 'compare') return node.op || (node.kind === 'compare' ? '==' : '+');
    if (node.kind === 'guard') return '';
    if (node.kind === 'loop') {
      if (node.loopKind === 'foreach') {
        const item = node.itemName || 'x';
        return node.indexName ? `${node.indexName}, ${item}` : item;
      }
      /* For: chips on pin rows — no one-line mini-source summary. */
      return '';
    }
    if (node.kind === 'try') return node.resultBind ? `→ ${node.resultBind}` : '';
    if (node.kind === 'port') return node.name || '';
    return '';
  }

  function createNode(kind, opts = {}) {
    const uid = opts.uid || newUid();
    const id = opts.id || `${opts.filePath || 'main.ouro'}#${kind}@${uid}`;
    const base = {
      id, kind, title: titleOf(kind), uid, start: opts.start ?? -1, end: opts.end ?? -1,
      name: opts.name || '', type: opts.type || 'value', value: opts.value || '',
      target: opts.target || '', expr: opts.expr || '', condExpr: opts.condExpr || '',
      op: opts.op || '', label: opts.label || '', palette: !!opts.palette
    };
    if (kind === 'literal') {
      base.value = opts.value != null ? String(opts.value) : '0';
      base.type = opts.type || guessLiteralType(base.value);
      base.name = 'value';
    } else if (kind === 'get') {
      base.name = opts.name || 'x';
      base.type = opts.type || 'value';
    } else if (kind === 'set') {
      base.name = opts.name || 'x';
    } else if (kind === 'bind') {
      base.name = opts.name || 'v';
      base.type = opts.type || 'value';
      base.expr = opts.expr || '';
    } else if (kind === 'print') {
      base.target = opts.target || 'Print';
      base.title = isSinkName(base.target) && base.target !== 'Print' ? base.target : 'Print';
    } else if (kind === 'call') {
      base.target = opts.target || 'Self';
    } else if (kind === 'guard') {
      base.condExpr = opts.condExpr || '';
    } else if (kind === 'op') {
      base.op = opts.op || '-';
    } else if (kind === 'compare') {
      base.op = opts.op || '<=';
    } else if (kind === 'loop') {
      base.loopKind = opts.loopKind || 'while';
      base.isRegion = true;
      base.collapsed = !!opts.collapsed;
      base.body = opts.body || [];
      base.itemName = opts.itemName || '';
      base.indexName = opts.indexName || '';
      base.title = base.loopKind === 'foreach' ? 'ForEach' : (base.loopKind === 'for' ? 'For' : 'While');
      base.label = '';
    } else if (kind === 'try') {
      base.isRegion = true;
      base.collapsed = !!opts.collapsed;
      base.body = opts.body || [];
      base.catchBody = opts.catchBody || [];
      base.finallyBody = opts.finallyBody || [];
      base.label = '';
    }
    base.pins = makePins(kind, id, {
      name: base.name, type: base.type, target: base.target, loopKind: base.loopKind
    });
    base.label = fieldSummary(base);
    return base;
  }

  function parseForFields(header) {
    const parts = String(header || '').split(']~[').map(p => p.trim());
    const init = parts[0] || '';
    const cond = parts[1] || '';
    const step = parts[2] || '';
    const initM = init.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*(.+)$/);
    const condM = cond.match(/^(.+?)\s*(<=|>=|==|!=|<|>)\s*(.+)$/);
    const stepM = step.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(\+\+|--)$/)
      || step.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*([+\-*/])=\s*(.+)$/);
    return {
      initName: initM ? initM[1] : 'i',
      initValue: initM ? initM[2].trim() : (init || '0'),
      condLeft: condM ? condM[1].trim() : 'i',
      condOp: condM ? condM[2] : '<',
      condRight: condM ? condM[3].trim() : '0',
      stepName: stepM ? stepM[1] : 'i',
      stepOp: stepM ? stepM[2] : '++',
      stepValue: stepM && stepM[3] ? stepM[3].trim() : ''
    };
  }

  function forInitText(f) { return `${f.initName} := ${f.initValue}`; }
  function forCondText(f) { return `${f.condLeft} ${f.condOp} ${f.condRight}`; }
  function forStepText(f) {
    if (f.stepOp === '++' || f.stepOp === '--') return `${f.stepName}${f.stepOp}`;
    return `${f.stepName} ${f.stepOp}= ${f.stepValue || '1'}`;
  }

  function applyForPinDefaults(node) {
    const f = node.forFields;
    if (!f) return;
    /* Pins hold short values only — names/ops live on forFields. */
    setPinDefault(node, 'init', f.initValue);
    setPinDefault(node, 'cond', f.condRight);
    setPinDefault(node, 'step', (f.stepOp === '++' || f.stepOp === '--') ? f.stepOp : (f.stepValue || '1'));
  }

  function createLoopNode(header, parentId, start, end, filePath, edges, nodes) {
    const isFor = header.includes(']~[');
    const isForEach = !isFor && /:/.test(header) && !/:=/.test(header);
    const loopKind = isForEach ? 'foreach' : (isFor ? 'for' : 'while');
    const node = createNode('loop', {
      id: `loop@${parentId}:${start}`, filePath, start, end, loopKind
    });
    node.isRegion = true;
    node.body = [];
    if (loopKind === 'for') {
      node.forFields = parseForFields(header);
      applyForPinDefaults(node);
      node.title = 'For';
      node.label = fieldSummary(node);
    } else if (loopKind === 'foreach') {
      const m = header.match(/^(?:([A-Za-z_][A-Za-z0-9_]*)\s*,\s*)?([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.+)$/);
      if (m) {
        node.indexName = m[1] || '';
        node.itemName = m[2] || 'x';
        wireExprTo(edges, nodes, m[3].trim(), `${parentId}:${start}:collection`, filePath, start, end, node, 'collection');
      } else {
        setPinDefault(node, 'collection', header);
        node.itemName = 'x';
      }
      node.title = 'ForEach';
      node.label = fieldSummary(node);
    } else if (header) {
      wireExprTo(edges, nodes, header, `${parentId}:${start}:cond`, filePath, start, end, node, 'cond');
    }
    return node;
  }

  function guessLiteralType(raw) {
    const s = String(raw).trim();
    if (/^".*"$/.test(s) || /^'.*'$/.test(s)) return 'string';
    if (/^(true|false)$/.test(s)) return 'bool';
    if (/^[+-]?\d+\.\d+([eE][+-]?\d+)?$/.test(s)) return 'Float64';
    if (/^[+-]?\d+$/.test(s)) return 'Int64';
    return 'value';
  }

  function isSimpleLiteral(text) {
    const s = String(text).trim();
    return /^".*"$/.test(s) || /^'.*'$/.test(s) || /^(true|false)$/.test(s)
      || /^[+-]?\d+(\.\d+([eE][+-]?\d+)?)?$/.test(s);
  }

  function isIdent(text) {
    return /^[A-Za-z_][A-Za-z0-9_]*$/.test(String(text || '').trim());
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
          if (!bits.length) continue;
          const name = bits[bits.length - 1];
          const type = bits.length > 1 ? bits.slice(0, -1).join(' ') : 'value';
          ports.push({kind: kind.toLowerCase(), name, type, at: m.index});
        }
      }
    }
    return ports;
  }

  function addDataEdge(edges, fromNode, fromPinSuffix, toNode, toPinSuffix) {
    const from = `${fromNode.id}:${fromPinSuffix}`;
    const to = `${toNode.id}:${toPinSuffix}`;
    edges.push({
      id: `data:${from}->${to}`, kind: 'data', from, to,
      fromNode: fromNode.id, toNode: toNode.id
    });
  }

  function outPinSuffix(node) {
    if (node.kind === 'port') return 'pin';
    if (node.kind === 'call') {
      const out = callOutPins(node)[0];
      if (out) return out.id.slice(node.id.length + 1);
    }
    return 'dataOut';
  }

  function firstInSuffix(node) {
    if (node.kind === 'call') {
      const inn = callInPins(node)[0];
      if (inn) return inn.id.slice(node.id.length + 1);
    }
    return 'dataIn';
  }

  function findNodePin(node, suffixOrId) {
    if (!node?.pins) return null;
    const key = String(suffixOrId || '');
    return node.pins.find(p => p.id === key)
      || node.pins.find(p => p.id === `${node.id}:${key}`)
      || node.pins.find(p => p.id.endsWith(`:${key}`))
      || null;
  }

  function setPinDefault(node, suffixOrId, value) {
    const pin = findNodePin(node, suffixOrId);
    if (!pin || isExecRole(pin.role) || pin.role === 'dataOut') return false;
    pin.default = String(value ?? '');
    /* Folded literals get a concrete type so chrome paints UE type-fill, not void. */
    if ((!pin.type || pin.type === 'value') && isSimpleLiteral(pin.default)) {
      pin.type = guessLiteralType(pin.default);
    }
    return true;
  }

  function clearPinDefault(pin) {
    if (pin && Object.prototype.hasOwnProperty.call(pin, 'default')) delete pin.default;
  }

  function pinDefault(node, suffixOrId) {
    const pin = findNodePin(node, suffixOrId);
    return pin && pin.default != null ? String(pin.default) : '';
  }

  function isDottedName(text) {
    return /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)+$/.test(String(text || '').trim());
  }

  function isInlineLeaf(text) {
    const s = String(text || '').trim();
    if (!s) return true;
    if (isSimpleLiteral(s) || isIdent(s) || isDottedName(s)) return true;
    if (/^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*\[\s*.+\s*\]$/.test(s)) return true;
    if (/^[A-Za-z_][A-Za-z0-9_]*(\+\+|--)$/.test(s)) return true;
    return false;
  }

  function stripOuterParens(text) {
    let s = String(text || '').trim();
    while (s.startsWith('(') && s.endsWith(')')) {
      let depth = 0;
      let ok = true;
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (c === '(') depth++;
        else if (c === ')') {
          depth--;
          if (depth === 0 && i < s.length - 1) { ok = false; break; }
        }
      }
      if (!ok || depth !== 0) break;
      s = s.slice(1, -1).trim();
    }
    return s;
  }

  function splitBinary(text, ops) {
    const s = String(text || '');
    let depth = 0;
    let inStr = null;
    for (let i = s.length - 1; i >= 0; i--) {
      const c = s[i];
      if (inStr) {
        if (c === inStr && s[i - 1] !== '\\') inStr = null;
        continue;
      }
      if (c === '"' || c === "'") { inStr = c; continue; }
      if (c === ')' || c === ']') depth++;
      else if (c === '(' || c === '[') depth = Math.max(0, depth - 1);
      if (depth !== 0) continue;
      for (const op of ops) {
        const start = i - op.length + 1;
        if (start < 0) continue;
        if (s.slice(start, i + 1) !== op) continue;
        if (op.length === 1 && (op === '+' || op === '-') && start > 0 && /[eE]/.test(s[start - 1])) continue;
        const left = s.slice(0, start).trim();
        const right = s.slice(i + 1).trim();
        if (!left || !right) continue;
        return {left, op, right};
      }
    }
    return null;
  }

  function attachOperand(edges, nodes, side, node, pinSuffix) {
    if (!side) return;
    if (side.inline != null) {
      setPinDefault(node, pinSuffix, side.inline);
      return;
    }
    for (const n of side.nodes || []) nodes.push(n);
    if (side.out) addDataEdge(edges, side.out, outPinSuffix(side.out), node, pinSuffix);
  }

  /**
   * Project a value expression into Op/Compare nodes, folding simple leaves into pin defaults
   * (Unreal-style compact pins) instead of littering Literal/Get feeders.
   */
  function parseExprGraph(expr, idBase, filePath, start, end, edges) {
    const s0 = stripOuterParens(expr);
    if (!s0) return {nodes: [], out: null, inline: '0'};

    const cmp = splitBinary(s0, ['<=', '>=', '==', '!=', '<', '>']);
    if (cmp) {
      const node = createNode('compare', {
        id: `compare@${idBase}`, filePath, start, end, op: cmp.op
      });
      const nodes = [node];
      attachOperand(edges, nodes, parseExprGraph(cmp.left, `${idBase}:L`, filePath, start, end, edges), node, 'a');
      attachOperand(edges, nodes, parseExprGraph(cmp.right, `${idBase}:R`, filePath, start, end, edges), node, 'b');
      return {nodes, out: node};
    }

    if (!isSimpleLiteral(s0)) {
      const add = splitBinary(s0, ['+', '-']);
      if (add) {
        const node = createNode('op', {
          id: `op@${idBase}`, filePath, start, end, op: add.op
        });
        const nodes = [node];
        attachOperand(edges, nodes, parseExprGraph(add.left, `${idBase}:L`, filePath, start, end, edges), node, 'a');
        attachOperand(edges, nodes, parseExprGraph(add.right, `${idBase}:R`, filePath, start, end, edges), node, 'b');
        return {nodes, out: node};
      }
      const mul = splitBinary(s0, ['*', '/', '%']);
      if (mul) {
        const node = createNode('op', {
          id: `op@${idBase}`, filePath, start, end, op: mul.op
        });
        const nodes = [node];
        attachOperand(edges, nodes, parseExprGraph(mul.left, `${idBase}:L`, filePath, start, end, edges), node, 'a');
        attachOperand(edges, nodes, parseExprGraph(mul.right, `${idBase}:R`, filePath, start, end, edges), node, 'b');
        return {nodes, out: node};
      }
    }

    /* Any remaining leaf (member, index, ++, unparsed) folds into the consumer pin — never Op…. */
    return {nodes: [], out: null, inline: s0};
  }

  function wireExprTo(edges, nodes, expr, idBase, filePath, start, end, targetNode, targetPin) {
    const pin = targetPin || firstInSuffix(targetNode);
    const g = parseExprGraph(expr, idBase, filePath, start, end, edges);
    if (g.inline != null && !g.out) {
      setPinDefault(targetNode, pin, g.inline);
      return {nodes: [], out: null, folded: true, inline: g.inline};
    }
    for (const n of g.nodes) nodes.push(n);
    if (g.out) addDataEdge(edges, g.out, outPinSuffix(g.out), targetNode, pin);
    return g;
  }

  function wireArgsToCall(edges, nodes, args, idBase, filePath, start, end, call) {
    const pins = callInPins(call);
    args.forEach((arg, i) => {
      const pin = pins[i];
      if (!pin) return;
      wireExprTo(edges, nodes, arg, `${idBase}:arg${i}`, filePath, start, end, call, pin.id.slice(call.id.length + 1));
    });
  }

  function splitArgList(inner) {
    const parts = [];
    let cur = '';
    let depth = 0;
    let inStr = null;
    for (let i = 0; i < inner.length; i++) {
      const c = inner[i];
      if (inStr) {
        cur += c;
        if (c === '\\') { cur += inner[++i] || ''; continue; }
        if (c === inStr) inStr = null;
        continue;
      }
      if (c === '"' || c === "'") { inStr = c; cur += c; continue; }
      if (c === '(' || c === '[') depth++;
      if (c === ')' || c === ']') depth = Math.max(0, depth - 1);
      if (c === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; continue; }
      cur += c;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function parseBodyLine(raw, start, end, parentId, filePath, edges) {
    const line = stripLineComment(raw).trim();
    if (!line) return {nodes: [], exec: null};
    const nodes = [];

    const guard = line.match(/^-\[\s*(.+?)\s*\]-(?:\s*>\s*(\S+))?\s*$/);
    if (guard) {
      const inner = guard[1].trim();
      const arm = inner.match(/^(.+?)\s*->\s*([A-Za-z_][A-Za-z0-9_]*)$/);
      const condText = arm ? arm[1].trim() : inner;
      const sinkName = arm ? arm[2] : '';
      const node = createNode('guard', {
        id: `guard@${parentId}:${start}`, filePath, start, end, condExpr: ''
      });
      node.rawCond = condText;
      node.sinkTarget = sinkName;
      nodes.push(node);
      const foldedCond = foldCondDefault(condText);
      if (foldedCond) {
        setPinDefault(node, 'cond', foldedCond);
      } else {
        wireExprTo(edges, nodes, condText, `${parentId}:${start}:cond`, filePath, start, end, node, 'cond');
      }
      const execList = [node];
      if (sinkName && isSinkName(sinkName)) {
        const sink = createNode('print', {
          id: `sink@${parentId}:${start}`, filePath, start, end, target: sinkName
        });
        sink.title = sinkName;
        /* Guard-arm Exit/Raise is bare (GUARD-002) — execIn only, no value/then chrome. */
        if (sinkName === 'Exit' || sinkName === 'Raise') {
          sink.pins = (sink.pins || []).filter(p => p.role === 'execIn');
          sink.bareSink = true;
          sink.label = '';
        } else {
          sink.label = fieldSummary(sink);
        }
        nodes.push(sink);
        edges.push({
          id: `exec:${node.id}:true->${sink.id}`,
          kind: 'exec',
          from: `${node.id}:true`,
          to: `${sink.id}:execIn`,
          fromNode: node.id,
          toNode: sink.id,
          branch: 'true'
        });
        /* Exit/Raise on true is not part of the linear then-chain. */
        sink.branchOnly = true;
      }
      return {nodes, exec: execList};
    }

    /* Loops before wires: `]~> … -> Print` would otherwise match as a wire. */
    const loopOne = line.match(/^~\[(.*)\]~>\s*(.+)$/);
    if (loopOne) {
      const header = loopOne[1].trim();
      const bodyLine = loopOne[2].trim();
      const node = createLoopNode(header, parentId, start, end, filePath, edges, nodes);
      nodes.push(node);
      const bodyParsed = parseBodyLine(bodyLine, start, end, `${node.id}:body`, filePath, edges);
      for (const n of bodyParsed.nodes) {
        n.regionBody = true;
        n.parentRegion = node.id;
        nodes.push(n);
        if (bodyParsed.exec) {
          const list = Array.isArray(bodyParsed.exec) ? bodyParsed.exec : [bodyParsed.exec];
          for (const e of list) {
            if (!e.branchOnly) node.body.push(e.id);
          }
        }
      }
      if (node.body.length) {
        edges.push({
          id: `exec:${node.id}:body->${node.body[0]}`,
          kind: 'exec',
          from: `${node.id}:body`,
          to: `${node.body[0]}:execIn`,
          fromNode: node.id,
          toNode: node.body[0],
          branch: 'loop'
        });
      }
      return {nodes, exec: node};
    }

    if (/^~\[/.test(line) && /\]~>\s*$/.test(line)) {
      const header = line.replace(/^~\[/, '').replace(/\]~>\s*$/, '').trim();
      const node = createLoopNode(header, parentId, start, end, filePath, edges, nodes);
      nodes.push(node);
      return {nodes, exec: node, openRegion: 'loop'};
    }

    const typedTry = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*try\b\s*([A-Za-z_][A-Za-z0-9_]*)?/i);
    if (typedTry || /^try\b/i.test(line)) {
      const node = createNode('try', {
        id: `try@${parentId}:${start}`, filePath, start, end
      });
      node.isRegion = true;
      node.body = [];
      node.catchBody = [];
      node.finallyBody = [];
      if (typedTry) {
        node.resultBind = typedTry[1];
        node.resultType = typedTry[2] || '';
        node.title = typedTry[2] ? `Try ${typedTry[2]}` : 'Try';
      }
      nodes.push(node);
      return {nodes, exec: node, openRegion: 'try'};
    }

    /* `args -> Target` or `args -> Target -> bindName` (chain must not eat `->` into left). */
    const wire = line.match(/^(.*?)\s*(->|>-|-<)\s*([A-Za-z_][A-Za-z0-9_]*)\s*(?:(->)\s*([A-Za-z_][A-Za-z0-9_]*))?\s*$/);
    if (wire) {
      const left = wire[1].trim();
      const arrow = wire[2];
      const target = wire[3];
      const trailBind = wire[4] === '->' ? wire[5] : '';
      const bind = left.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*(.*)$/);
      if (bind) {
        const name = bind[1];
        const rhs = bind[2].trim();
        const call = createNode('call', {
          id: `call@${parentId}:${start}`, filePath, start, end, target
        });
        const bn = createNode('bind', {
          id: `bind@${parentId}:${start}`, filePath, start, end, name
        });
        nodes.push(call, bn);
        if (rhs) {
          const list = rhs.startsWith('[') && rhs.endsWith(']') ? splitArgList(rhs.slice(1, -1)) : [rhs];
          call._pendingArgs = list;
        }
        addDataEdge(edges, call, outPinSuffix(call), bn, 'dataIn');
        return {nodes, exec: [call, bn]};
      }

      if (isSinkName(target)) {
        const print = createNode('print', {
          id: `print@${parentId}:${start}`, filePath, start, end, target
        });
        nodes.push(print);
        if (left) wireExprTo(edges, nodes, left, `${parentId}:${start}:in`, filePath, start, end, print, 'dataIn');
        return {nodes, exec: print};
      }

      const call = createNode('call', {
        id: `call@${parentId}:${start}`, filePath, start, end, target
      });
      nodes.push(call);
      if (left) {
        if (arrow === '-<' && left.startsWith('[') && left.endsWith(']')) {
          call._pendingArgs = splitArgList(left.slice(1, -1));
        } else {
          call._pendingArgs = [left];
        }
      }
      /* `3 -> Self -> r` — call Self, bind result to r (not call target "r"). */
      if (trailBind && !isSinkName(trailBind)) {
        const bn = createNode('bind', {
          id: `bind@${parentId}:${start}`, filePath, start, end, name: trailBind
        });
        nodes.push(bn);
        addDataEdge(edges, call, outPinSuffix(call), bn, 'dataIn');
        return {nodes, exec: [call, bn]};
      }
      return {nodes, exec: call};
    }

    const declare = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*(.+)$/);
    if (declare) {
      const name = declare[1];
      const rhs = declare[2].trim();
      const bn = createNode('bind', {
        id: `bind@${parentId}:${start}`, filePath, start, end, name
      });
      nodes.push(bn);
      if (rhs) {
        const g = wireExprTo(edges, nodes, rhs, `${parentId}:${start}:rhs`, filePath, start, end, bn, 'dataIn');
        if (g.out && g.out.kind === 'literal') {
          bn.type = g.out.type;
          bn.pins = makePins('bind', bn.id, {name: bn.name, type: bn.type});
          bn.label = fieldSummary(bn);
        } else if (g.folded && isSimpleLiteral(g.inline || pinDefault(bn, 'dataIn'))) {
          bn.type = guessLiteralType(g.inline || pinDefault(bn, 'dataIn'));
          const kept = pinDefault(bn, 'dataIn');
          bn.pins = makePins('bind', bn.id, {name: bn.name, type: bn.type});
          if (kept) setPinDefault(bn, 'dataIn', kept);
          bn.label = fieldSummary(bn);
        }
      }
      return {nodes, exec: bn};
    }

    const assign = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/);
    if (assign) {
      const name = assign[1];
      const rhs = assign[2].trim();
      const sn = createNode('set', {
        id: `set@${parentId}:${start}`, filePath, start, end, name
      });
      nodes.push(sn);
      if (rhs) wireExprTo(edges, nodes, rhs, `${parentId}:${start}:rhs`, filePath, start, end, sn, 'dataIn');
      return {nodes, exec: sn};
    }

    const node = createNode('stmt', {
      id: `stmt@${parentId}:${start}`, filePath, start, end
    });
    node.kind = 'stmt';
    node.title = 'Stmt';
    node.expr = line;
    node.pins = makePins('stmt', node.id);
    node.label = '';
    nodes.push(node);
    return {nodes, exec: node};
  }

  function parse(source, filePath = 'main.ouro') {
    const text = String(source ?? '');
    const frames = [];
    let edges = [];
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
      const ports = parsePorts(header).map((p, idx) => {
        const id = `${frameId}:port:${p.kind}:${p.name}:${idx}`;
        return {
          ...p, id, kind: 'port', title: p.kind === 'in' ? 'In' : 'Out', label: p.name,
          portKind: p.kind, start: abs + p.at, end: abs + p.at + 1,
          pins: makePins('port', id, {portKind: p.kind, name: p.name, type: p.type})
        };
      });

      let depth = 1;
      const bodyStart = headerLineEnd + 1;
      let pos = bodyStart;
      let endAt = -1;
      while (pos < len) {
        const lineEnd = text.indexOf('\n', pos);
        const stop = lineEnd < 0 ? len : lineEnd;
        const code = stripLineComment(text.slice(pos, stop)).trim();
        if (/^(?:(?:struct|record)\s+)?node\b/.test(code) && !/\bend\s*$/.test(code)) depth++;
        else if (/^(?:[A-Za-z_][A-Za-z0-9_]*\s*:=\s*)?try\b/i.test(code)) depth++;
        else if (/^~\[/.test(code) && /\]~>\s*$/.test(code)) depth++;
        else if (/^end\b/.test(code)) {
          depth--;
          if (depth === 0) { endAt = pos; break; }
        }
        pos = stop + 1;
      }
      if (endAt < 0) { incomplete = true; endAt = len; }

      const children = [];
      const execOrder = [];
      let linePos = bodyStart;

      const absorbRegionBody = (region, kind, fromPos) => {
        let cur = fromPos;
        let section = 'body';
        let rDepth = 1;
        while (cur < endAt) {
          const le = text.indexOf('\n', cur);
          const st = le < 0 || le > endAt ? endAt : le;
          const raw = text.slice(cur, st);
          const code = stripLineComment(raw).trim();
          if (!code) { cur = st + 1; continue; }
          if (kind === 'try') {
            if (/^catch\b/i.test(code)) {
              section = 'catch';
              const m = code.match(/^catch\s+([A-Za-z_][A-Za-z0-9_]*)/i);
              if (m) region.catchName = m[1];
              cur = st + 1;
              continue;
            }
            if (/^finally\b/i.test(code)) {
              section = 'finally';
              region.finallyBody = region.finallyBody || [];
              cur = st + 1;
              continue;
            }
          }
          if (/^(?:[A-Za-z_][A-Za-z0-9_]*\s*:=\s*)?try\b/i.test(code)
              || (/^~\[/.test(code) && /\]~>\s*$/.test(code))) {
            rDepth++;
          }
          if (/^end\b/.test(code)) {
            rDepth--;
            if (rDepth === 0) return st + 1;
            cur = st + 1;
            continue;
          }
          const bp = parseBodyLine(raw, cur, st, `${region.id}:${section}`, filePath, edges);
          for (const n of bp.nodes) {
            n.regionBody = true;
            n.parentRegion = region.id;
            children.push(n);
          }
          if (bp.exec) {
            const list = Array.isArray(bp.exec) ? bp.exec : [bp.exec];
            const target = section === 'catch' ? region.catchBody
              : (section === 'finally' ? (region.finallyBody || (region.finallyBody = [])) : region.body);
            for (const e of list) {
              if (e.branchOnly) continue;
              target.push(e.id);
            }
          }
          if (bp.openRegion) {
            const nested = Array.isArray(bp.exec) ? bp.exec[0] : bp.exec;
            cur = absorbRegionBody(nested, bp.openRegion, st + 1);
            continue;
          }
          cur = st + 1;
        }
        return cur;
      };

      const wireRegionEntry = (region, pinSuffix, bodyIds) => {
        if (!bodyIds || !bodyIds.length) return;
        edges.push({
          id: `exec:${region.id}:${pinSuffix}->${bodyIds[0]}`,
          kind: 'exec',
          from: `${region.id}:${pinSuffix}`,
          to: `${bodyIds[0]}:execIn`,
          fromNode: region.id,
          toNode: bodyIds[0],
          branch: pinSuffix
        });
        for (let i = 1; i < bodyIds.length; i++) {
          const from = children.find(c => c.id === bodyIds[i - 1]);
          const to = children.find(c => c.id === bodyIds[i]);
          if (!from || !to || !hasExec(from.kind) || !hasExec(to.kind)) continue;
          edges.push({
            id: `exec:${from.id}->${to.id}`,
            kind: 'exec',
            from: primaryExecOutId(from),
            to: `${to.id}:execIn`,
            fromNode: from.id,
            toNode: to.id
          });
        }
      };

      /* Catch: Try.error → consumer pins. No Get binder (avoids PRINT/GET chrome clash). */
      const linkCatchErrorPins = region => {
        const name = region.catchName;
        if (!name) return;
        /* Drop any Get that is only the catch binding name. */
        const drop = new Set();
        for (const c of children) {
          if (c.parentRegion === region.id && c.kind === 'get' && c.name === name) drop.add(c.id);
        }
        if (drop.size) {
          for (let i = children.length - 1; i >= 0; i--) {
            if (drop.has(children[i].id)) children.splice(i, 1);
          }
          region.catchBody = (region.catchBody || []).filter(id => !drop.has(id));
          edges = edges.filter(e => !drop.has(e.fromNode) && !drop.has(e.toNode));
        }
        for (const id of region.catchBody || []) {
          const node = children.find(c => c.id === id);
          if (!node) continue;
          for (const pin of node.pins || []) {
            if (pin.role !== 'dataIn' && pin.role !== 'cond') continue;
            if (pin.default !== name) continue;
            clearPinDefault(pin);
            edges.push({
              id: `data:${region.id}:err->${pin.id}`,
              kind: 'data',
              from: `${region.id}:err`,
              to: pin.id,
              fromNode: region.id,
              toNode: node.id
            });
          }
        }
      };

      while (linePos < endAt) {
        const lineEnd = text.indexOf('\n', linePos);
        const stop = lineEnd < 0 || lineEnd > endAt ? endAt : lineEnd;
        const parsed = parseBodyLine(text.slice(linePos, stop), linePos, stop, frameId, filePath, edges);
        for (const n of parsed.nodes) children.push(n);
        if (parsed.exec) {
          const list = Array.isArray(parsed.exec) ? parsed.exec : [parsed.exec];
          for (const e of list) if (!e.branchOnly && !e.regionBody) execOrder.push(e);
        }
        if (parsed.openRegion) {
          const region = Array.isArray(parsed.exec) ? parsed.exec[0] : parsed.exec;
          linePos = absorbRegionBody(region, parsed.openRegion, stop + 1);
          if (region.kind === 'loop') wireRegionEntry(region, 'body', region.body);
          if (region.kind === 'try') {
            linkCatchErrorPins(region);
            wireRegionEntry(region, 'tryBody', region.body);
            wireRegionEntry(region, 'catchBody', region.catchBody);
          }
          continue;
        }
        linePos = stop + 1;
      }

      frames.push({id: frameId, kind: 'frame', name, start: abs, end: endAt, bodyStart, ports, children, execOrder: execOrder.map(n => n.id)});
      i = endAt + 1;
    }

    const decls = buildDecls(frames);
    for (const frame of frames) {
      for (const child of frame.children) {
        if (child.kind !== 'call') continue;
        /* Drop provisional call→bind data edges; rebuild after arity pins exist. */
        const pending = child._pendingArgs || null;
        const consumers = edges.filter(e => e.kind === 'data' && e.fromNode === child.id).map(e => e.toNode);
        edges = edges.filter(e => !(e.kind === 'data' && e.fromNode === child.id));
        applyCallArity(child, decls);
        if (pending && pending.length) {
          wireArgsToCall(edges, frame.children, pending, `${child.id}:args`, filePath, child.start, child.end, child);
        }
        for (const toId of consumers) {
          const dest = frame.children.find(c => c.id === toId);
          if (!dest) continue;
          addDataEdge(edges, child, outPinSuffix(child), dest, firstInSuffix(dest));
        }
        delete child._pendingArgs;
      }
    }

    /* Collapse pure rename binds: `r := next` after `next := …` → rename next to r. */
    for (const frame of frames) {
      let order = (frame.execOrder || []).slice();
      let changed = true;
      while (changed) {
        changed = false;
        for (let i = 1; i < order.length; i++) {
          const b = frame.children.find(c => c.id === order[i]);
          if (!b || b.kind !== 'bind' || b.regionBody) continue;
          if (edges.some(e => e.kind === 'data' && e.toNode === b.id)) continue;
          const val = pinDefault(b, 'dataIn');
          if (!isIdent(val)) continue;
          const src = frame.children.find(c => c.kind === 'bind' && c.name === val && c.id !== b.id);
          if (!src) continue;
          const si = order.indexOf(src.id);
          if (si < 0 || si !== i - 1) continue;
          const oldName = src.name;
          src.name = b.name;
          const kept = pinDefault(src, 'dataIn');
          src.pins = makePins('bind', src.id, {name: src.name, type: src.type});
          if (kept) setPinDefault(src, 'dataIn', kept);
          /* Keep dataOut pin name in sync; edges use :dataOut id. */
          src.label = fieldSummary(src);
          frame.children = frame.children.filter(c => c.id !== b.id);
          order = order.filter(id => id !== b.id);
          edges = edges.filter(e => e.fromNode !== b.id && e.toNode !== b.id);
          /* Retarget any pin-default that still named the old bind. */
          for (const c of frame.children) {
            for (const p of c.pins || []) {
              if (p.default === oldName) p.default = src.name;
            }
          }
          frame.execOrder = order;
          changed = true;
          break;
        }
      }
      frame.execOrder = order;
    }

    /* Drop single-use Bind hops that only pipe Op/Compare into one Call (UE denser spine). */
    for (const frame of frames) {
      const outNames = new Set(frame.ports.filter(p => p.portKind === 'out').map(p => p.name));
      let order = (frame.execOrder || []).slice();
      let changed = true;
      while (changed) {
        changed = false;
        for (const b of frame.children.filter(c => c.kind === 'bind' && !c.regionBody)) {
          if (outNames.has(b.name)) continue;
          const inEdge = edges.find(e => e.kind === 'data' && e.toNode === b.id);
          if (!inEdge) continue;
          const prod = frame.children.find(c => c.id === inEdge.fromNode);
          if (!prod || (prod.kind !== 'op' && prod.kind !== 'compare')) continue;
          const outs = edges.filter(e => e.kind === 'data' && e.fromNode === b.id);
          const defaultConsumers = [];
          for (const c of frame.children) {
            if (c.id === b.id) continue;
            for (const p of c.pins || []) {
              if ((p.role === 'dataIn' || p.role === 'cond') && p.default === b.name) {
                defaultConsumers.push({node: c, pin: p});
              }
            }
          }
          /* Exactly one consumer: either a data edge or a pin-default name. */
          if (outs.length + defaultConsumers.length !== 1) continue;
          let consumer = null;
          let consumerPin = null;
          if (outs.length === 1) {
            consumer = frame.children.find(c => c.id === outs[0].toNode);
            consumerPin = consumer?.pins?.find(p => p.id === outs[0].to);
          } else {
            consumer = defaultConsumers[0].node;
            consumerPin = defaultConsumers[0].pin;
          }
          if (!consumer || consumer.kind !== 'call' || !consumerPin) continue;
          /* Retarget Op/Compare → Call and remove the Bind hop. */
          if (outs.length === 1) {
            outs[0].from = inEdge.from;
            outs[0].fromNode = prod.id;
            outs[0].id = `data:${prod.id}->${outs[0].to}`;
          } else {
            clearPinDefault(consumerPin);
            edges.push({
              id: `data:${prod.id}->${consumerPin.id}`,
              kind: 'data',
              from: inEdge.from,
              to: consumerPin.id,
              fromNode: prod.id,
              toNode: consumer.id
            });
          }
          edges = edges.filter(e => e.fromNode !== b.id && e.toNode !== b.id);
          frame.children = frame.children.filter(c => c.id !== b.id);
          order = order.filter(id => id !== b.id);
          frame.execOrder = order;
          changed = true;
          break;
        }
      }
      frame.execOrder = order;
    }

    /* Wire pin-default names to In ports / Binds; wire Out ports from matching Binds. */
    for (const frame of frames) {
      linkFrameNameWires(frame, edges);
    }

    /* Function entry: In.execOut → first body execIn (UE starts at the In port). */
    for (const frame of frames) {
      linkFrameEntryExec(frame, edges);
    }

    for (const frame of frames) {
      const order = (frame.execOrder || [])
        .map(id => frame.children.find(c => c.id === id))
        .filter(Boolean);
      for (let c = 1; c < order.length; c++) {
        const from = order[c - 1];
        const to = order[c];
        /* Pure data nodes (op/compare) never sit on the exec spine. */
        if (!hasExec(to.kind) || !(to.pins || []).some(p => p.id === `${to.id}:execIn`)) continue;
        if (!hasExec(from.kind)) continue;
        edges.push({
          id: `exec:${from.id}->${to.id}`,
          kind: 'exec',
          from: primaryExecOutId(from),
          to: `${to.id}:execIn`,
          fromNode: from.id,
          toNode: to.id
        });
      }
    }

    /* Drop fully disconnected children (after exec+data wires exist). Never leave floating chrome.
       Keep the exec spine (execOrder) even when a lone node has no edges yet. */
    for (const frame of frames) {
      const used = new Set();
      for (const e of edges) {
        used.add(e.fromNode);
        used.add(e.toNode);
      }
      const spine = new Set(frame.execOrder || []);
      frame.children = frame.children.filter(c => used.has(c.id) || spine.has(c.id) || c.branchOnly);
      frame.execOrder = (frame.execOrder || []).filter(id => frame.children.some(c => c.id === id));
      /* Drop ports that never gained a data wire (unused In / dead Out). */
      frame.ports = (frame.ports || []).filter(p => used.has(p.id));
    }

    const ir = {filePath, frames, edges, incomplete, source: text, decls};
    propagatePinTypes(ir);
    return ir;
  }

  function isConcretePinType(type) {
    const t = String(type || '').trim();
    return !!(t && t !== 'value' && t !== 'exec');
  }

  /**
   * Push concrete types along data edges so CALL.r / BIND / Out / Op.result
   * paint the same Int64 cyan as In.n — never leftover mint/value voids.
   */
  function propagatePinTypes(ir) {
    let guard = 0;
    let changed = true;
    while (changed && guard++ < 32) {
      changed = false;
      for (const e of ir.edges || []) {
        if (e.kind !== 'data') continue;
        const from = findPin(ir, e.from);
        const to = findPin(ir, e.to);
        if (!from?.pin || !to?.pin) continue;
        if (isConcretePinType(from.pin.type) && !isConcretePinType(to.pin.type)) {
          to.pin.type = from.pin.type;
          changed = true;
        }
      }
      for (const frame of ir.frames || []) {
        for (const node of [...(frame.ports || []), ...(frame.children || [])]) {
          if (node.kind === 'op' || node.kind === 'compare') {
            const a = (node.pins || []).find(p => p.name === 'A');
            const b = (node.pins || []).find(p => p.name === 'B');
            const out = (node.pins || []).find(p => p.role === 'dataOut');
            if (node.kind === 'compare' && out && out.type !== 'bool') {
              out.type = 'bool';
              changed = true;
            }
            if (node.kind === 'op' && out && !isConcretePinType(out.type)) {
              const t = isConcretePinType(a?.type) ? a.type
                : (isConcretePinType(b?.type) ? b.type : null);
              if (t) {
                out.type = t;
                changed = true;
              }
            }
          }
          if (node.kind === 'bind') {
            const inn = (node.pins || []).find(p => p.role === 'dataIn');
            const out = (node.pins || []).find(p => p.role === 'dataOut');
            if (isConcretePinType(inn?.type)) {
              if (out && !isConcretePinType(out.type)) {
                out.type = inn.type;
                changed = true;
              }
              if (!isConcretePinType(node.type)) node.type = inn.type;
            } else if (isConcretePinType(out?.type) && inn && !isConcretePinType(inn.type)) {
              inn.type = out.type;
              changed = true;
            }
          }
        }
      }
    }
  }

  function identsInExpr(text) {
    const s = String(text || '');
    const out = [];
    const re = /[A-Za-z_][A-Za-z0-9_]*/g;
    let m;
    while ((m = re.exec(s))) {
      if (/^(true|false|and|or|not)$/.test(m[0])) continue;
      out.push(m[0]);
    }
    return [...new Set(out)];
  }

  function hasDataEdge(edges, fromId, toId, toPinId) {
    return edges.some(e =>
      e.kind === 'data' && e.fromNode === fromId && e.toNode === toId
      && (!toPinId || e.to === toPinId)
    );
  }

  function linkFrameEntryExec(frame, edges) {
    const entry = (frame.ports || []).find(p => p.portKind === 'in'
      && (p.pins || []).some(pin => pin.id === `${p.id}:execOut`));
    if (!entry) return;
    const first = (frame.execOrder || [])
      .map(id => frame.children.find(c => c.id === id))
      .find(n => n && !n.branchOnly && !n.regionBody);
    if (!first || !(first.pins || []).some(p => p.id === `${first.id}:execIn`)) return;
    if (edges.some(e => e.kind === 'exec' && e.fromNode === entry.id && e.toNode === first.id)) return;
    if (edges.some(e => e.kind === 'exec' && e.to === `${first.id}:execIn`)) return;
    edges.push({
      id: `exec:${entry.id}->${first.id}`,
      kind: 'exec',
      from: `${entry.id}:execOut`,
      to: `${first.id}:execIn`,
      fromNode: entry.id,
      toNode: first.id
    });
  }

  function linkFrameNameWires(frame, edges) {
    const inPorts = frame.ports.filter(p => p.portKind === 'in');
    const outPorts = frame.ports.filter(p => p.portKind === 'out');
    const producers = new Map();
    for (const p of inPorts) producers.set(p.name, {node: p, suffix: 'pin'});
    for (const c of frame.children) {
      if (c.kind === 'bind' || c.kind === 'get') producers.set(c.name, {node: c, suffix: 'dataOut'});
    }

    for (const node of frame.children) {
      for (const pin of node.pins || []) {
        if (pin.role !== 'dataIn' && pin.role !== 'cond') continue;
        if (pin.default == null || String(pin.default) === '') continue;
        if (edges.some(e => e.kind === 'data' && e.to === pin.id)) continue;
        const raw = String(pin.default);
        /* Literal defaults keep the chip; still promote a concrete type for chrome. */
        if (isSimpleLiteral(raw) && (!pin.type || pin.type === 'value')) {
          pin.type = guessLiteralType(raw);
        }
        const names = isIdent(raw) ? [raw] : identsInExpr(raw);
        let linked = 0;
        for (const name of names) {
          const prod = producers.get(name);
          if (!prod || prod.node.id === node.id) continue;
          if (hasDataEdge(edges, prod.node.id, node.id, pin.id)) continue;
          addDataEdge(edges, prod.node, prod.suffix, node, pin.id.slice(node.id.length + 1));
          const prodPin = (prod.node.pins || []).find(p =>
            p.id === `${prod.node.id}:${prod.suffix}` || p.role === 'dataOut');
          if (prodPin?.type && (!pin.type || pin.type === 'value')) pin.type = prodPin.type;
          linked++;
        }
        /* Pure name default becomes a real wire — drop the redundant text. */
        if (linked && isIdent(raw)) clearPinDefault(pin);
      }
    }

    for (const port of outPorts) {
      if (!edges.some(e => e.kind === 'data' && e.toNode === port.id)) {
        const bind = frame.children.find(c => c.kind === 'bind' && c.name === port.name);
        if (bind) addDataEdge(edges, bind, 'dataOut', port, 'pin');
      }
      /* False-spine continuation: Bind that writes Out must exec into Out (no dead exec end). */
      const dataFrom = edges.find(e => e.kind === 'data' && e.toNode === port.id);
      if (!dataFrom) continue;
      const writer = frame.children.find(c => c.id === dataFrom.fromNode);
      if (!writer || writer.kind !== 'bind') continue;
      if (edges.some(e => e.kind === 'exec' && e.fromNode === writer.id && e.toNode === port.id)) continue;
      if (!(writer.pins || []).some(p => p.id === `${writer.id}:execOut`)) continue;
      if (!(port.pins || []).some(p => p.id === `${port.id}:execIn`)) continue;
      edges.push({
        id: `exec:${writer.id}->${port.id}`,
        kind: 'exec',
        from: `${writer.id}:execOut`,
        to: `${port.id}:execIn`,
        fromNode: writer.id,
        toNode: port.id
      });
    }
  }

  /* ------------------------------------------------------------------ emit */

  function findPin(ir, pinId) {
    for (const frame of ir.frames) {
      for (const child of frame.children) {
        const pin = (child.pins || []).find(p => p.id === pinId);
        if (pin) return {frame, node: child, pin};
      }
      for (const port of frame.ports) {
        const pin = (port.pins || []).find(p => p.id === pinId);
        if (pin) return {frame, node: port, pin};
      }
    }
    return null;
  }

  function findNode(ir, nodeId) {
    for (const frame of ir.frames) {
      const child = frame.children.find(c => c.id === nodeId);
      if (child) return {frame, node: child};
      const port = frame.ports.find(p => p.id === nodeId);
      if (port) return {frame, node: port};
      if (frame.id === nodeId) return {frame, node: frame};
    }
    return null;
  }

  function dataInEdge(ir, nodeId) {
    return ir.edges.find(e => e.kind === 'data' && e.toNode === nodeId && (
      e.to.endsWith(':dataIn') || e.to.endsWith(':cond') || e.to.includes(':in:')
    ));
  }

  function dataInEdges(ir, nodeId) {
    return ir.edges.filter(e => e.kind === 'data' && e.toNode === nodeId && (
      e.to.endsWith(':dataIn') || e.to.endsWith(':cond') || e.to.includes(':in:')
    ));
  }

  function dataOutConsumers(ir, nodeId) {
    return ir.edges.filter(e => e.kind === 'data' && e.fromNode === nodeId);
  }

  function isRegionBranch(edge) {
    return edge && (edge.branch === 'loop' || edge.branch === 'body' || edge.branch === 'tryBody'
      || edge.branch === 'catchBody' || edge.branch === 'true');
  }

  function execOrderOf(frame, ir) {
    if (frame.execOrder && frame.execOrder.length) {
      return frame.execOrder
        .map(id => frame.children.find(c => c.id === id))
        .filter(n => n && !n.regionBody && !n.branchOnly);
    }
    const execKids = frame.children.filter(c => hasExec(c.kind) && !c.regionBody && !c.branchOnly);
    if (!execKids.length) return [];
    const incoming = new Map(execKids.map(c => [c.id, 0]));
    for (const e of ir.edges) {
      if (e.kind !== 'exec' || isRegionBranch(e)) continue;
      if (incoming.has(e.toNode)) incoming.set(e.toNode, (incoming.get(e.toNode) || 0) + 1);
    }
    const heads = execKids.filter(c => (incoming.get(c.id) || 0) === 0);
    const ordered = [];
    const seen = new Set();
    const queue = heads.length ? heads.map(c => c.id) : [execKids[0].id];
    while (queue.length) {
      const id = queue.shift();
      if (seen.has(id)) continue;
      seen.add(id);
      const node = frame.children.find(c => c.id === id);
      if (node) ordered.push(node);
      for (const e of ir.edges) {
        if (e.kind !== 'exec' || e.fromNode !== id || isRegionBranch(e) || seen.has(e.toNode)) continue;
        queue.push(e.toNode);
      }
    }
    for (const c of execKids) if (!seen.has(c.id)) ordered.push(c);
    return ordered;
  }

  function pinInEdge(ir, nodeId, pinSuffix) {
    const needle = `${nodeId}:${pinSuffix}`;
    return ir.edges.find(e => e.kind === 'data' && e.to === needle);
  }

  function pinExpr(ir, node, suffix) {
    if (!node) return '';
    /* Pin default wins (keeps folded conds like `n <= 0` while name wires provide connectivity). */
    const def = pinDefault(node, suffix);
    if (def !== '') return def;
    const edge = pinInEdge(ir, node.id, suffix);
    if (edge) return exprFromNode(ir, findPin(ir, edge.from)?.node);
    return '';
  }

  /** True when a node participates in ≥1 edge (data or exec). */
  function nodeWireCount(ir, nodeId) {
    let n = 0;
    for (const e of ir.edges) {
      if (e.fromNode === nodeId || e.toNode === nodeId) n++;
    }
    return n;
  }

  /**
   * Orphan audit: every non-frame node must have ≥1 wire, except the first exec
   * spine node may lack execIn (graph entry).
   */
  function orphanNodes(ir) {
    const bad = [];
    for (const frame of ir.frames) {
      const first = execOrderOf(frame, ir).filter(n => !n.branchOnly && !n.regionBody)[0];
      const nodes = [...frame.ports, ...frame.children];
      for (const node of nodes) {
        const wires = nodeWireCount(ir, node.id);
        if (wires > 0) continue;
        if (first && node.id === first.id) continue;
        bad.push({frame: frame.name, id: node.id, kind: node.kind, name: node.name || node.title || node.target || ''});
      }
    }
    return bad;
  }

  function exprFromNode(ir, node) {
    if (!node) return '0';
    if (node.kind === 'literal') return String(node.value ?? '0');
    if (node.kind === 'get' || node.kind === 'port') return node.name || 'x';
    if (node.kind === 'bind') return node.name || 'v';
    /* Catch wire from Try.error emits the catch binding name. */
    if (node.kind === 'try') return node.catchName || 'msg';
    if (node.kind === 'op' || node.kind === 'compare') {
      const left = pinExpr(ir, node, 'a') || '0';
      const right = pinExpr(ir, node, 'b') || '0';
      return `${left} ${node.op || '+'} ${right}`;
    }
    if (node.kind === 'call') {
      const pins = callInPins(node);
      if (pins.length > 1) {
        const args = pins.map(pin => {
          const suffix = pin.id.slice(node.id.length + 1);
          return pinExpr(ir, node, suffix) || '0';
        });
        return `[${args.join(', ')}] -< ${node.target || 'Self'}`;
      }
      if (pins.length === 1) {
        const suffix = pins[0].id.slice(node.id.length + 1);
        const left = pinExpr(ir, node, suffix);
        return left ? `${left} -> ${node.target || 'Self'}` : `-> ${node.target || 'Self'}`;
      }
      return node.expr ? `${node.expr} -> ${node.target || 'Self'}` : `-> ${node.target || 'Self'}`;
    }
    if (node.expr) return node.expr;
    return node.name || '0';
  }

  function resolveDataExpr(ir, nodeId) {
    const node = findNode(ir, nodeId)?.node;
    if (!node) return '';
    if (node.kind === 'guard') {
      const via = pinExpr(ir, node, 'cond');
      if (via) return via;
      return node.rawCond || node.condExpr || 'true';
    }
    if (node.kind === 'call') {
      const pins = callInPins(node);
      if (pins.length === 1) return pinExpr(ir, node, pins[0].id.slice(node.id.length + 1));
      if (pins.length > 1) {
        return `[${pins.map(p => pinExpr(ir, node, p.id.slice(node.id.length + 1)) || '0').join(', ')}]`;
      }
    }
    if (node.kind === 'loop') {
      if (node.loopKind === 'for') {
        const init = pinExpr(ir, node, 'init');
        const cond = pinExpr(ir, node, 'cond');
        const step = pinExpr(ir, node, 'step');
        return `${init}]~[${cond}]~[${step}`;
      }
      if (node.loopKind === 'foreach') {
        const coll = pinExpr(ir, node, 'collection');
        const item = node.itemName || 'x';
        const idx = node.indexName ? `${node.indexName}, ` : '';
        return `${idx}${item} : ${coll}`;
      }
      return pinExpr(ir, node, 'cond') || node.condExpr || 'true';
    }
    const first = callInPins(node)[0] || dataPinList(node).find(p => p.role === 'dataIn' || p.role === 'cond');
    if (first) {
      const suffix = first.id.slice(node.id.length + 1);
      const via = pinExpr(ir, node, suffix);
      if (via !== '') return via;
    }
    const edge = dataInEdge(ir, nodeId);
    if (edge) return exprFromNode(ir, findPin(ir, edge.from)?.node);
    return node.expr || node.condExpr || '';
  }

  function formatPorts(ports, kind) {
    const list = ports.filter(p => p.portKind === kind);
    if (!list.length) return '';
    return ` ${kind === 'in' ? 'In' : 'Out'}[${list.map(p => (p.type && p.type !== 'value' ? `${p.type} ${p.name}` : p.name)).join(', ')}]`;
  }

  function emitLineFor(ir, node, skipCallIds) {
    if (node.kind === 'print') {
      const expr = resolveDataExpr(ir, node.id);
      const sink = node.target || 'Print';
      return expr ? `    ${expr} -> ${sink}` : `    -> ${sink}`;
    }
    if (node.kind === 'bind') {
      const edge = dataInEdge(ir, node.id);
      const src = edge ? findPin(ir, edge.from)?.node : null;
      if (src && src.kind === 'call') {
        skipCallIds.add(src.id);
        return `    ${node.name} := ${exprFromNode(ir, src)}`;
      }
      if (edge) return `    ${node.name} := ${resolveDataExpr(ir, node.id)}`;
      if (node.expr) return `    ${node.name} := ${node.expr}`;
      return `    ${node.name} := 0`;
    }
    if (node.kind === 'set') {
      const expr = resolveDataExpr(ir, node.id);
      return `    ${node.name} = ${expr || '0'}`;
    }
    if (node.kind === 'call') {
      if (skipCallIds.has(node.id)) return null;
      const consumers = dataOutConsumers(ir, node.id);
      if (consumers.some(e => findNode(ir, e.toNode)?.node?.kind === 'bind')) return null;
      const left = resolveDataExpr(ir, node.id);
      return left ? `    ${left} -> ${node.target || 'Self'}` : `    -> ${node.target || 'Self'}`;
    }
    if (node.kind === 'guard') {
      const cond = resolveDataExpr(ir, node.id) || node.rawCond || node.condExpr || 'true';
      const trueEdge = ir.edges.find(e => e.kind === 'exec' && e.from === `${node.id}:true`);
      const sink = trueEdge ? findNode(ir, trueEdge.toNode)?.node : null;
      if (sink && isSinkName(sink.target)) return `    -[ ${cond} -> ${sink.target} ]-`;
      if (node.sinkTarget) return `    -[ ${cond} -> ${node.sinkTarget} ]-`;
      return `    -[ ${cond} ]-`;
    }
    if (node.kind === 'loop') {
      const bodyIds = node.body || [];
      const bodyLines = bodyIds.map(id => {
        const n = findNode(ir, id)?.node;
        if (!n) return null;
        const line = emitLineFor(ir, n, skipCallIds);
        return line ? line.replace(/^\s{4}/, '        ') : null;
      }).filter(Boolean);
      let open;
      if (node.loopKind === 'for') {
        const f = node.forFields || parseForFields(
          `${pinExpr(ir, node, 'init')}]~[${pinExpr(ir, node, 'cond')}]~[${pinExpr(ir, node, 'step')}`
        );
        /* Prefer structured fields; pin defaults only override values. */
        const live = {
          ...f,
          initValue: pinExpr(ir, node, 'init') || f.initValue,
          condRight: pinExpr(ir, node, 'cond') || f.condRight,
          stepOp: (() => {
            const s = pinExpr(ir, node, 'step');
            if (s === '++' || s === '--') return s;
            if (s) { f.stepValue = s; return f.stepOp.includes('=') ? f.stepOp : '+='; }
            return f.stepOp;
          })()
        };
        if (pinExpr(ir, node, 'step') === '++' || pinExpr(ir, node, 'step') === '--') live.stepValue = '';
        open = `    ~[ ${forInitText(live)} ]~[ ${forCondText(live)} ]~[ ${forStepText(live)} ]~>`;
      } else if (node.loopKind === 'foreach') {
        const coll = pinExpr(ir, node, 'collection') || 'xs';
        const item = node.itemName || 'x';
        const head = node.indexName ? `${node.indexName}, ${item} : ${coll}` : `${item} : ${coll}`;
        open = `    ~[ ${head} ]~>`;
      } else {
        open = `    ~[ ${pinExpr(ir, node, 'cond') || node.condExpr || 'true'} ]~>`;
      }
      if (bodyLines.length <= 1 && node.loopKind !== 'for') {
        const one = bodyLines[0] ? bodyLines[0].trim() : '-> Print';
        return `${open} ${one}`;
      }
      return [open, ...bodyLines, '    end'].join('\n');
    }
    if (node.kind === 'try') {
      const emitBody = ids => (ids || []).map(id => {
        const n = findNode(ir, id)?.node;
        if (!n) return null;
        const line = emitLineFor(ir, n, skipCallIds);
        return line ? line.replace(/^\s{4}/, '        ') : null;
      }).filter(Boolean);
      const head = node.resultBind
        ? `    ${node.resultBind} := try${node.resultType ? ` ${node.resultType}` : ''}`
        : '    try';
      const lines = [head, ...emitBody(node.body)];
      if ((node.catchBody || []).length || node.catchName) {
        lines.push(`    catch ${node.catchName || 'msg'}`);
        lines.push(...emitBody(node.catchBody));
      }
      if ((node.finallyBody || []).length) {
        lines.push('    finally');
        lines.push(...emitBody(node.finallyBody));
      }
      lines.push('    end');
      return lines.join('\n');
    }
    if (node.kind === 'stmt') {
      return `    ${node.expr || titleOf(node.kind)}`;
    }
    return null;
  }

  function emitSource(ir) {
    if (!ir.frames.length) return {ok: true, text: ''};
    const parts = [];
    for (const frame of ir.frames) {
      const header = `node ${frame.name}${formatPorts(frame.ports, 'in')}${formatPorts(frame.ports, 'out')}`;
      const lines = [header];
      const skipCallIds = new Set();
      const ordered = execOrderOf(frame, ir);
      /* Pre-mark calls that only feed binds so order walk can skip them cleanly. */
      for (const node of ordered) {
        if (node.kind !== 'bind') continue;
        const edge = dataInEdge(ir, node.id);
        const src = edge ? findPin(ir, edge.from)?.node : null;
        if (src && src.kind === 'call') skipCallIds.add(src.id);
      }
      for (const node of ordered) {
        const line = emitLineFor(ir, node, skipCallIds);
        if (line != null) lines.push(line);
      }
      lines.push('end');
      parts.push(lines.join('\n'));
    }
    return {ok: true, text: `${parts.join('\n\n')}\n`};
  }

  function emitDeleteNodes(source, ir, nodeIds) {
    const next = {
      ...ir,
      frames: ir.frames.map(f => ({
        ...f,
        children: f.children.filter(c => !nodeIds.includes(c.id)),
        execOrder: (f.execOrder || []).filter(id => !nodeIds.includes(id))
      })),
      edges: ir.edges.filter(e => !nodeIds.includes(e.fromNode) && !nodeIds.includes(e.toNode))
    };
    return emitSource(next);
  }

  function emitReorder(source, ir, frameId, orderedIds) {
    const frames = ir.frames.map(f => {
      if (f.id !== frameId) return f;
      return {...f, execOrder: orderedIds.slice()};
    });
    const edges = ir.edges.filter(e => e.kind !== 'exec' || !frames.find(f => f.id === frameId)?.children.some(c => c.id === e.fromNode || c.id === e.toNode));
    const frame = frames.find(f => f.id === frameId);
      for (let i = 1; i < orderedIds.length; i++) {
      const fromNode = frame.children.find(c => c.id === orderedIds[i - 1]);
      edges.push({
        id: `exec:${orderedIds[i - 1]}->${orderedIds[i]}`,
        kind: 'exec',
        from: primaryExecOutId(fromNode) || `${orderedIds[i - 1]}:execOut`,
        to: `${orderedIds[i]}:execIn`,
        fromNode: orderedIds[i - 1],
        toNode: orderedIds[i]
      });
    }
    return emitSource({...ir, frames, edges});
  }

  function emitRetarget(source, ir, nodeId, newTarget) {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(newTarget || '')) return {ok: false, reason: 'target must be an identifier'};
    const decls = ir.decls || buildDecls(ir.frames);
    const frames = ir.frames.map(f => ({
      ...f,
      children: f.children.map(c => {
        if (c.id !== nodeId) return c;
        const next = {...c, target: newTarget, title: isSinkName(newTarget) ? newTarget : c.title};
        if (next.kind === 'call') applyCallArity(next, decls);
        else if (next.kind === 'print') {
          const kept = (c.pins || []).filter(p => p.role === 'dataIn').map(p => [p.name, p.default]);
          next.pins = makePins('print', next.id);
          for (const [name, def] of kept) {
            if (def == null || def === '') continue;
            const pin = next.pins.find(p => p.name === name && p.role === 'dataIn');
            if (pin) pin.default = def;
          }
          next.label = fieldSummary(next);
        } else next.label = fieldSummary(next);
        return next;
      })
    }));
    return emitSource({...ir, frames, decls});
  }

  function emitSetWireLeft(source, ir, nodeId, leftName) {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(leftName || '')) return {ok: false, reason: 'left must be a name'};
    const hit = findNode(ir, nodeId);
    if (!hit || (hit.node.kind !== 'print' && hit.node.kind !== 'call' && hit.node.kind !== 'sink')) {
      return {ok: false, reason: 'not a wire node'};
    }
    /* Compact: set the data-in pin default to the name instead of littering a Get. */
    const frames = ir.frames.map(f => {
      if (f.id !== hit.frame.id) return f;
      return {
        ...f,
        children: f.children.map(c => {
          if (c.id !== nodeId) return c;
          const next = {...c, pins: (c.pins || []).map(p => ({...p}))};
          const pin = next.pins.find(p => p.role === 'dataIn') || next.pins.find(p => p.role === 'cond');
          if (pin) pin.default = leftName;
          return next;
        })
      };
    });
    const edges = ir.edges.filter(e => !(e.kind === 'data' && e.toNode === nodeId));
    return emitSource({...ir, frames, edges});
  }

  function canConnect(fromPin, toPin) {
    if (!fromPin || !toPin) return {ok: false, reason: 'missing pin'};
    if (fromPin.id === toPin.id) return {ok: false, reason: 'same pin'};
    if (isExecRole(fromPin.role) && isExecRole(toPin.role)) {
      if (fromPin.role === 'execOut' && toPin.role === 'execIn') return {ok: true, kind: 'exec'};
      return {ok: false, reason: 'exec must be execOut → execIn'};
    }
    if (isDataRole(fromPin.role) && isDataRole(toPin.role)) {
      if ((fromPin.role === 'dataOut') && (toPin.role === 'dataIn' || toPin.role === 'cond')) return {ok: true, kind: 'data'};
      return {ok: false, reason: 'data must be dataOut → dataIn'};
    }
    return {ok: false, reason: 'exec and data pins do not connect'};
  }

  function connectPins(ir, fromPinId, toPinId) {
    const from = findPin(ir, fromPinId);
    const to = findPin(ir, toPinId);
    if (!from || !to) return {ok: false, reason: 'unknown pin'};
    if (from.frame.id !== to.frame.id) return {ok: false, reason: 'connect within the same node frame'};
    const rule = canConnect(from.pin, to.pin);
    if (!rule.ok) return rule;

    let edges = ir.edges.slice();
    let frames = ir.frames;

    if (rule.kind === 'exec') {
      const frame = from.frame;
      const fromId = from.node.id;
      const toId = to.node.id;
      if (fromId === toId) return {ok: false, reason: 'same node'};

      /* Branch true/else: wire that specific exec out (authorable then/else). */
      if (from.pin.name === 'true' || from.pin.name === 'else') {
        edges = edges.filter(e => !(e.kind === 'exec' && e.from === fromPinId));
        edges.push({
          id: `exec:${fromPinId}->${toPinId}`,
          kind: 'exec',
          from: fromPinId,
          to: toPinId,
          fromNode: fromId,
          toNode: toId,
          branch: from.pin.name
        });
        if (from.pin.name === 'else') {
          const ordered = execOrderOf(frame, ir).map(n => n.id).filter(id => id !== toId);
          const at = ordered.indexOf(fromId);
          if (at >= 0) ordered.splice(at + 1, 0, toId);
          else ordered.push(fromId, toId);
          frames = ir.frames.map(f => f.id === frame.id ? {...f, execOrder: ordered} : f);
          /* Rebuild linear else-chain edges among execOrder; keep true-branch edges. */
          const keepTrue = edges.filter(e => e.kind === 'exec' && String(e.from).endsWith(':true'));
          edges = edges.filter(e => e.kind !== 'exec' || !frame.children.some(c => c.id === e.fromNode || c.id === e.toNode));
          edges = edges.concat(keepTrue);
          const orderNodes = ordered.map(id => frame.children.find(c => c.id === id)).filter(Boolean);
          for (let i = 1; i < orderNodes.length; i++) {
            edges.push({
              id: `exec:${orderNodes[i - 1].id}->${orderNodes[i].id}`,
              kind: 'exec',
              from: primaryExecOutId(orderNodes[i - 1]),
              to: `${orderNodes[i].id}:execIn`,
              fromNode: orderNodes[i - 1].id,
              toNode: orderNodes[i].id
            });
          }
        } else {
          const sink = findNode(ir, toId)?.node;
          if (sink) sink.branchOnly = true;
        }
        return emitSource({...ir, frames, edges});
      }

      const ordered = execOrderOf(frame, ir).map(n => n.id);
      const next = ordered.filter(id => id !== fromId);
      const at = next.indexOf(toId);
      if (at < 0) next.push(fromId);
      else next.splice(at, 0, fromId);
      frames = ir.frames.map(f => f.id === frame.id ? {...f, execOrder: next} : f);
      const keepTrue = edges.filter(e => e.kind === 'exec' && String(e.from).endsWith(':true'));
      edges = edges.filter(e => {
        if (e.kind !== 'exec') return true;
        return !frame.children.some(c => c.id === e.fromNode || c.id === e.toNode);
      }).concat(keepTrue);
      for (let i = 1; i < next.length; i++) {
        const fn = frame.children.find(c => c.id === next[i - 1]);
        edges.push({
          id: `exec:${next[i - 1]}->${next[i]}`,
          kind: 'exec',
          from: primaryExecOutId(fn) || `${next[i - 1]}:execOut`,
          to: `${next[i]}:execIn`,
          fromNode: next[i - 1],
          toNode: next[i]
        });
      }
    } else {
      edges = edges.filter(e => !(e.kind === 'data' && e.to === toPinId));
      clearPinDefault(to.pin);
      edges.push({
        id: `data:${fromPinId}->${toPinId}`,
        kind: 'data',
        from: fromPinId,
        to: toPinId,
        fromNode: from.node.id,
        toNode: to.node.id
      });
    }

    return emitSource({...ir, frames, edges});
  }

  /* ------------------------------------------------------------------ measure / layout */

  function dataPinList(node) {
    return (node.pins || []).filter(p => !isExecRole(p.role));
  }

  /** Row index within the same side (ins together, outs together) so Call.r ↔ Bind.value share a Y. */
  function dataPinRowIndex(node, pin) {
    if (!node || !pin) return 0;
    const side = (pin.role === 'dataOut')
      ? (node.pins || []).filter(p => p.role === 'dataOut')
      : (node.pins || []).filter(p => p.role === 'dataIn' || p.role === 'cond');
    const i = side.findIndex(p => p.id === pin.id);
    return i < 0 ? 0 : i;
  }

  function fieldBand(node) {
    return fieldSummary(node) ? FIELD_H : 10;
  }

  function namedExecOuts(node) {
    if (node.kind === 'guard') {
      /* Else sits in the pin band under True (title). */
      return (node.pins || []).filter(p => p.role === 'execOut' && p.name === 'else');
    }
    /* Region Loop/Try/Catch enter the nested body — not header-right pin rows. */
    return (node.pins || []).filter(p =>
      p.role === 'execOut' && p.name !== 'then' && p.name !== 'else' && p.name !== 'exec' && !isRegionEntryExec(p)
    );
  }

  function regionHeaderH(node) {
    if (!node) return TITLE_H + 10;
    const inRows = (node.pins || []).filter(p => p.role === 'dataIn' || p.role === 'cond').length;
    const outRows = (node.pins || []).filter(p => p.role === 'dataOut' && p.name !== 'Error').length;
    const dataRows = Math.max(1, inRows, outRows);
    const forRow = pinRowH(node);
    const guardExtra = node.kind === 'guard' ? ROW_H : 0;
    return TITLE_H + fieldBand(node) + dataRows * forRow + CONTENT_BOTTOM + guardExtra;
  }

  function forChipTexts(node, pin) {
    const f = node.forFields;
    if (!f || !pin) return [];
    if (pin.name === 'Init') return [f.initName || 'i', String(pin.default != null && pin.default !== '' ? pin.default : f.initValue)];
    if (pin.name === 'Cond') return [f.condLeft || 'i', f.condOp || '<', String(pin.default != null && pin.default !== '' ? pin.default : f.condRight)];
    if (pin.name === 'Step') {
      const op = pin.default != null && pin.default !== '' ? String(pin.default) : f.stepOp;
      if (op === '++' || op === '--') return [`${f.stepName || 'i'}${op}`];
      return [f.stepName || 'i', op];
    }
    return [];
  }

  function measureNode(node) {
    if (node.kind === 'port') {
      const inRows = (node.pins || []).filter(p => p.role === 'dataIn' || p.role === 'cond').length;
      const outRows = (node.pins || []).filter(p => p.role === 'dataOut').length;
      const rows = Math.max(inRows, outRows);
      const name = node.name || 'port';
      let contentW = NODE_PAD_X * 2 + textWidth(name, 'title') + 24;
      for (const p of node.pins || []) {
        if (p.role !== 'dataIn' && p.role !== 'dataOut' && p.role !== 'cond') continue;
        const label = pinLabelText(node, p);
        contentW = Math.max(contentW, (PIN_R + PIN_TEXT_GAP) * 2 + textWidth(label, 'mono') + 8);
      }
      const w = Math.min(NODE_MAX_W, Math.max(118, contentW));
      const body = rows > 0 ? rows * ROW_H + CONTENT_BOTTOM : CONTENT_BOTTOM;
      return {w, h: TITLE_H + fieldBand(node) + body};
    }
    /* Bare Exit/Raise: title strip only — never a dangling value row. */
    if (node.bareSink) {
      const t = node.title || titleOf(node.kind);
      return {w: Math.max(112, TITLE_INSET * 2 + textWidth(t, 'title') + 8), h: TITLE_H + 6};
    }
    const inRows = (node.pins || []).filter(p => p.role === 'dataIn' || p.role === 'cond').length;
    const outRows = (node.pins || []).filter(p => p.role === 'dataOut').length;
    const execRows = namedExecOuts(node).length;
    /* Ins and outs share rows (left/right); height follows the taller side. */
    const rows = Math.max(1, inRows, outRows, execRows);
    const field = fieldSummary(node);
    const title = `${node.isRegion ? '▾ ' : ''}${node.title || titleOf(node.kind)}`;
    /* Title clears outboard exec tips on both borders (bold + tracking). */
    let contentW = textWidth(title, 'title') + TITLE_INSET * 2;
    if (field) contentW = Math.max(contentW, textWidth(field, 'mono') + NODE_PAD_X * 2 + 8);
    const sideInset = PIN_R + PIN_TEXT_GAP;
    const armCol = branchArmColumnW();
    if (node.kind === 'loop' && node.loopKind === 'for' && node.forFields) {
      for (const p of dataPinList(node)) {
        const chips = forChipTexts(node, p);
        const slotW = textWidth(String(p.name || '').toUpperCase(), 'ui') + 4;
        const chipsW = chips.reduce((acc, c) => acc + Math.max(24, textWidth(c, 'mono') + 14) + 4, 0);
        /* Slot sits above chips — width is max(slot, chip row) past left inset. */
        contentW = Math.max(contentW, sideInset + Math.max(slotW, chipsW) + sideInset);
      }
    } else if (node.kind !== 'guard') {
      for (const p of dataPinList(node)) {
        const label = pinLabelText(node, p);
        /* Both side insets: pin-clear + text + pin-clear (+ pad). */
        contentW = Math.max(contentW, sideInset * 2 + textWidth(label, 'mono') + 8);
      }
    }
    const guardBoost = node.kind === 'guard' ? 12 : 0;
    if (node.kind === 'guard') {
      const condDef = pinDefault(node, 'cond') || '';
      const chipW = condDef
        ? Math.max(32, textWidth(condDef, 'mono') + 16)
        : 0;
      const slotW = textWidth('COND', 'ui') + 4;
      const leftBlock = Math.max(slotW, chipW);
      /*
       * Cond chip + ARM_GUTTER + True/False column — additive, not max().
       * Cond must never invade the exec-arm label gutter.
       */
      contentW = Math.max(
        contentW,
        sideInset + leftBlock + (leftBlock ? ARM_GUTTER : 0) + armCol
      );
      contentW = Math.max(contentW, 260);
    }
    /* Named exec-out labels on the right (Completed, etc.). */
    for (const p of namedExecOuts(node)) {
      const lab = p.name || '';
      if (!lab) continue;
      contentW = Math.max(contentW, TITLE_INSET + textWidth(lab, 'mono') + EXEC_TRI + LABEL_GAP + sideInset);
    }
    const labelW = Math.min(NODE_MAX_W, Math.max(NODE_MIN_W, contentW));
    const forRow = pinRowH(node);
    /* Expanded region size comes from autoLayout; measure is the title/header band. */
    return {w: labelW, h: TITLE_H + fieldBand(node) + rows * forRow + CONTENT_BOTTOM + guardBoost};
  }

  /** Depth of a pure-data node in the feeder DAG (0 = leaf producer). */
  function dataDepth(ir, nodeId, memo = new Map(), stack = new Set()) {
    if (memo.has(nodeId)) return memo.get(nodeId);
    if (stack.has(nodeId)) return 0;
    stack.add(nodeId);
    let depth = 0;
    for (const e of ir.edges) {
      if (e.kind !== 'data' || e.toNode !== nodeId) continue;
      const src = findNode(ir, e.fromNode)?.node;
      if (!src || hasExec(src.kind)) continue;
      depth = Math.max(depth, dataDepth(ir, src.id, memo, stack) + 1);
    }
    stack.delete(nodeId);
    memo.set(nodeId, depth);
    return depth;
  }

  function collectFeeders(ir, nodeId, placed) {
    const out = [];
    const visit = id => {
      for (const e of ir.edges) {
        if (e.kind !== 'data' || e.toNode !== id) continue;
        const src = findNode(ir, e.fromNode)?.node;
        /* Ports stay on In/Out rails — never treat them as column feeders. */
        if (!src || src.kind === 'port' || hasExec(src.kind) || placed.has(src.id)) continue;
        placed.add(src.id);
        visit(src.id);
        out.push(src);
      }
    };
    visit(nodeId);
    return out;
  }

  /**
   * Unreal-style Auto-sort:
   * - Exec spine left→right (nearly horizontal wires; no U-turns)
   * - Data feeders LEFT of each exec (L→R into dataIns), not stacked on top
   * - Branch True sink RIGHT of Branch (flat True → Exit)
   * - In left / Out right; frame hugs content
   */
  function autoLayout(ir) {
    const positions = {};
    let frameY = 28;
    const COL_PAD = 24;
    const FEED_EXEC_GAP = 28;
    const TRUE_SINK_GAP = 56;

    for (const frame of ir.frames) {
      const inPorts = frame.ports.filter(p => p.portKind === 'in');
      const outPorts = frame.ports.filter(p => p.portKind === 'out');
      const execNodes = execOrderOf(frame, ir).filter(n => !n.branchOnly && !n.regionBody);
      const branchSinks = frame.children.filter(c => c.branchOnly);
      const placed = new Set();
      /* Reserve In/Out rails so collectFeeders never claims them. */
      for (const p of frame.ports) placed.add(p.id);
      const local = {};
      const memo = new Map();
      const titleBand = 40;

      /* Measure each exec column: feeders LEFT + exec (+ True sink RIGHT) */
      const columns = execNodes.map(child => {
        const feeders = collectFeeders(ir, child.id, placed);
        const depths = feeders.map(f => ({node: f, depth: dataDepth(ir, f.id, memo)}));
        const maxD = depths.reduce((m, d) => Math.max(m, d.depth), -1);
        const layers = [];
        for (let d = 0; d <= maxD; d++) layers.push(depths.filter(x => x.depth === d).map(x => x.node));
        const execSize = measureNode(child);
        const layerSizes = layers.map(layer => layer.map(measureNode));
        const layerWidths = layerSizes.map(sizes => (sizes.length ? Math.max(...sizes.map(s => s.w)) : 0));
        const layerHeights = layerSizes.map(sizes => {
          let h = 0;
          sizes.forEach((s, i) => { h += s.h + (i ? 12 : 0); });
          return h;
        });
        let feederW = 0;
        let feederH = 0;
        if (layers.length) {
          layerSizes.forEach((sizes, li) => {
            const colW = layerWidths[li] || 0;
            const colH = layerHeights[li] || 0;
            feederW += (li ? DATA_COL_GAP : 0) + colW;
            feederH = Math.max(feederH, colH);
          });
        }
        const trueSink = branchSinks.find(s => ir.edges.some(e => e.from === `${child.id}:true` && e.toNode === s.id));
        const sinkSize = trueSink ? measureNode(trueSink) : null;
        const sinkW = sinkSize ? TRUE_SINK_GAP + sinkSize.w : 0;
        const feedGap = feederW ? FEED_EXEC_GAP : 0;
        const colW = Math.max(
          feederW + feedGap + execSize.w + sinkW,
          NODE_MIN_W
        );
        placed.add(child.id);
        if (trueSink) placed.add(trueSink.id);
        return {child, layers, layerSizes, layerWidths, layerHeights, execSize, feederW, feederH, trueSink, sinkSize, colW, feedGap, sinkW};
      });

      const maxFeederH = columns.reduce((m, c) => Math.max(m, c.feederH), 0);
      /* Full feeder stack sits above the spine (Op above Call, not beside it on the exec row). */
      const execY = titleBand + FRAME_PAD + (maxFeederH ? maxFeederH + FEEDER_GAP : 0);

      /* In ports left of spine — title aligned with first body so In.execOut→execIn is flat. */
      let x = FRAME_PAD;
      let maxBottom = execY;
      let maxRight = x;
      if (inPorts.length) {
        let inW = 0;
        let y = execY;
        for (const p of inPorts) {
          const size = measureNode(p);
          local[p.id] = {x, y, w: size.w, h: size.h};
          y += size.h + PORT_GAP;
          inW = Math.max(inW, size.w);
        }
        maxBottom = Math.max(maxBottom, y);
        maxRight = x + inW;
        x = maxRight + COL_GAP;
      }

      /* Exec columns L→R; after a Branch, next spine node aligns with Else pin. */
      let spineY = execY;
      for (const col of columns) {
        const colX = x;
        const nodeY = col.child.kind === 'guard' ? execY : spineY;

        /* Feeders LEFT + ABOVE exec — clear of the spine so False reads Branch→Call, not →Op→Call. */
        let fx = colX;
        const feedTop = col.feederH
          ? nodeY - col.feederH - FEEDER_GAP
          : nodeY;
        col.layers.forEach((layer, li) => {
          if (!layer.length) return;
          const layerW = col.layerWidths[li];
          let fy = feedTop;
          layer.forEach((node, ni) => {
            const size = col.layerSizes[li][ni];
            local[node.id] = {x: fx + (layerW - size.w) / 2, y: fy, w: size.w, h: size.h};
            fy += size.h + 12;
            maxBottom = Math.max(maxBottom, fy);
          });
          fx += layerW + DATA_COL_GAP;
        });

        const execX = colX + (col.feederW ? col.feederW + col.feedGap : 0);
        local[col.child.id] = {
          x: execX,
          y: nodeY,
          w: col.execSize.w,
          h: col.execSize.h
        };

        /* True sink RIGHT of Branch, centered on True pin — clears the False spine below. */
        if (col.trueSink && col.sinkSize) {
          const trueMid = nodeY + TITLE_H / 2;
          const sinkY = Math.max(titleBand + 4, trueMid - col.sinkSize.h / 2);
          const sinkBottom = sinkY + col.sinkSize.h;
          const elseY = nodeY + TITLE_H + fieldBand(col.child) + ROW_H / 2;
          /* Keep Exit body above the False wire so else→next never crosses Exit. */
          const clearY = sinkBottom <= elseY - 6 ? sinkY : Math.max(titleBand + 4, elseY - 6 - col.sinkSize.h);
          local[col.trueSink.id] = {
            x: execX + col.execSize.w + TRUE_SINK_GAP,
            y: clearY,
            w: col.sinkSize.w,
            h: col.sinkSize.h
          };
          maxBottom = Math.max(maxBottom, clearY + col.sinkSize.h, nodeY + col.execSize.h);
          maxRight = Math.max(maxRight, execX + col.execSize.w + TRUE_SINK_GAP + col.sinkSize.w);
        }
        if (col.child.kind === 'guard') {
          /* Next execIn (title mid) lands on the False tip — wire endpoint == pin tip. */
          const falseTipY = nodeY + TITLE_H + fieldBand(col.child) + ROW_H / 2;
          spineY = falseTipY - TITLE_H / 2;
        }

        /* Nested region frame: solid header owns padded body lanes (children clipped inside). */
        if (col.child.isRegion && !col.child.collapsed) {
          const placeLane = (ids, originX, originY) => {
            let bx = originX;
            let laneBottom = originY;
            let laneRight = originX;
            for (const bid of ids || []) {
              const bn = frame.children.find(c => c.id === bid);
              if (!bn || placed.has(bid)) continue;
              const feeders = collectFeeders(ir, bid, placed);
              const depths = feeders.map(f => ({node: f, depth: dataDepth(ir, f.id, memo)}));
              const maxD = depths.reduce((m, d) => Math.max(m, d.depth), -1);
              const layers = [];
              for (let d = 0; d <= maxD; d++) layers.push(depths.filter(x => x.depth === d).map(x => x.node));
              let feederW = 0;
              let feederH = 0;
              const layerSizes = layers.map(layer => layer.map(measureNode));
              const layerWidths = layerSizes.map(sizes => (sizes.length ? Math.max(...sizes.map(s => s.w)) : 0));
              layerSizes.forEach((sizes, li) => {
                const w = layerWidths[li] || 0;
                const h = sizes.reduce((acc, s, i) => acc + s.h + (i ? 10 : 0), 0);
                feederW += (li ? DATA_COL_GAP : 0) + w;
                feederH = Math.max(feederH, h);
              });
              const bs = measureNode(bn);
              const feedGap = feederW ? 20 : 0;
              const blockW = feederW + feedGap + bs.w;
              let fx = bx;
              const feedTop = originY;
              layers.forEach((layer, li) => {
                if (!layer.length) return;
                const layerW = layerWidths[li] || 0;
                let fy = feedTop;
                layer.forEach((node, ni) => {
                  const size = layerSizes[li][ni];
                  local[node.id] = {x: fx + (layerW - size.w) / 2, y: fy, w: size.w, h: size.h};
                  fy += size.h + 10;
                });
                fx += layerW + DATA_COL_GAP;
              });
              const execX0 = bx + (feederW ? feederW + feedGap : 0);
              local[bid] = {x: execX0, y: originY, w: bs.w, h: bs.h};
              placed.add(bid);
              bx += blockW + DATA_COL_GAP;
              laneRight = Math.max(laneRight, bx);
              laneBottom = Math.max(laneBottom, originY + Math.max(bs.h, feederH));
            }
            return {right: laneRight, bottom: laneBottom};
          };

          const regionX = local[col.child.id].x;
          const regionY = local[col.child.id].y;
          const headerH = col.execSize.h;
          /* Body starts clear of the well-edge entry pin — short flat L→R stubs. */
          const BODY_ENTRY_GAP = 72;
          const bodyOriginX = regionX + WELL_INSET + BODY_ENTRY_GAP;
          const bodyOriginY = regionY + headerH + REGION_BODY_PAD;
          let bodyBottom = bodyOriginY;
          let bodyRight = regionX + col.execSize.w;
          let catchEntryY = null;
          let catchErrorY = null;

          if (col.child.kind === 'try') {
            const tryLane = placeLane(col.child.body, bodyOriginX, bodyOriginY);
            const catchY = Math.max(tryLane.bottom, bodyOriginY) + 28;
            /* Catch exec aligns with PrintError.execIn; Error with its value row. */
            catchEntryY = catchY - regionY + TITLE_H / 2;
            catchErrorY = catchY - regionY + TITLE_H + fieldBand({kind: 'print'}) + ROW_H / 2;
            const catchBodyX = regionX + WELL_INSET + BODY_ENTRY_GAP;
            const catchLane = placeLane(col.child.catchBody, catchBodyX, catchY);
            const finY = Math.max(tryLane.bottom, catchLane.bottom) + 24;
            const finLane = placeLane(col.child.finallyBody, bodyOriginX, finY);
            bodyRight = Math.max(tryLane.right, catchLane.right, finLane.right, bodyRight);
            bodyBottom = Math.max(tryLane.bottom, catchLane.bottom, finLane.bottom, bodyOriginY);
          } else {
            const lane = placeLane(col.child.body, bodyOriginX, bodyOriginY);
            bodyRight = Math.max(lane.right, bodyRight);
            bodyBottom = Math.max(lane.bottom, bodyOriginY);
          }

          local[col.child.id].w = Math.max(col.execSize.w + REGION_BODY_PAD, bodyRight - regionX + REGION_BODY_PAD);
          local[col.child.id].h = Math.max(headerH + REGION_BODY_PAD, bodyBottom - regionY + REGION_BODY_PAD);
          local[col.child.id].headerH = headerH;
          if (catchEntryY != null) local[col.child.id].catchEntryY = catchEntryY;
          if (catchErrorY != null) local[col.child.id].catchErrorY = catchErrorY;
          maxBottom = Math.max(maxBottom, regionY + local[col.child.id].h + 8);
          maxRight = Math.max(maxRight, regionX + local[col.child.id].w);
        } else {
          if (col.child.isRegion) {
            local[col.child.id].headerH = col.execSize.h;
          }
          maxBottom = Math.max(maxBottom, nodeY + col.execSize.h);
        }

        maxRight = Math.max(maxRight, colX + col.colW);
        const regionExtent = col.child.isRegion && local[col.child.id]
          ? local[col.child.id].x + local[col.child.id].w
          : colX + col.colW;
        x = Math.max(colX + col.colW, regionExtent) + COL_GAP;
        /* True sink sits past Branch — keep False feeders (Op) clear of Exit so
           Exit|Op never reads as a True→Op exec continuation. */
        if (col.trueSink && local[col.trueSink.id]) {
          const sinkR = local[col.trueSink.id].x + local[col.trueSink.id].w;
          x = Math.max(x, sinkR + COL_GAP + 72);
        }
      }

      /* Leftovers below spine (skip body of collapsed regions) */
      const leftovers = frame.children.filter(c => {
        if (placed.has(c.id)) return false;
        if (c.regionBody && c.parentRegion) {
          const reg = frame.children.find(r => r.id === c.parentRegion);
          if (reg?.collapsed) return false;
        }
        return true;
      });
      if (leftovers.length) {
        let lx = FRAME_PAD;
        let ly = maxBottom + EXEC_GAP;
        for (const node of leftovers) {
          const size = measureNode(node);
          local[node.id] = {x: lx, y: ly, w: size.w, h: size.h};
          lx += size.w + DATA_COL_GAP;
          maxRight = Math.max(maxRight, lx);
          maxBottom = Math.max(maxBottom, ly + size.h);
        }
      }

      /* Out ports sit on the False spine immediately after the Bind that writes them. */
      if (outPorts.length) {
        let stackY = spineY;
        for (const p of outPorts) {
          const size = measureNode(p);
          const writerEdge = ir.edges.find(e => e.kind === 'data' && e.toNode === p.id);
          const writer = writerEdge ? frame.children.find(c => c.id === writerEdge.fromNode) : null;
          const wp = writer ? local[writer.id] : null;
          let ox;
          let oy;
          if (wp) {
            ox = wp.x + wp.w + COL_GAP;
            oy = wp.y;
          } else {
            ox = maxRight + COL_GAP;
            oy = stackY;
            stackY += size.h + PORT_GAP;
          }
          local[p.id] = {x: ox, y: oy, w: size.w, h: size.h};
          maxRight = Math.max(maxRight, ox + size.w);
          maxBottom = Math.max(maxBottom, oy + size.h);
        }
      }

      const width = Math.max(maxRight + FRAME_PAD, FRAME_PAD * 2 + 200);
      const height = Math.max(maxBottom + FRAME_PAD, titleBand + FRAME_PAD * 2 + 72);
      for (const [id, pos] of Object.entries(local)) positions[id] = pos;
      positions[frame.id] = {x: 40, y: frameY, w: width, h: height};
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

  /* ------------------------------------------------------------------ geometry / render */

  function absBox(positions, frame, id) {
    const fp = positions[frame.id];
    const lp = positions[id];
    if (!fp || !lp) return null;
    /* Prefer laid-out size so pin anchors match Auto-sort placement (avoids True→Exit back-loops). */
    const w = Number.isFinite(lp.w) ? lp.w : NODE_MIN_W;
    const h = Number.isFinite(lp.h) ? lp.h : 40;
    return {
      x: fp.x + lp.x,
      y: fp.y + lp.y,
      w,
      h,
      headerH: Number.isFinite(lp.headerH) ? lp.headerH : null,
      catchEntryY: Number.isFinite(lp.catchEntryY) ? lp.catchEntryY : null,
      catchErrorY: Number.isFinite(lp.catchErrorY) ? lp.catchErrorY : null
    };
  }

  function pinRowH(node) {
    return (node && node.kind === 'loop' && node.loopKind === 'for') ? ROW_H + 8 : ROW_H;
  }

  /**
   * Wire attachment on chrome. Left edge = dataIn/cond/execIn; right edge = dataOut/execOut;
   * region Loop/Try/Catch + Error sit on the well’s left edge (not mid-body).
   * Data pin Y stays in content so the circle straddles the vertical edge only.
   */
  function pinAnchor(box, pin, index, node) {
    if (!box) return null;
    const band = node ? fieldBand(node) : FIELD_H;
    const rh = pinRowH(node);
    const hdr = box.headerH != null ? box.headerH : (node?.isRegion ? regionHeaderH(node) : box.h);
    const wellLeft = box.x + WELL_INSET;
    const clampY = (y, top, bot) => Math.min(bot, Math.max(top, y));
    const bodyTop = box.y + TITLE_H + band + rh / 2;
    /* Center stays ≥ PIN_R above the bottom border. */
    const bodyBot = box.y + box.h - CONTENT_BOTTOM + rh / 2;
    const dataY = clampY(box.y + TITLE_H + band + index * rh + rh / 2, bodyTop, Math.min(bodyBot, box.y + box.h - PIN_R - 2));

    if (pin.role === 'execIn') {
      /* Tip on left border (= wire); body outside left; points right into the node. */
      return {x: box.x, y: clampY(box.y + TITLE_H / 2, box.y + 8, box.y + Math.min(TITLE_H, box.h) - 8)};
    }
    if (pin.role === 'execOut') {
      /* Nested body entry stays on the well’s left edge. */
      if (node?.isRegion && isRegionEntryExec(pin)) {
        let y = box.y + hdr + REGION_BODY_PAD + TITLE_H / 2;
        if (pin.name === 'Catch' && box.catchEntryY != null) y = box.y + box.catchEntryY;
        const wellBot = box.y + box.h - WELL_INSET - PIN_R;
        return {x: wellLeft, y: clampY(y, box.y + hdr + 4, wellBot)};
      }
      /* Tip on this node’s right border (= wire) — never floating in the inter-node gap. */
      const tipX = box.x + box.w;
      if (node?.kind === 'guard') {
        if (pin.name === 'true') return {x: tipX, y: box.y + TITLE_H / 2};
        if (pin.name === 'else') return {x: tipX, y: dataY};
      }
      if (pin.name === 'then' || pin.name === 'exec' || !pin.name) {
        return {x: tipX, y: box.y + TITLE_H / 2};
      }
      return {x: tipX, y: dataY};
    }
    if (pin.role === 'dataIn' || pin.role === 'cond') return {x: box.x, y: dataY};
    /* Try.Error on the well’s left edge — same row as PrintError.value. */
    if (node?.isRegion && pin.role === 'dataOut' && pin.name === 'Error') {
      const ey = box.catchErrorY != null
        ? box.y + box.catchErrorY
        : (box.catchEntryY != null ? box.y + box.catchEntryY : box.y + hdr + 28);
      const wellBot = box.y + box.h - WELL_INSET - PIN_R;
      return {x: wellLeft, y: clampY(ey, box.y + hdr + 4, wellBot)};
    }
    if (node?.isRegion && pin.role === 'dataOut') {
      return {x: box.x + box.w, y: box.y + TITLE_H / 2};
    }
    return {x: box.x + box.w, y: dataY};
  }

  /** Title glyph bbox (approx) — exec attach must not sit inside it. */
  function titleTextBBox(box, node) {
    const title = `${node?.isRegion ? (node.collapsed ? '▸ ' : '▾ ') : ''}${node?.title || titleOf(node?.kind)}`;
    const x0 = box.x + TITLE_INSET;
    const budget = Math.max(24, box.w - TITLE_INSET * 2);
    const shown = fitText(title, budget, 'title');
    return {
      x: x0,
      y: box.y + 4,
      w: Math.min(budget, textWidth(shown, 'title') + 4),
      h: TITLE_H - 8
    };
  }

  /** Pin label string as rendered (defaults / type / name). */
  function pinLabelText(node, pin) {
    if (!pin) return '';
    const hasDef = pin.default != null && String(pin.default) !== '';
    if (hasDef) return `${pin.name} = ${pin.default}`;
    if (pin.type && pin.type !== 'value' && pin.type !== 'node') return `${pin.name} : ${pin.type}`;
    return pin.name || '';
  }

  /** True when attach point sits on the chrome edge (or well edge for region entry/Error). */
  function pinOnChrome(box, pin, at, node) {
    if (!box || !at) return false;
    const wellLeft = box.x + WELL_INSET;
    const rightBorder = box.x + box.w;
    const onLeft = Math.abs(at.x - box.x) <= 1.5;
    const onRight = Math.abs(at.x - rightBorder) <= 1.5;
    const onWell = Math.abs(at.x - wellLeft) <= 1.5;
    const regionEntry = node?.isRegion && (isRegionEntryExec(pin) || (pin.role === 'dataOut' && pin.name === 'Error'));
    if (regionEntry) return onWell && at.y >= box.y && at.y <= box.y + box.h;
    if (pin.role === 'dataIn' || pin.role === 'cond' || pin.role === 'execIn') {
      return onLeft && at.y >= box.y && at.y <= box.y + box.h;
    }
    return onRight && at.y >= box.y && at.y <= box.y + box.h;
  }

  function auditPinGeometry(ir, positions) {
    const bad = [];
    for (const frame of ir.frames) {
      for (const node of [...frame.ports, ...frame.children]) {
        const box = absBox(positions, frame, node.id);
        if (!box) continue;
        const titleBox = titleTextBBox(box, node);
        for (const pin of node.pins || []) {
          const row = isExecRole(pin.role) ? 0 : dataPinRowIndex(node, pin);
          const at = pinAnchor(box, pin, row, node);
          if (!pinOnChrome(box, pin, at, node)) {
            bad.push({
              id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'off-chrome',
              at, box: {x: box.x, y: box.y, w: box.w, h: box.h}
            });
            continue;
          }
          /* Title-band exec must not land inside the header glyph bbox. */
          const titleBand = pin.role === 'execIn'
            || (pin.role === 'execOut' && (pin.name === 'true' || pin.name === 'then' || pin.name === 'exec' || !pin.name));
          if (titleBand && at.y <= box.y + TITLE_H) {
            if (at.x >= titleBox.x && at.x <= titleBox.x + titleBox.w
              && at.y >= titleBox.y && at.y <= titleBox.y + titleBox.h) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'in-title-text',
                at, titleBox
              });
            }
          }
          /* Data / content pins: circle must clear the bottom border (vertical edge only). */
          const isData = pin.role === 'dataIn' || pin.role === 'dataOut' || pin.role === 'cond'
            || (pin.role === 'execOut' && pin.name === 'else');
          if (isData && !(node?.isRegion && (isRegionEntryExec(pin) || pin.name === 'Error'))) {
            if (at.y + PIN_R > box.y + box.h - 2) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'below-bottom-pad',
                at, box: {x: box.x, y: box.y, w: box.w, h: box.h}
              });
            }
          }
          /* Title-band exec attach must stay left/right of the title glyph inset. */
          if (pin.role === 'execIn' && at.y <= box.y + TITLE_H) {
            if (at.x >= titleBox.x - 0.5) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'exec-into-title',
                at, titleBox
              });
            }
          }
          if (pin.role === 'execOut' && (pin.name === 'true' || pin.name === 'then' || pin.name === 'exec' || !pin.name)
            && at.y <= box.y + TITLE_H) {
            if (at.x <= titleBox.x + titleBox.w + 0.5) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'exec-into-title',
                at, titleBox
              });
            }
          }
        }
        /* Left-side text/chips must sit fully inside the fill past the pin. */
        const minTextX = box.x + PIN_R + PIN_TEXT_GAP;
        if (node.kind === 'guard') {
          const cond = (node.pins || []).find(p => p.role === 'cond');
          if (cond && pinDefault(node, 'cond')) {
            /* Cond chip origin uses fillTextLeft — flag if box too narrow for inset. */
            if (box.w < minTextX - box.x + 40) {
              bad.push({id: node.id, kind: node.kind, pin: 'cond', reason: 'text-inset-narrow', box});
            }
          }
        }
      }
    }
    return bad;
  }

  /**
   * Full text extent audit — title, pin labels, Cond/For chips, True/False arms.
   * Origins AND right/left extents must stay inside the fill (or intentional
   * well-entry labels). Fails if anything would paint past the rounded rect.
   */
  function auditTextInsets(ir, positions) {
    const bad = [];
    const fail = (info) => bad.push(info);
    for (const frame of ir.frames) {
      const fp = positions[frame.id];
      if (fp) {
        const frameBudget = Math.max(24, fp.w - FRAME_LABEL_INSET * 2);
        const frameTitle = fitText(frame.name || '', frameBudget, 'title');
        const fx = fp.x + FRAME_LABEL_INSET;
        const fEnd = fx + textWidth(frameTitle, 'title');
        if (fx < fp.x + FRAME_LABEL_INSET - 0.5
          || fEnd > fp.x + fp.w - FRAME_LABEL_INSET + 0.5
          || FRAME_LABEL_INSET < PIN_TEXT_GAP) {
          fail({
            id: frame.id, kind: 'frame', pin: 'frame-title', reason: 'frame-title-overflow',
            fx, fEnd, box: {x: fp.x, w: fp.w}, text: frameTitle
          });
        }
      }
      for (const node of [...frame.ports, ...frame.children]) {
        const box = absBox(positions, frame, node.id);
        if (!box) continue;
        const fillL = box.x;
        const fillR = box.x + box.w;
        const insetL = fillL + PIN_R + PIN_TEXT_GAP;
        const insetR = fillR - PIN_R - PIN_TEXT_GAP;

        /* Title band — clears outboard exec tips. */
        const caret = node.isRegion ? (node.collapsed ? '▸ ' : '▾ ') : '';
        const titleRaw = `${caret}${node.title || titleOf(node.kind)}`;
        const titleBudget = Math.max(24, box.w - TITLE_INSET * 2);
        const titleShown = fitText(titleRaw, titleBudget, 'title');
        const titleX = fillL + TITLE_INSET;
        const titleEnd = titleX + textWidth(titleShown, 'title');
        if (titleX < fillL + 2 || titleEnd > fillR - TITLE_INSET + 0.5) {
          fail({
            id: node.id, kind: node.kind, pin: 'title', reason: 'title-overflow',
            titleX, titleEnd, fillL, fillR, w: box.w, text: titleShown
          });
        }

        /* Field / subtitle (centered). */
        const field = fieldSummary(node);
        if (field) {
          const fBudget = Math.max(24, box.w - NODE_PAD_X * 2);
          const fShown = fitText(field, fBudget, 'mono');
          const fw = textWidth(fShown, 'mono');
          const fx0 = fillL + box.w / 2 - fw / 2;
          if (fx0 < fillL + NODE_PAD_X - 0.5 || fx0 + fw > fillR - NODE_PAD_X + 0.5) {
            fail({
              id: node.id, kind: node.kind, pin: 'field', reason: 'field-overflow',
              fx0, end: fx0 + fw, fillL, fillR, text: fShown
            });
          }
        }

        const armMetrics = node.kind === 'guard' ? branchArmMetrics(box) : null;

        let extraExec = 0;
        for (const pin of node.pins || []) {
          if (pin.role === 'execOut' && node.kind === 'guard' && (pin.name === 'true' || pin.name === 'else')) {
            const txt = pin.name === 'true' ? 'True' : 'False';
            const tw = textWidth(txt, 'ui');
            const armX = armMetrics.armX;
            if (armX > fillR - PIN_TEXT_GAP + 0.5 || armX - tw < fillL + NODE_PAD_X) {
              fail({
                id: node.id, kind: node.kind, pin: pin.name, reason: 'arm-overflow',
                armX, left: armX - tw, fillL, fillR, text: txt
              });
            }
            continue;
          }
          if (pin.role === 'execOut' && isRegionEntryExec(pin)) {
            if (pin.name === 'Catch') continue;
            const a = pinAnchor(box, pin, 0, node);
            const x = a.x + LABEL_GAP + 4;
            const tw = textWidth(pin.name || '', 'ui');
            /* Entry labels sit in the well — must clear the outer right fill. */
            if (x + tw > fillR - WELL_INSET) {
              fail({
                id: node.id, kind: node.kind, pin: pin.name, reason: 'entry-label-overflow',
                x, end: x + tw, fillR, text: pin.name
              });
            }
            continue;
          }
          if (pin.role === 'execOut' && !(pin.name === 'then' || pin.name === 'exec' || !pin.name || pin.name === 'true' || pin.name === 'else')) {
            const a = pinAnchor(box, pin, extraExec, node);
            const lab = fitText(pin.name || '', 72, 'mono');
            const x = a.x - EXEC_TRI - LABEL_GAP; /* end */
            const tw = textWidth(lab, 'mono');
            if (x > insetR + 0.5 || x - tw < insetL - 0.5) {
              fail({
                id: node.id, kind: node.kind, pin: pin.name, reason: 'exec-label-overflow',
                x, left: x - tw, insetL, insetR, text: lab
              });
            }
            extraExec++;
            continue;
          }
          if (pin.role !== 'dataIn' && pin.role !== 'cond' && pin.role !== 'dataOut') continue;

          const at = pinAnchor(box, pin, dataPinRowIndex(node, pin), node);
          const left = pin.role === 'dataIn' || pin.role === 'cond';
          const errorInto = node.isRegion && pin.name === 'Error' && pin.role === 'dataOut';

          if (errorInto) {
            const x = fillTextLeft(box, at.x);
            const shown = fitText('Error', Math.max(36, Math.min(72, box.w * 0.28)), 'mono');
            const end = x + textWidth(shown, 'mono');
            if (x < fillL + WELL_INSET || end > fillR - WELL_INSET) {
              fail({
                id: node.id, kind: node.kind, pin: 'Error', reason: 'error-label-overflow',
                x, end, fillL, fillR, text: shown
              });
            }
            continue;
          }

          if (left) {
            const x = fillTextLeft(box, at.x);
            if (x < insetL - 0.5 || x < fillL + 0.5) {
              fail({id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'origin-left', x, insetL});
              continue;
            }
            const hasDef = pin.default != null && String(pin.default) !== '';
            if (node.kind === 'loop' && node.loopKind === 'for' && node.forFields) {
              const slot = String(pin.name || '').toUpperCase();
              const slotEnd = x + textWidth(slot, 'ui');
              if (slotEnd > insetR + 0.5) {
                fail({
                  id: node.id, kind: node.kind, pin: pin.name, reason: 'slot-overflow',
                  x, slotEnd, insetR, text: slot
                });
              }
              let cx = x;
              for (const chip of forChipTexts(node, pin)) {
                const rawW = Math.max(24, textWidth(chip, 'mono') + 14);
                const budget = Math.max(0, insetR - cx);
                const w = Math.min(rawW, Math.max(24, budget));
                const shown = fitText(chip, w - 8, 'mono');
                const used = Math.min(w, Math.max(24, textWidth(shown, 'mono') + 14));
                if (cx + used > insetR + 0.5) {
                  fail({
                    id: node.id, kind: node.kind, pin: pin.name, reason: 'chip-overflow',
                    cx, end: cx + used, insetR, text: shown
                  });
                }
                cx += used + 4;
              }
            } else if (node.kind === 'guard' && pin.role === 'cond' && hasDef) {
              const slotEnd = x + textWidth('COND', 'ui');
              const maxChip = condChipMaxWidth(box, x);
              if (slotEnd > x + maxChip + 0.5) {
                fail({
                  id: node.id, kind: node.kind, pin: 'cond', reason: 'slot-overflow',
                  x, slotEnd, maxChip
                });
              }
              const clipped = fitText(String(pin.default), maxChip - 14, 'mono');
              const w = Math.min(maxChip, Math.max(28, textWidth(clipped, 'mono') + 14));
              const chipEnd = x + w;
              if (chipEnd > x + maxChip + 0.5) {
                fail({
                  id: node.id, kind: node.kind, pin: 'cond', reason: 'cond-chip-overflow',
                  x, end: chipEnd, maxChip, text: clipped
                });
              }
              /* Cond must leave ARM_GUTTER before False/True label column. */
              if (armMetrics && chipEnd + ARM_GUTTER > armMetrics.armLeft + 0.5) {
                fail({
                  id: node.id, kind: node.kind, pin: 'cond', reason: 'cond-arm-collide',
                  chipEnd, armLeft: armMetrics.armLeft, gutter: ARM_GUTTER, text: clipped, w: box.w
                });
              }
            } else {
              const label = pinLabelText(node, pin);
              const shown = fitText(label, Math.max(20, insetR - x), 'mono');
              const end = x + textWidth(shown, 'mono');
              if (x < insetL - 0.5 || end > insetR + 0.5) {
                fail({
                  id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'label-overflow',
                  x, end, insetL, insetR, text: shown, w: box.w
                });
              }
              /* Real padding budget: origin must clear fill by ≥ PIN_TEXT_GAP past pin radius. */
              if (x - fillL < PIN_R + PIN_TEXT_GAP - 0.5) {
                fail({
                  id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'label-cramped',
                  x, fillL, need: PIN_R + PIN_TEXT_GAP, text: shown
                });
              }
            }
          } else {
            const x = fillTextRight(box, at.x);
            if (x > insetR + 0.5 || x > fillR - 0.5) {
              fail({id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'origin-right', x, insetR});
              continue;
            }
            const label = pinLabelText(node, pin);
            const shown = fitText(label, Math.max(20, x - insetL), 'mono');
            const start = x - textWidth(shown, 'mono');
            if (start < insetL - 0.5) {
              fail({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'label-overflow',
                start, x, insetL, text: shown, w: box.w
              });
            }
          }
        }
      }
    }
    return bad;
  }

  /** Bezier handle length — never longer than ~40% of the span (avoids reverse S/U). */
  function routeHandle(dxSpan, kind, prefer) {
    const ideal = prefer != null ? prefer : (kind === 'exec' ? 36 : 28);
    if (dxSpan <= 4) return 0;
    return Math.min(ideal, Math.max(4, dxSpan * 0.38));
  }

  function route(a, b, kind) {
    const dxSpan = Math.abs(b.x - a.x);
    const dySpan = Math.abs(b.y - a.y);
    /* Prefer clean L→R cubics whenever the target sits to the right. */
    if (b.x >= a.x - 2) {
      /* Feeder above → consumer: run right at feeder Y, then drop (before short-stub catch). */
      if (kind === 'data' && a.y + 12 < b.y && dySpan > 28) {
        const midX = a.x + Math.max(18, dxSpan * 0.55);
        return `M ${a.x} ${a.y} L ${midX} ${a.y} C ${midX + 14} ${a.y}, ${b.x - 14} ${b.y}, ${b.x} ${b.y}`;
      }
      /* Consecutive spine neighbors / short stubs: near-horizontal — no under-belly U/J. */
      if (kind === 'data' && dxSpan < 120 && dySpan < 36) {
        const dx = routeHandle(dxSpan, kind, 14);
        return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
      }
      if (dxSpan < 64 || dySpan <= 14) {
        const dx = routeHandle(dxSpan, kind, dySpan <= 14 ? 24 : 18);
        return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
      }
      /* Long data hop: arch ABOVE mid-spine nodes. */
      if (kind === 'data' && dxSpan > 180 && b.y > a.y + 10) {
        const lift = Math.min(64, 24 + dxSpan * 0.06);
        const top = Math.min(a.y, b.y) - lift;
        const dx = routeHandle(dxSpan, kind, 48);
        return `M ${a.x} ${a.y} C ${a.x + dx} ${top}, ${b.x - dx} ${top}, ${b.x} ${b.y}`;
      }
      const dx = routeHandle(dxSpan, kind);
      return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
    }
    /* Last resort for a residual back-edge: step right first, never U-turn through the node. */
    const midX = a.x + Math.max(40, dySpan * 0.3);
    return `M ${a.x} ${a.y} L ${midX} ${a.y} C ${midX + 28} ${a.y}, ${b.x - 28} ${b.y}, ${b.x} ${b.y}`;
  }

  /**
   * Fold-back audit: target left of source (meaningful reverse-X), or Bezier handles
   * that reverse inside a short L→R span (visual U/S bends).
   */
  function foldBackEdges(ir, positions) {
    const bad = [];
    for (const e of ir.edges) {
      const from = findPin(ir, e.from);
      const to = findPin(ir, e.to);
      if (!from || !to) continue;
      const fb = absBox(positions, from.frame, from.node.id);
      const tb = absBox(positions, to.frame, to.node.id);
      if (!fb || !tb) continue;
      const fi = isExecRole(from.pin.role) ? 0 : dataPinRowIndex(from.node, from.pin);
      const ti = isExecRole(to.pin.role) ? 0 : dataPinRowIndex(to.node, to.pin);
      const a = pinAnchor(fb, from.pin, fi, from.node);
      const b = pinAnchor(tb, to.pin, ti, to.node);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      if (dx < -4) {
        bad.push({id: e.id, kind: e.kind, from: from.node.kind, to: to.node.kind, dx, dy, reason: 'reverse-x'});
        continue;
      }
      /* Handles longer than the span fold the cubic back over itself. */
      if (dx >= 0 && dx < 72) {
        const handle = routeHandle(dx, e.kind);
        if (handle * 2 > dx + 0.5) {
          bad.push({
            id: e.id, kind: e.kind, from: from.node.kind, to: to.node.kind,
            dx, dy, reason: 'reverse-bezier', handle
          });
        }
      }
    }
    return bad;
  }

  /** Dead exec ends: node with execOut and no outgoing exec, when a wired Out port exists. */
  function deadExecEnds(ir) {
    const bad = [];
    for (const frame of ir.frames) {
      const outPorts = (frame.ports || []).filter(p => p.portKind === 'out');
      if (!outPorts.length) continue;
      for (const node of frame.children) {
        if (!(node.pins || []).some(p => p.role === 'execOut' && (p.name === 'then' || p.name === 'exec' || !p.name))) continue;
        if (node.branchOnly || node.regionBody) continue;
        const hasOut = ir.edges.some(e => e.kind === 'exec' && e.fromNode === node.id);
        if (hasOut) continue;
        /* Only flag when this node feeds an Out (data) — Bind→Out must continue exec. */
        const feedsOut = outPorts.some(p => ir.edges.some(e =>
          e.kind === 'data' && e.fromNode === node.id && e.toNode === p.id
        ));
        if (feedsOut) {
          bad.push({frame: frame.name, id: node.id, kind: node.kind, name: node.name || ''});
        }
      }
    }
    return bad;
  }

  function kindClass(kind) {
    return `bp-node is-${kind}`;
  }

  /** UE-ish type tone key for data pin chrome (concrete CSS, never bare var-only). */
  function pinTypeKey(type) {
    const t = String(type || 'value').trim().toLowerCase();
    if (!t || t === 'value') return 'value';
    if (t === 'bool') return 'bool';
    if (t === 'string' || t === 'char') return 'string';
    if (t === 'node') return 'node';
    if (t === 'exec') return 'exec';
    if (/^(u?int|byte|usize)/.test(t) || /^i\d+$/.test(t) || /^u\d+$/.test(t)) return 'int';
    if (/^float|^f\d+$/.test(t) || t === 'real') return 'float';
    return 'value';
  }

  /** Concrete fill hex — SVG must paint without depending on --accent alone. */
  function pinTypeFill(type, opts = {}) {
    /* Empty chrome only for intentional untyped voids — never for typed/defaulted/wired. */
    if (opts.empty) return '#3d5248';
    const key = pinTypeKey(type);
    if (key === 'bool') return '#e07070';
    if (key === 'string') return '#d07ad0';
    if (key === 'int') return '#5ad6c8';
    if (key === 'float') return '#8fdf6a';
    if (key === 'node') return '#6aa8e0';
    /* Untyped default chip: soft green, never black. Typed defaults already returned above. */
    if (opts.hasDefault) return '#7dcea0';
    return '#3fe3a2';
  }

  function pinTypeStroke(type, opts = {}) {
    if (opts.empty) return '#7a9586';
    const key = pinTypeKey(type);
    /* Type-matched rim — never mint/green stroke on a typed chip (reads as black hole + wrong rim). */
    if (key === 'bool') return '#f2a0a0';
    if (key === 'string') return '#e8b0e8';
    if (key === 'int') return '#a8efe6';
    if (key === 'float') return '#c8f0a8';
    if (key === 'node') return '#a8c8f0';
    if (opts.hasDefault) return '#c8f0d8';
    if (opts.wired) return '#e7fff3';
    return '#0d1813';
  }

  /**
   * UE exec chrome: cream stroke + light cream fill for every exec pin.
   * Never fill=none/transparent on the dark grid (reads as black void).
   * Wired and empty share the same cream — empty must not look dead.
   */
  const EXEC_PIN_FILL = '#ebe3c6';
  const EXEC_PIN_STROKE = '#ebe3c6';
  /* Same cream as live — hollow none shows the black grid as a dead void. */
  const EXEC_PIN_EMPTY_FILL = '#ebe3c6';

  function execPinFill(pin, wired) {
    void pin;
    void wired;
    return EXEC_PIN_FILL;
  }

  function execPinStroke() {
    return EXEC_PIN_STROKE;
  }

  function isNearBlackFill(fill) {
    const s = String(fill || '').trim().toLowerCase();
    /* none/transparent over the dark blueprint body reads as a black void — fail. */
    if (!s || s === 'none' || s === 'transparent' || s === 'black' || s === '#000' || s === '#000000') return true;
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);
    if (!m) return false;
    let hex = m[1];
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const n = parseInt(hex, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    /* Max channel < 0x40 reads as near-black void on the dark blueprint body. */
    return Math.max(r, g, b) < 0x40;
  }

  function wiredPinIds(ir) {
    const set = new Set();
    for (const e of ir.edges || []) {
      if (e.from) set.add(e.from);
      if (e.to) set.add(e.to);
    }
    return set;
  }

  function dataPinClassName(pin, wired) {
    const hasDef = pin.default != null && String(pin.default) !== '';
    const key = pinTypeKey(pin.type);
    const typed = key !== 'value' || (pin.type && pin.type !== 'value');
    const empty = !hasDef && !wired && !typed;
    const parts = ['bp-data-pin', `is-${key}`];
    if (hasDef) parts.push('has-default');
    if (wired) parts.push('is-wired');
    if (empty) parts.push('is-empty');
    return parts.join(' ');
  }

  function dataEdgeClassName(fromPin) {
    const key = pinTypeKey(fromPin?.type);
    return `bp-edge is-data is-${key}`;
  }

  /**
   * Typed or wired data pins must not paint as empty/black void.
   * Empty untyped unconnected may use intentional muted chrome (is-empty).
   * Wired exec arms (True/False) must share the same cream chrome.
   * Frames with an In.execOut must wire it to the first body execIn.
   */
  function auditPinChrome(ir) {
    const wired = wiredPinIds(ir);
    const bad = [];
    for (const frame of ir.frames) {
      for (const node of [...frame.ports, ...frame.children]) {
        for (const pin of node.pins || []) {
          if (pin.role === 'dataIn' || pin.role === 'dataOut' || pin.role === 'cond') {
            const hasDef = pin.default != null && String(pin.default) !== '';
            const isWired = wired.has(pin.id);
            const key = pinTypeKey(pin.type);
            const typed = !!(pin.type && pin.type !== 'value' && pin.type !== 'exec');
            const cls = dataPinClassName(pin, isWired);
            const fill = pinTypeFill(pin.type, {hasDefault: hasDef, empty: cls.includes('is-empty')});
            /* Live typed / wired / defaulted pins: never empty chrome or near-black fill. */
            if ((typed || isWired || hasDef) && cls.includes('is-empty')) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'typed-as-empty',
                type: pin.type, cls, fill
              });
            }
            if ((typed || isWired || hasDef) && isNearBlackFill(fill)) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'black-fill',
                type: pin.type, cls, fill
              });
            }
            const stroke = pinTypeStroke(pin.type, {hasDefault: hasDef, empty: cls.includes('is-empty'), wired: isWired});
            if ((typed || isWired || hasDef) && isNearBlackFill(stroke)) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'black-stroke',
                type: pin.type, cls, stroke
              });
            }
            if (typed && key === 'value' && !/^(value|node)$/i.test(String(pin.type))) {
              bad.push({
                id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'unknown-type-tone',
                type: pin.type, key
              });
            }
            continue;
          }
          if (!isExecRole(pin.role)) continue;
          const isWired = wired.has(pin.id);
          const fill = execPinFill(pin, isWired);
          const stroke = execPinStroke(pin, isWired);
          /* Every exec pin (wired or empty): never near-black / none / transparent fill. */
          if (isNearBlackFill(fill)) {
            bad.push({
              id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'exec-black-fill',
              fill, wired: isWired
            });
          }
          if (isNearBlackFill(stroke)) {
            bad.push({
              id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'exec-black-stroke',
              stroke, wired: isWired
            });
          }
          if (fill !== EXEC_PIN_FILL) {
            bad.push({
              id: node.id, kind: node.kind, pin: pin.name || pin.role, reason: 'exec-fill-not-cream',
              fill, expected: EXEC_PIN_FILL
            });
          }
        }
      }
      /* Wired True/False arms on a Branch must share identical solid cream chrome. */
      for (const node of frame.children) {
        if (node.kind !== 'guard') continue;
        const truePin = (node.pins || []).find(p => p.name === 'true');
        const falsePin = (node.pins || []).find(p => p.name === 'else');
        if (!truePin || !falsePin) continue;
        if (!wired.has(truePin.id) && !wired.has(falsePin.id)) continue;
        const tf = execPinFill(truePin, wired.has(truePin.id));
        const ff = execPinFill(falsePin, wired.has(falsePin.id));
        if (wired.has(truePin.id) && wired.has(falsePin.id) && tf !== ff) {
          bad.push({
            id: node.id, kind: node.kind, pin: 'true/else', reason: 'exec-chrome-mismatch',
            trueFill: tf, falseFill: ff
          });
        }
        if (wired.has(falsePin.id) && isNearBlackFill(ff)) {
          bad.push({
            id: node.id, kind: node.kind, pin: 'else', reason: 'exec-black-fill', fill: ff
          });
        }
      }
      /* Missing IR entry exec: In.execOut → first body.execIn. */
      const entry = (frame.ports || []).find(p => p.portKind === 'in'
        && (p.pins || []).some(pin => pin.id === `${p.id}:execOut`));
      if (!entry) continue;
      const first = (frame.execOrder || [])
        .map(id => frame.children.find(c => c.id === id))
        .find(n => n && !n.branchOnly && !n.regionBody);
      if (!first || !(first.pins || []).some(p => p.id === `${first.id}:execIn`)) continue;
      const hasEntry = (ir.edges || []).some(e =>
        e.kind === 'exec' && e.fromNode === entry.id && e.toNode === first.id
      );
      if (!hasEntry) {
        bad.push({
          id: entry.id, kind: 'port', pin: 'execOut', reason: 'missing-entry-exec',
          to: first.id
        });
      }
    }
    /* Pure data nodes must stay data-only — no exec wire into Op/Compare. */
    for (const e of ir.edges || []) {
      if (e.kind !== 'exec') continue;
      const dest = findNode(ir, e.toNode)?.node;
      if (dest && (dest.kind === 'op' || dest.kind === 'compare')) {
        bad.push({
          id: dest.id, kind: dest.kind, pin: 'execIn', reason: 'exec-into-pure',
          from: e.from
        });
      }
      if (dest && (dest.pins || []).some(p => p.role === 'execIn' || p.role === 'execOut')
        && (dest.kind === 'op' || dest.kind === 'compare')) {
        bad.push({
          id: dest.id, kind: dest.kind, pin: 'exec', reason: 'pure-has-exec-pins'
        });
      }
    }
    return bad;
  }

  /**
   * Every IR edge with both endpoints placed must be drawable (anchors exist).
   * Catches missing wires that look “connected in code” but never paint.
   */
  function auditWireCoverage(ir, positions) {
    const bad = [];
    for (const edge of ir.edges || []) {
      const from = findPin(ir, edge.from);
      const to = findPin(ir, edge.to);
      if (!from || !to) {
        bad.push({id: edge.id, kind: edge.kind, reason: 'dangling-endpoint', from: edge.from, to: edge.to});
        continue;
      }
      if (from.frame.id !== to.frame.id) continue;
      const hidden = id => {
        const n = from.frame.children.find(c => c.id === id);
        if (!n?.regionBody || !n.parentRegion) return false;
        const reg = from.frame.children.find(r => r.id === n.parentRegion);
        return !!(reg && reg.collapsed);
      };
      if (hidden(from.node.id) || hidden(to.node.id)) continue;
      const aBox = absBox(positions, from.frame, from.node.id);
      const bBox = absBox(positions, to.frame, to.node.id);
      if (!aBox || !bBox) {
        bad.push({id: edge.id, kind: edge.kind, reason: 'unplaced-endpoint', fromNode: from.node.id, toNode: to.node.id});
        continue;
      }
      const fi = isExecRole(from.pin.role) ? 0 : dataPinRowIndex(from.node, from.pin);
      const ti = isExecRole(to.pin.role) ? 0 : dataPinRowIndex(to.node, to.pin);
      const a = pinAnchor(aBox, from.pin, fi, from.node);
      const b = pinAnchor(bBox, to.pin, ti, to.node);
      if (!a || !b) {
        bad.push({id: edge.id, kind: edge.kind, reason: 'no-anchor', from: edge.from, to: edge.to});
      }
    }
    return bad;
  }

  function renderNode(abs, node, selected, opts = {}) {
    const parts = [];
    const sel = selected.has(node.id) ? ' is-selected' : '';
    const region = node.isRegion ? ' is-region' : '';
    const hdr = abs.headerH != null ? abs.headerH : (node.isRegion ? regionHeaderH(node) : abs.h);
    parts.push(`<g class="${kindClass(node.kind)}${region}${sel}" data-id="${esc(node.id)}" data-kind="node">`);
    parts.push(`<rect class="bp-node-shadow" x="${abs.x + 2}" y="${abs.y + 3}" width="${abs.w}" height="${abs.h}" rx="7"/>`);
    parts.push(`<rect class="bp-node-box" x="${abs.x}" y="${abs.y}" width="${abs.w}" height="${abs.h}" rx="7"/>`);
    if (node.isRegion && !node.collapsed && abs.h > hdr + 4) {
      const wellY = abs.y + hdr;
      const wellH = Math.max(0, abs.h - hdr - 6);
      parts.push(`<rect class="bp-region-well" x="${abs.x + 6}" y="${wellY}" width="${Math.max(0, abs.w - 12)}" height="${wellH}" rx="5"/>`);
      if (node.kind === 'try' && abs.catchEntryY != null) {
        /* Above the Catch exec stub — clear of Error wire and body nodes. */
        const cy = abs.y + abs.catchEntryY - 18;
        parts.push(`<text class="bp-region-section" x="${abs.x + REGION_BODY_PAD + 4}" y="${cy}">Catch</text>`);
      }
    }
    parts.push(`<rect class="bp-node-title" x="${abs.x}" y="${abs.y}" width="${abs.w}" height="${TITLE_H}" rx="7"/>`);
    parts.push(`<rect class="bp-node-title-flat" x="${abs.x}" y="${abs.y + TITLE_H - 8}" width="${abs.w}" height="8"/>`);
    if (node.isRegion) {
      parts.push(`<rect class="bp-region-header" x="${abs.x}" y="${abs.y + TITLE_H}" width="${abs.w}" height="${Math.max(0, hdr - TITLE_H)}" />`);
    }
    const title = node.title || titleOf(node.kind);
    const caret = node.isRegion ? (node.collapsed ? '▸ ' : '▾ ') : '';
    const titleMax = Math.max(24, abs.w - TITLE_INSET * 2);
    parts.push(`<text class="bp-node-title-text" x="${abs.x + TITLE_INSET}" y="${abs.y + 18}">${esc(fitText(caret + title, titleMax, 'title'))}</text>`);
    const field = fieldSummary(node);
    const band = fieldBand(node);
    /* Selected nodes use the HTML inline editors; skip SVG field text to avoid double chrome. */
    if (field && !selected.has(node.id)) {
      const clipped = fitText(field, Math.max(24, abs.w - NODE_PAD_X * 2), 'mono');
      parts.push(`<text class="bp-node-sub" data-field="1" x="${abs.x + abs.w / 2}" y="${abs.y + TITLE_H + band / 2 + 4}" text-anchor="middle">${esc(clipped)}</text>`);
    }

    const skipForSvgChips = opts.hideForChips || (selected.has(node.id) && node.kind === 'loop' && node.loopKind === 'for');
    let extraExec = 0;
    const execStroke = execPinStroke();
    /**
     * Closed filled triangle path — same fill+stroke for empty and wired.
     * Never stroke-only / open chevron (reads as black hollow on dark grid).
     */
    const execTriangle = (pin, tipX, tipY, bodyX, half, extraCls = '') => {
      const fill = execPinFill(pin, true); /* always solid cream */
      const stroke = execStroke;
      const cls = `bp-exec-pin is-live${extraCls}`;
      const d = `M ${bodyX},${tipY - half} L ${tipX},${tipY} L ${bodyX},${tipY + half} Z`;
      const style = `fill:${fill};stroke:${stroke};stroke-width:2;fill-rule:nonzero`;
      return `<path class="${cls}" data-pin="${esc(pin.id)}" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="2" fill-rule="nonzero" style="${style}"/>`;
    };
    for (const pin of node.pins || []) {
      if (pin.role === 'execIn') {
        const a = pinAnchor(abs, pin, 0, node);
        /* Tip on left border (= wire), body outside left, points right into the node. */
        parts.push(execTriangle(pin, a.x, a.y, a.x - EXEC_TRI, EXEC_HALF));
      } else if (pin.role === 'execOut' && node.kind === 'guard' && (pin.name === 'true' || pin.name === 'else')) {
        const a = pinAnchor(abs, pin, 0, node);
        const isTrue = pin.name === 'true';
        const armCls = isTrue ? ' is-true' : ' is-false';
        /*
         * Two distinct ▶ pips — tip on THIS node’s right border (= wire),
         * body inside. True/False share the exact same closed cream path.
         */
        const {base, armX} = branchArmMetrics(abs);
        parts.push(execTriangle(pin, a.x, a.y, base, BRANCH_PIP_HALF, armCls));
        parts.push(`<text class="bp-branch-arm${armCls}" text-anchor="end" x="${armX}" y="${a.y + 4}">${isTrue ? 'True' : 'False'}</text>`);
      } else if (pin.role === 'execOut' && (pin.name === 'then' || pin.name === 'exec' || !pin.name)) {
        const a = pinAnchor(abs, pin, 0, node);
        /* Tip on right border (= wire), body inside — sits on this node, not in the gap. */
        parts.push(execTriangle(pin, a.x, a.y, a.x - EXEC_TRI, EXEC_HALF));
      } else if (pin.role === 'execOut' && isRegionEntryExec(pin)) {
        const a = pinAnchor(abs, pin, 0, node);
        /* Well entry: tip on well edge, points right into the body. */
        parts.push(execTriangle(pin, a.x + EXEC_TRI, a.y, a.x, EXEC_HALF, ' is-entry'));
        if (pin.name !== 'Catch') {
          parts.push(`<text class="bp-pin-label is-entry" text-anchor="start" x="${a.x + LABEL_GAP + 4}" y="${a.y - 8}">${esc(pin.name)}</text>`);
        }
      } else if (pin.role === 'execOut') {
        const a = pinAnchor(abs, pin, extraExec, node);
        parts.push(execTriangle(pin, a.x, a.y, a.x - EXEC_TRI, EXEC_HALF));
        const lab = fitText(pin.name || '', 72, 'mono');
        parts.push(`<text class="bp-pin-label" text-anchor="end" x="${a.x - EXEC_TRI - LABEL_GAP}" y="${a.y + 3}">${esc(lab)}</text>`);
        extraExec++;
      } else {
        const row = dataPinRowIndex(node, pin);
        const a = pinAnchor(abs, pin, row, node);
        const left = pin.role === 'dataIn' || pin.role === 'cond';
        const hasDef = pin.default != null && String(pin.default) !== '';
        const wired = !!(opts.wiredPins && opts.wiredPins.has(pin.id));
        const pinCls = dataPinClassName(pin, wired);
        const fill = pinTypeFill(pin.type, {hasDefault: hasDef, empty: pinCls.includes('is-empty'), wired});
        const stroke = pinTypeStroke(pin.type, {hasDefault: hasDef, empty: pinCls.includes('is-empty'), wired});
        /* style= locks type fill so Cond never paints as black hole + rim. */
        parts.push(`<circle class="${pinCls}" data-pin="${esc(pin.id)}" data-type="${esc(pin.type || 'value')}" cx="${a.x}" cy="${a.y}" r="${PIN_R}" fill="${fill}" stroke="${stroke}" style="fill:${fill};stroke:${stroke};stroke-width:1.6"/>`);
        /* Text/chips fully inside fill — ≥8px past the inward pin radius. */
        const innerLeft = fillTextLeft(abs, a.x);
        const innerRight = fillTextRight(abs, a.x);
        const insetR = abs.x + abs.w - (PIN_R + PIN_TEXT_GAP);
        const insetL = abs.x + PIN_R + PIN_TEXT_GAP;
        const innerMax = Math.max(20, left ? (insetR - innerLeft) : (innerRight - insetL));
        if (node.kind === 'loop' && node.loopKind === 'for' && node.forFields) {
          if (!skipForSvgChips) {
            parts.push(`<text class="bp-pin-slot" text-anchor="start" x="${innerLeft}" y="${a.y - 9}">${esc(pin.name)}</text>`);
            let cx = innerLeft;
            const chips = forChipTexts(node, pin);
            let budget = Math.max(24, insetR - cx);
            for (const chip of chips) {
              if (budget < 24) break;
              const rawW = Math.max(24, textWidth(chip, 'mono') + 14);
              const w = Math.min(rawW, budget);
              const shown = fitText(chip, w - 8, 'mono');
              const used = Math.min(w, Math.max(24, textWidth(shown, 'mono') + 14));
              parts.push(`<rect class="bp-chip" x="${cx}" y="${a.y - 7}" width="${used}" height="15" rx="3"/>`);
              parts.push(`<text class="bp-chip-text" x="${cx + used / 2}" y="${a.y + 4}" text-anchor="middle">${esc(shown)}</text>`);
              cx += used + 4;
              budget = Math.max(0, insetR - cx);
            }
          }
        } else if (node.kind === 'guard' && pin.role === 'cond' && hasDef && !selected.has(node.id)) {
          parts.push(`<text class="bp-pin-slot" text-anchor="start" x="${innerLeft}" y="${a.y - 9}">Cond</text>`);
          /* Cap chip before True/False arm gutter — never invade exec-arm labels. */
          const maxChip = condChipMaxWidth(abs, innerLeft);
          const clipped = fitText(String(pin.default), maxChip - 14, 'mono');
          const w = Math.min(maxChip, Math.max(28, textWidth(clipped, 'mono') + 14));
          parts.push(`<rect class="bp-chip" x="${innerLeft}" y="${a.y - 7}" width="${w}" height="15" rx="3"/>`);
          parts.push(`<text class="bp-chip-text" x="${innerLeft + w / 2}" y="${a.y + 4}" text-anchor="middle">${esc(clipped)}</text>`);
        } else if (!(node.kind === 'guard' && pin.role === 'cond' && selected.has(node.id))) {
          const label = pinLabelText(node, pin);
          const errorInto = node.isRegion && pin.name === 'Error' && pin.role === 'dataOut';
          if (errorInto) {
            const wellBudget = Math.max(36, Math.min(72, abs.w * 0.28));
            const shown = fitText('Error', wellBudget, 'mono');
            parts.push(`<text class="bp-pin-label" text-anchor="start" x="${fillTextLeft(abs, a.x)}" y="${a.y + 3}">${esc(shown)}</text>`);
          } else {
            const shown = fitText(label, innerMax, 'mono');
            const tx = left ? innerLeft : innerRight;
            parts.push(`<text class="bp-pin-label${hasDef ? ' is-default' : ''}" text-anchor="${left ? 'start' : 'end'}" x="${tx}" y="${a.y + 3}">${esc(shown)}</text>`);
          }
        }
      }
    }
    parts.push('</g>');
    return parts.join('');
  }

  function renderSvg(ir, positions, camera, selected, hoverEdge, draft) {
    const parts = [];
    parts.push(`<defs>
      <filter id="bpSoft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".35"/></filter>
    </defs>`);
    parts.push(`<g class="bp-world" transform="translate(${camera.x} ${camera.y}) scale(${camera.zoom})">`);

    for (const frame of ir.frames) {
      const fp = positions[frame.id] || {x: 0, y: 0, w: 280, h: 140};
      const frameSel = selected.has(frame.id) ? ' is-selected' : '';
      parts.push(`<g class="bp-frame${frameSel}" data-id="${esc(frame.id)}" data-kind="frame">`);
      parts.push(`<rect class="bp-frame-box" x="${fp.x}" y="${fp.y}" width="${fp.w}" height="${fp.h}" rx="10"/>`);
      parts.push(`<rect class="bp-frame-title" x="${fp.x}" y="${fp.y}" width="${fp.w}" height="32" rx="10"/>`);
      parts.push(`<rect class="bp-frame-title-flat" x="${fp.x}" y="${fp.y + 24}" width="${fp.w}" height="8"/>`);
      {
        const frameBudget = Math.max(24, fp.w - FRAME_LABEL_INSET * 2);
        const frameTitle = fitText(frame.name || '', frameBudget, 'title');
        parts.push(`<text class="bp-frame-label" x="${fp.x + FRAME_LABEL_INSET}" y="${fp.y + 21}">${esc(frameTitle)}</text>`);
      }

      const absOf = id => absBox(positions, frame, id);

      const hidden = id => {
        const n = frame.children.find(c => c.id === id);
        if (!n?.regionBody || !n.parentRegion) return false;
        const reg = frame.children.find(r => r.id === n.parentRegion);
        return !!(reg && reg.collapsed);
      };

      /* Clip bodies of expanded regions so owned children stay inside the solid frame. */
      for (const child of frame.children) {
        if (!child.isRegion || child.collapsed) continue;
        const box = absOf(child.id);
        if (!box) continue;
        const hdr = box.headerH != null ? box.headerH : regionHeaderH(child);
        const clipId = `bpclip-${esc(child.id).replace(/[^A-Za-z0-9_-]/g, '_')}`;
        parts.push(`<clipPath id="${clipId}"><rect x="${box.x + 6}" y="${box.y + hdr}" width="${Math.max(0, box.w - 12)}" height="${Math.max(0, box.h - hdr - 6)}" rx="4"/></clipPath>`);
        child._clipId = clipId;
      }

      const edgePath = (edge) => {
        const from = findPin(ir, edge.from);
        const to = findPin(ir, edge.to);
        if (!from || !to) return '';
        if (from.frame.id !== frame.id) return '';
        if (hidden(from.node.id) || hidden(to.node.id)) return '';
        const aBox = absOf(from.node.id);
        const bBox = absOf(to.node.id);
        if (!aBox || !bBox) return '';
        /* Same index rules as hit-test / audit — wire ends == pin tip. */
        const fi = isExecRole(from.pin.role) ? 0 : dataPinRowIndex(from.node, from.pin);
        const ti = isExecRole(to.pin.role) ? 0 : dataPinRowIndex(to.node, to.pin);
        const a = pinAnchor(aBox, from.pin, fi, from.node);
        const b = pinAnchor(bBox, to.pin, ti, to.node);
        if (!a || !b) return '';
        const hot = hoverEdge === edge.id || selected.has(edge.fromNode) || selected.has(edge.toNode);
        if (edge.kind === 'data') {
          const tone = pinTypeKey(from.pin.type);
          const stroke = pinTypeFill(from.pin.type, {});
          return `<path class="${dataEdgeClassName(from.pin)}${hot ? ' is-hot' : ''}" data-edge="${esc(edge.id)}" data-type="${esc(from.pin.type || 'value')}" d="${route(a, b, edge.kind)}" fill="none" stroke="${stroke}"/>`;
        }
        return `<path class="bp-edge is-${edge.kind}${hot ? ' is-hot' : ''}" data-edge="${esc(edge.id)}" d="${route(a, b, edge.kind)}" fill="none"/>`;
      };

      const isIntoRegion = (from, to) => {
        if (!from || !to) return false;
        if (to.node.parentRegion && from.node.id === to.node.parentRegion) return true;
        const fromReg = from.node.regionBody ? from.node.parentRegion : null;
        const toReg = to.node.regionBody ? to.node.parentRegion : null;
        return !!(fromReg && toReg && fromReg === toReg);
      };

      for (const edge of ir.edges) {
        const from = findPin(ir, edge.from);
        const to = findPin(ir, edge.to);
        if (!from || !to) continue;
        /* Region-owned wires paint after the solid frame so they stay visible. */
        if (isIntoRegion(from, to)) continue;
        const path = edgePath(edge);
        if (path) parts.push(path);
      }

      const wiredPins = wiredPinIds(ir);
      const nodeOpts = {wiredPins};
      for (const port of frame.ports) {
        const box = absOf(port.id);
        if (box) parts.push(renderNode(box, port, selected, nodeOpts));
      }
      /* Regions first (solid frames), then free children, then clipped body children. */
      for (const child of frame.children) {
        if (hidden(child.id) || child.regionBody) continue;
        const box = absOf(child.id);
        if (box) parts.push(renderNode(box, child, selected, nodeOpts));
      }
      for (const child of frame.children) {
        if (!child.isRegion || child.collapsed || !child._clipId) continue;
        const bodyKids = frame.children.filter(c => c.parentRegion === child.id && !hidden(c.id));
        const bodyEdges = ir.edges.filter(e => {
          const from = findPin(ir, e.from);
          const to = findPin(ir, e.to);
          if (!from || !to) return false;
          return from.node.parentRegion === child.id && to.node.parentRegion === child.id;
        });
        parts.push(`<g class="bp-region-body" clip-path="url(#${child._clipId})">`);
        for (const edge of bodyEdges) {
          const path = edgePath(edge);
          if (path) parts.push(path);
        }
        for (const kid of bodyKids) {
          const box = absOf(kid.id);
          if (box) parts.push(renderNode(box, kid, selected, nodeOpts));
        }
        parts.push('</g>');
        /* Foreground: Loop/Try/Catch entry + Error → body (above opaque frame fill). */
        const intoEdges = ir.edges.filter(e => {
          const from = findPin(ir, e.from);
          const to = findPin(ir, e.to);
          return from && to && from.node.id === child.id && to.node.parentRegion === child.id;
        });
        for (const edge of intoEdges) {
          const path = edgePath(edge);
          if (path) parts.push(path);
        }
        delete child._clipId;
      }
      parts.push('</g>');
    }

    if (draft && draft.a && draft.b) {
      parts.push(`<path class="bp-edge is-draft is-${draft.kind || 'data'}" d="${route(draft.a, draft.b, draft.kind || 'data')}" fill="none"/>`);
    }

    if (!ir.frames.length) {
      parts.push('<text class="bp-empty" x="28" y="48">Drop nodes from the palette, or write a node … end block in code.</text>');
    } else if (ir.incomplete) {
      parts.push('<text class="bp-warn" x="28" y="22">Blueprint incomplete — unmatched end.</text>');
    }

    parts.push('</g>');
    return parts.join('');
  }

  /* ------------------------------------------------------------------ view */

  function create(host, options = {}) {
    const local = options.local || null;
    const onEmit = typeof options.onEmit === 'function' ? options.onEmit : null;
    const store = loadStore(local);
    host.innerHTML = `
<div class="bp-shell">
  <div class="bp-toolbar" role="toolbar" aria-label="Blueprint">
    <button type="button" class="ide-btn ide-mini" data-bp="autosort" title="Recompute layout">Auto-sort</button>
    <button type="button" class="ide-btn ide-mini" data-bp="snap" aria-pressed="${store.snap}" title="Snap to grid">Snap</button>
    <span class="bp-hint" data-bp="hint"></span>
  </div>
  <div class="bp-body">
    <aside class="bp-palette" data-bp="palette" aria-label="Node palette">
      <div class="bp-palette-title">Palette</div>
      <input type="search" class="bp-palette-search" data-bp="palette-search" placeholder="Search nodes…" aria-label="Filter palette" autocomplete="off" spellcheck="false"/>
      <div class="bp-palette-list" data-bp="palette-list">
        ${PALETTE.filter(p => !p.advanced).map(p => `<button type="button" class="bp-palette-item" data-kind="${p.kind}" data-label="${esc(p.label)}">${p.label}</button>`).join('')}
        <button type="button" class="bp-palette-advanced" data-bp="palette-advanced" aria-pressed="false">Advanced ▸</button>
        ${PALETTE.filter(p => p.advanced).map(p => `<button type="button" class="bp-palette-item is-advanced" data-kind="${p.kind}" data-label="${esc(p.label)}" hidden>${p.label}</button>`).join('')}
      </div>
    </aside>
    <div class="bp-viewport" data-bp="view" tabindex="0" aria-label="Blueprint graph">
      <svg class="bp-svg" data-bp="svg" xmlns="http://www.w3.org/2000/svg"></svg>
      <div class="bp-field-layer" data-bp="fields"></div>
    </div>
  </div>
</div>`;
    const view = host.querySelector('[data-bp="view"]');
    const svg = host.querySelector('[data-bp="svg"]');
    const fieldLayer = host.querySelector('[data-bp="fields"]');
    const hint = host.querySelector('[data-bp="hint"]');
    const snapBtn = host.querySelector('[data-bp="snap"]');

    let path = '';
    let source = '';
    let ir = parse('', '');
    let positions = {};
    let camera = {x: 0, y: 0, zoom: 1};
    let selected = new Set();
    let hoverEdge = null;
    let drag = null;
    let pan = null;
    let link = null;
    let spaceDown = false;
    let suppressSource = false;

    function fileState() {
      if (!store.files[path]) store.files[path] = {positions: {}, camera: {x: 0, y: 0, zoom: 1}, collapsed: {}};
      if (!store.files[path].collapsed) store.files[path].collapsed = {};
      return store.files[path];
    }

    function persist() {
      if (!path) return;
      const st = fileState();
      st.positions = {};
      for (const [id, pos] of Object.entries(positions)) st.positions[id] = {x: pos.x, y: pos.y};
      st.camera = {...camera};
      st.collapsed = st.collapsed || {};
      for (const frame of ir.frames) {
        for (const c of frame.children) {
          if (!c.isRegion) continue;
          if (c.collapsed) st.collapsed[c.id] = true;
          else delete st.collapsed[c.id];
        }
      }
      saveStore(local, store);
    }

    function applyCollapsedFlags() {
      const map = store.files[path]?.collapsed || {};
      for (const frame of ir.frames) {
        for (const c of frame.children) {
          if (c.isRegion) c.collapsed = !!map[c.id];
        }
      }
    }

    function setHint(text) { hint.textContent = text || ''; }

    function applyNodePatch(nodeId, patch) {
      const frames = ir.frames.map(f => ({
        ...f,
        children: f.children.map(c => {
          if (c.id !== nodeId) return c;
          let next = {...c, ...patch};
          if (next.kind === 'call') {
            applyCallArity(next, ir.decls || buildDecls(ir.frames));
          } else {
            next.pins = makePins(next.kind, next.id, {
              name: next.name, type: next.type, target: next.target,
              inputs: next.inputs, outputs: next.outputs, op: next.op
            });
          }
          next.label = fieldSummary(next);
          return next;
        })
      }));
      applyEmit(emitSource({...ir, frames}));
    }

    function syncFieldEditors() {
      fieldLayer.innerHTML = '';
      if (selected.size !== 1) return;
      const id = [...selected][0];
      const hit = findNode(ir, id);
      if (!hit || !hit.node || hit.node.kind === 'port' || hit.node.kind === 'frame') return;
      const node = hit.node;
      const box = absBox(positions, hit.frame, node.id);
      if (!box) return;

      const worldToScreen = (wx, wy) => ({
        x: camera.x + wx * camera.zoom,
        y: camera.y + wy * camera.zoom
      });

      const stopBubble = el => {
        el.addEventListener('pointerdown', e => e.stopPropagation());
        el.addEventListener('keydown', e => e.stopPropagation());
      };

      /* For: chip editors overlaid on pin rows — same chrome as idle SVG chips. */
      if (node.kind === 'loop' && node.loopKind === 'for' && node.forFields) {
        const f = node.forFields;
        const patchFor = (key, value) => {
          const frames = ir.frames.map(fr => ({
            ...fr,
            children: fr.children.map(c => {
              if (c.id !== node.id) return c;
              const next = {...c, forFields: {...(c.forFields || f), [key]: value}};
              applyForPinDefaults(next);
              next.label = fieldSummary(next);
              return next;
            })
          }));
          applyEmit(emitSource({...ir, frames}));
        };
        const chipInput = (key, value, placeholder, isSelect, options) => {
          if (isSelect) {
            const sel = document.createElement('select');
            sel.className = 'bp-chip-input is-select';
            for (const opt of options) {
              const o = document.createElement('option');
              o.value = opt;
              o.textContent = opt;
              if (opt === value) o.selected = true;
              sel.appendChild(o);
            }
            sel.addEventListener('change', () => patchFor(key, sel.value));
            stopBubble(sel);
            return sel;
          }
          const input = document.createElement('input');
          input.type = 'text';
          input.className = 'bp-chip-input';
          input.value = value ?? '';
          input.placeholder = placeholder || key;
          input.addEventListener('change', () => patchFor(key, input.value.trim()));
          stopBubble(input);
          return input;
        };
        dataPinList(node).forEach((pin, index) => {
          const a = pinAnchor(box, pin, dataPinRowIndex(node, pin), node);
          if (!a) return;
          const row = document.createElement('div');
          row.className = 'bp-chip-row';
          const scr = worldToScreen(fillTextLeft(box, a.x), a.y - 10);
          row.style.left = `${scr.x}px`;
          row.style.top = `${scr.y}px`;
          const slot = document.createElement('span');
          slot.className = 'bp-chip-slot';
          slot.textContent = pin.name;
          row.appendChild(slot);
          if (pin.name === 'Init') {
            row.appendChild(chipInput('initName', f.initName, 'name'));
            row.appendChild(chipInput('initValue', f.initValue, '0'));
          } else if (pin.name === 'Cond') {
            row.appendChild(chipInput('condLeft', f.condLeft, 'left'));
            row.appendChild(chipInput('condOp', f.condOp, '', true, ['<', '<=', '>', '>=', '==', '!=']));
            row.appendChild(chipInput('condRight', f.condRight, 'right'));
          } else if (pin.name === 'Step') {
            row.appendChild(chipInput('stepName', f.stepName, 'i'));
            row.appendChild(chipInput('stepOp', f.stepOp, '', true, ['++', '--', '+=', '-=']));
          }
          stopBubble(row);
          fieldLayer.appendChild(row);
        });
        return;
      }

      const left = camera.x + box.x * camera.zoom;
      const top = camera.y + (box.y + TITLE_H + 2) * camera.zoom;
      const width = Math.max(120, box.w * camera.zoom);
      const wrap = document.createElement('div');
      wrap.className = 'bp-inline-fields';
      wrap.style.left = `${left}px`;
      wrap.style.top = `${top}px`;
      wrap.style.width = `${width}px`;
      stopBubble(wrap);

      const addText = (key, value, placeholder) => {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'bp-inline-input';
        input.value = value ?? '';
        input.placeholder = placeholder || key;
        input.dataset.key = key;
        input.addEventListener('change', () => {
          const v = input.value.trim();
          if (key === 'name' || key === 'target') {
            if (!isIdent(v)) { setHint('Name must be an identifier'); hint.dataset.sticky = '1'; return; }
          }
          applyNodePatch(node.id, {[key]: key === 'value' ? input.value : v});
        });
        wrap.appendChild(input);
        return input;
      };
      const addSelect = (key, value, options) => {
        const sel = document.createElement('select');
        sel.className = 'bp-inline-select';
        sel.dataset.key = key;
        for (const opt of options) {
          const o = document.createElement('option');
          o.value = opt;
          o.textContent = opt;
          if (opt === value) o.selected = true;
          sel.appendChild(o);
        }
        sel.addEventListener('change', () => applyNodePatch(node.id, {[key]: sel.value}));
        wrap.appendChild(sel);
        return sel;
      };

      if (node.kind === 'literal') {
        addText('value', node.value, 'value');
        addSelect('type', node.type || 'value', TYPE_CHOICES);
      } else if (node.kind === 'get' || node.kind === 'bind') {
        addText('name', node.name, 'name');
        addSelect('type', node.type || 'value', TYPE_CHOICES);
      } else if (node.kind === 'set') {
        addText('name', node.name, 'name');
      } else if (node.kind === 'call') {
        addText('target', node.target, 'target');
      } else if (node.kind === 'op') {
        addSelect('op', node.op || '+', ['+', '-', '*', '/', '%']);
      } else if (node.kind === 'compare') {
        addSelect('op', node.op || '<=', ['<=', '>=', '==', '!=', '<', '>']);
      } else if (node.kind === 'print') {
        addText('target', node.target || 'Print', 'sink');
      } else if (node.kind === 'loop' && node.loopKind === 'foreach') {
        addText('itemName', node.itemName || 'x', 'item');
      } else if (node.kind === 'guard') {
        /* Cond chip editor sits on the Branch body. */
        const condPin = (node.pins || []).find(p => p.role === 'cond');
        if (condPin && !pinInEdge(ir, node.id, 'cond')) {
          const a = pinAnchor(box, condPin, dataPinRowIndex(node, condPin), node);
          if (a) {
            const row = document.createElement('div');
            row.className = 'bp-chip-row';
            const scr = worldToScreen(fillTextLeft(box, a.x), a.y - 10);
            row.style.left = `${scr.x}px`;
            row.style.top = `${scr.y}px`;
            const slot = document.createElement('span');
            slot.className = 'bp-chip-slot';
            slot.textContent = 'Cond';
            row.appendChild(slot);
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'bp-chip-input is-wide';
            input.value = condPin.default != null ? String(condPin.default) : '';
            input.placeholder = 'n <= 0';
            input.addEventListener('change', () => {
              const frames = ir.frames.map(fr => ({
                ...fr,
                children: fr.children.map(c => {
                  if (c.id !== node.id) return c;
                  const next = {
                    ...c,
                    rawCond: input.value.trim(),
                    pins: (c.pins || []).map(p => p.id === condPin.id ? {...p, default: input.value.trim()} : p)
                  };
                  next.label = fieldSummary(next);
                  return next;
                })
              }));
              applyEmit(emitSource({...ir, frames}));
            });
            stopBubble(input);
            stopBubble(row);
            row.appendChild(input);
            fieldLayer.appendChild(row);
            return;
          }
        }
      }

      const editablePins = (node.pins || []).filter(p => (p.role === 'dataIn' || p.role === 'cond') && !pinInEdge(ir, node.id, p.id.slice(node.id.length + 1)));
      for (const pin of editablePins) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'bp-inline-input bp-pin-default';
        input.value = pin.default != null ? String(pin.default) : '';
        input.placeholder = pin.name || 'pin';
        input.title = `${pin.name} default`;
        input.addEventListener('change', () => {
          const frames = ir.frames.map(fr => ({
            ...fr,
            children: fr.children.map(c => {
              if (c.id !== node.id) return c;
              const next = {...c, pins: (c.pins || []).map(p => p.id === pin.id ? {...p, default: input.value.trim()} : p)};
              next.label = fieldSummary(next);
              return next;
            })
          }));
          applyEmit(emitSource({...ir, frames}));
        });
        wrap.appendChild(input);
      }

      if (!wrap.childNodes.length) return;
      fieldLayer.appendChild(wrap);
    }

    function paint() {
      svg.innerHTML = renderSvg(ir, positions, camera, selected, hoverEdge, link && link.a ? {a: link.a, b: link.b, kind: link.kind} : null);
      syncFieldEditors();
      const n = ir.frames.reduce((s, f) => s + f.children.filter(c => hasExec(c.kind) && !c.branchOnly).length, 0);
      if (!hint.dataset.sticky) setHint(ir.incomplete ? 'Partial graph' : `${ir.frames.length} node · ${n} ops`);
    }

    function refreshFromSource(nextSource, nextPath, forceAuto = false) {
      if (suppressSource) return;
      path = nextPath || path;
      source = nextSource ?? source;
      ir = parse(source, path || 'main.ouro');
      applyCollapsedFlags();
      const saved = forceAuto ? null : (store.files[path]?.positions || null);
      const merged = mergePositions(ir, saved);
      positions = merged.positions;
      if (store.files[path]?.camera) camera = {...store.files[path].camera};
      selected = new Set([...selected].filter(id => findNode(ir, id)));
      if (merged.didAuto) persist();
      hint.dataset.sticky = '';
      paint();
    }

    function applyEmit(result) {
      if (!result.ok) {
        hint.dataset.sticky = '1';
        setHint(result.reason || 'edit not applied');
        return false;
      }
      suppressSource = true;
      source = result.text;
      if (onEmit) onEmit(result.text, path);
      suppressSource = false;
      refreshFromSource(source, path, false);
      hint.dataset.sticky = '';
      setHint('Source updated');
      return true;
    }

    function fitCamera() {
      let maxX = 0;
      let maxY = 0;
      for (const f of ir.frames) {
        const p = positions[f.id];
        if (!p) continue;
        maxX = Math.max(maxX, p.x + p.w);
        maxY = Math.max(maxY, p.y + p.h);
      }
      if (maxX < 1 || maxY < 1) return;
      const rect = view.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;
      const zx = rect.width / (maxX + 64);
      const zy = rect.height / (maxY + 64);
      camera.zoom = Math.min(1.05, Math.max(0.4, Math.min(zx, zy) * 0.9));
      camera.x = 16;
      camera.y = 12;
    }

    function autosort() {
      positions = autoLayout(ir);
      fitCamera();
      persist();
      paint();
    }

    function ensureFrame() {
      if (ir.frames.length) return ir.frames[0];
      const text = `node main\nend\n`;
      applyEmit({ok: true, text});
      return ir.frames[0];
    }

    function addFromPalette(kind) {
      const frame = (() => {
        const selFrame = [...selected].map(id => findNode(ir, id)).find(h => h?.frame)?.frame;
        return selFrame || ensureFrame();
      })();
      if (!frame) return;
      const node = createNode(kind, {filePath: path || 'main.ouro', palette: true});
      if (kind === 'literal') node.value = '"\\n"';
      if (kind === 'get') node.name = 'x';
      if (kind === 'bind') node.name = 'v';
      if (kind === 'set') node.name = 'x';
      if (kind === 'call') {
        node.target = 'Self';
        applyCallArity(node, ir.decls || buildDecls(ir.frames));
      } else {
        node.pins = makePins(kind, node.id, {name: node.name, type: node.type, target: node.target, op: node.op});
      }
      node.label = fieldSummary(node);

      const frames = ir.frames.map(f => {
        if (f.id !== frame.id) return f;
        const execOrder = hasExec(kind) ? [...(f.execOrder || execOrderOf(f, ir).map(n => n.id)), node.id] : (f.execOrder || execOrderOf(f, ir).map(n => n.id));
        return {...f, children: [...f.children, node], execOrder};
      });
      let edges = ir.edges.slice();
      const updated = frames.find(f => f.id === frame.id);
      const order = updated.execOrder || [];
      const keepTrue = edges.filter(e => e.kind === 'exec' && String(e.from).endsWith(':true'));
      edges = edges.filter(e => e.kind !== 'exec' || !updated.children.some(c => c.id === e.fromNode || c.id === e.toNode));
      edges = edges.concat(keepTrue);
      for (let i = 1; i < order.length; i++) {
        const fn = updated.children.find(c => c.id === order[i - 1]);
        edges.push({
          id: `exec:${order[i - 1]}->${order[i]}`,
          kind: 'exec',
          from: primaryExecOutId(fn) || `${order[i - 1]}:execOut`,
          to: `${order[i]}:execIn`,
          fromNode: order[i - 1],
          toNode: order[i]
        });
      }
      const nextIr = {...ir, frames, edges};
      const size = measureNode(node);
      const fp = positions[frame.id] || {x: 48, y: 40, w: 400, h: 200};
      positions[node.id] = {
        x: FRAME_PAD + 40 + (order.length % 5) * 24,
        y: FRAME_PAD + 50 + (order.length % 4) * 24,
        w: size.w,
        h: size.h
      };
      selected = new Set([node.id]);
      applyEmit(emitSource(nextIr));
    }

    function clientToWorld(clientX, clientY) {
      const rect = view.getBoundingClientRect();
      return {x: (clientX - rect.left - camera.x) / camera.zoom, y: (clientY - rect.top - camera.y) / camera.zoom};
    }

    function hit(world) {
      for (const frame of [...ir.frames].reverse()) {
        for (const child of [...frame.children].reverse()) {
          const box = absBox(positions, frame, child.id);
          if (!box) continue;
          for (const pin of child.pins || []) {
            const row = isExecRole(pin.role) ? 0 : dataPinRowIndex(child, pin);
            const a = pinAnchor(box, pin, row, child);
            if (a && Math.hypot(world.x - a.x, world.y - a.y) <= PIN_HIT) return {type: 'pin', frame, node: child, pin, at: a};
          }
          if (world.x >= box.x && world.x <= box.x + box.w && world.y >= box.y && world.y <= box.y + box.h) {
            return {type: 'node', frame, node: child, ox: world.x - box.x, oy: world.y - box.y};
          }
        }
        for (const port of frame.ports) {
          const box = absBox(positions, frame, port.id);
          if (!box) continue;
          for (const pin of port.pins || []) {
            const row = isExecRole(pin.role) ? 0 : dataPinRowIndex(port, pin);
            const a = pinAnchor(box, pin, row, port);
            if (a && Math.hypot(world.x - a.x, world.y - a.y) <= PIN_HIT) return {type: 'pin', frame, node: port, pin, at: a};
          }
          if (world.x >= box.x && world.x <= box.x + box.w && world.y >= box.y && world.y <= box.y + box.h) {
            return {type: 'node', frame, node: port, ox: world.x - box.x, oy: world.y - box.y};
          }
        }
        const fp = positions[frame.id];
        if (fp && world.x >= fp.x && world.x <= fp.x + fp.w && world.y >= fp.y && world.y <= fp.y + 32) {
          return {type: 'frame', frame, ox: world.x - fp.x, oy: world.y - fp.y};
        }
      }
      return null;
    }

    function selectHit(h, additive) {
      if (!h) {
        if (!additive) selected.clear();
        paint();
        return;
      }
      const id = h.node?.id || h.frame?.id;
      if (!additive) selected.clear();
      if (id) {
        if (additive && selected.has(id)) selected.delete(id);
        else selected.add(id);
      }
      paint();
    }

    function tryConnect(fromHit, toHit) {
      if (!fromHit || !toHit || fromHit.type !== 'pin' || toHit.type !== 'pin') return;
      let a = fromHit;
      let b = toHit;
      const forward = canConnect(a.pin, b.pin);
      if (!forward.ok) {
        const swapped = canConnect(b.pin, a.pin);
        if (swapped.ok) { a = toHit; b = fromHit; }
        else {
          hint.dataset.sticky = '1';
          setHint(forward.reason);
          return;
        }
      }
      applyEmit(connectPins(ir, a.pin.id, b.pin.id));
    }

    const paletteList = host.querySelector('[data-bp="palette-list"]');
    const paletteSearch = host.querySelector('[data-bp="palette-search"]');
    const advancedBtn = host.querySelector('[data-bp="palette-advanced"]');
    let showAdvanced = false;
    const paintPalette = q => {
      const items = filterPalette(q, {advanced: showAdvanced || !!String(q || '').trim()});
      const kinds = new Set(items.map(p => p.kind));
      for (const btn of paletteList.querySelectorAll('.bp-palette-item')) {
        const adv = btn.classList.contains('is-advanced');
        btn.hidden = !kinds.has(btn.dataset.kind) || (adv && !showAdvanced && !String(q || '').trim());
      }
      if (advancedBtn) {
        advancedBtn.setAttribute('aria-pressed', showAdvanced ? 'true' : 'false');
        advancedBtn.textContent = showAdvanced ? 'Advanced ▾' : 'Advanced ▸';
      }
      let empty = paletteList.querySelector('.bp-palette-empty');
      if (!items.length) {
        if (!empty) {
          empty = document.createElement('div');
          empty.className = 'bp-palette-empty';
          empty.textContent = 'No matches';
          paletteList.appendChild(empty);
        }
      } else if (empty) {
        empty.remove();
      }
    };
    paletteSearch.addEventListener('input', () => paintPalette(paletteSearch.value));
    paletteSearch.addEventListener('keydown', e => e.stopPropagation());
    if (advancedBtn) {
      advancedBtn.addEventListener('click', () => {
        showAdvanced = !showAdvanced;
        paintPalette(paletteSearch.value);
      });
    }
    paintPalette('');

    host.querySelector('[data-bp="palette"]').addEventListener('click', event => {
      if (event.target.closest('[data-bp="palette-advanced"]')) return;
      const btn = event.target.closest('[data-kind]');
      if (!btn) return;
      addFromPalette(btn.getAttribute('data-kind'));
    });

    view.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      view.focus({preventScroll: true});
      const world = clientToWorld(event.clientX, event.clientY);
      const h = hit(world);
      if (h?.type === 'pin' && !spaceDown) {
        link = {
          from: h, a: h.at, b: {...h.at},
          kind: isExecRole(h.pin.role) ? 'exec' : 'data',
          pointer: event.pointerId
        };
        view.setPointerCapture(event.pointerId);
        event.preventDefault();
        paint();
        return;
      }
      if (h && (h.type === 'node' || h.type === 'frame') && !spaceDown) {
        const id = h.node?.id || h.frame.id;
        if (!(event.shiftKey || event.ctrlKey || event.metaKey) && !selected.has(id)) {
          selected.clear();
          selected.add(id);
        } else if (event.shiftKey || event.ctrlKey || event.metaKey) {
          selectHit(h, true);
        } else if (!selected.has(id)) {
          selected.clear();
          selected.add(id);
        }
        const moving = [...selected];
        drag = {
          pointer: event.pointerId,
          ids: moving,
          origin: world,
          start: Object.fromEntries(moving.map(id0 => {
            const pos = positions[id0];
            return [id0, pos ? {x: pos.x, y: pos.y} : {x: 0, y: 0}];
          }))
        };
        view.setPointerCapture(event.pointerId);
        paint();
        event.preventDefault();
        return;
      }
      if (!h) selectHit(null, false);
      pan = {pointer: event.pointerId, x: event.clientX, y: event.clientY, camX: camera.x, camY: camera.y};
      view.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    view.addEventListener('pointermove', event => {
      const world = clientToWorld(event.clientX, event.clientY);
      if (link && link.pointer === event.pointerId) {
        link.b = world;
        paint();
        return;
      }
      if (drag && drag.pointer === event.pointerId) {
        const dx = world.x - drag.origin.x;
        const dy = world.y - drag.origin.y;
        for (const id of drag.ids) {
          const st = drag.start[id];
          if (!st || !positions[id]) continue;
          positions[id].x = snap(st.x + dx, store.snap);
          positions[id].y = snap(st.y + dy, store.snap);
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
      if (link && link.pointer === event.pointerId) {
        const world = clientToWorld(event.clientX, event.clientY);
        const dest = hit(world);
        if (dest?.type === 'pin') tryConnect(link.from, dest);
        link = null;
        paint();
      }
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

    view.addEventListener('dblclick', event => {
      const world = clientToWorld(event.clientX, event.clientY);
      const h = hit(world);
      if (!h || h.type !== 'node') return;
      if (h.node.kind === 'port') return;
      event.preventDefault();
      /* Region title dblclick toggles collapsed nested body. */
      if (h.node.isRegion) {
        const box = absBox(positions, h.frame, h.node.id);
        if (box && world.y <= box.y + TITLE_H + 4) {
          h.node.collapsed = !h.node.collapsed;
          positions = autoLayout(ir);
          persist();
          selected = new Set([h.node.id]);
          paint();
          setHint(h.node.collapsed ? 'Region collapsed' : 'Region expanded');
          return;
        }
      }
      selected = new Set([h.node.id]);
      paint();
      const input = fieldLayer.querySelector('input, select');
      if (input) input.focus();
    });

    view.addEventListener('keydown', event => {
      if (event.code === 'Space') { spaceDown = true; event.preventDefault(); }
      if (event.key === 'Delete' || event.key === 'Backspace') {
        const ids = [...selected].filter(id => {
          const n = findNode(ir, id)?.node;
          return n && n.kind !== 'frame' && n.kind !== 'port';
        });
        if (!ids.length) return;
        event.preventDefault();
        applyEmit(emitDeleteNodes(source, ir, ids));
        selected.clear();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        selected = new Set(ir.frames.flatMap(f => f.children.map(c => c.id)));
        paint();
      }
    });
    view.addEventListener('keyup', event => { if (event.code === 'Space') spaceDown = false; });

    view.addEventListener('wheel', event => {
      event.preventDefault();
      const rect = view.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;
      const before = 1 / camera.zoom;
      const next = Math.min(2.5, Math.max(0.35, camera.zoom * (event.deltaY < 0 ? 1.1 : 0.91)));
      const wx = (mx - camera.x) * before;
      const wy = (my - camera.y) * before;
      camera.zoom = next;
      camera.x = mx - wx * next;
      camera.y = my - wy * next;
      persist();
      paint();
    }, {passive: false});

    svg.addEventListener('pointermove', event => {
      const edge = event.target.closest?.('[data-edge]');
      const next = edge?.getAttribute('data-edge') || null;
      if (next !== hoverEdge) { hoverEdge = next; paint(); }
    });

    host.querySelector('[data-bp="autosort"]').addEventListener('click', () => autosort());
    snapBtn.addEventListener('click', () => {
      store.snap = !store.snap;
      snapBtn.setAttribute('aria-pressed', String(store.snap));
      saveStore(local, store);
      setHint(store.snap ? 'Snap on' : 'Snap off');
    });

    paint();

    return {
      setSource(nextSource, nextPath) { refreshFromSource(nextSource, nextPath, false); },
      autosort,
      getModeStore: () => store,
      setMode(mode) {
        if (MODES.includes(mode)) { store.mode = mode; saveStore(local, store); }
      },
      getMode: () => store.mode,
      getSplitRatio: () => store.splitRatio,
      setSplitRatio(ratio) {
        store.splitRatio = Math.min(0.8, Math.max(0.2, ratio));
        saveStore(local, store);
      },
      resize() {},
      destroy() { host.innerHTML = ''; }
    };
  }

  root.OURO_PLAYGROUND_BLUEPRINT = {
    STORE_KEY, MODES, PALETTE, TYPE_CHOICES,
    loadStore, saveStore, parse, autoLayout, mergePositions,
    createNode, makePins, canConnect, connectPins, emitSource,
    emitDeleteNodes, emitReorder, emitRetarget, emitSetWireLeft,
    create, measureNode, fieldSummary, execOrderOf, buildDecls,
    applyCallArity, primaryExecOutId, callInPins, filterPalette,
    setPinDefault, pinDefault, pinExpr, forChipTexts, foldCondDefault,
    nodeWireCount, orphanNodes, foldBackEdges, deadExecEnds, renderSvg,
    pinAnchor, dataPinRowIndex, auditPinGeometry, auditTextInsets, fitText, textWidth,
    pinLabelText, absBox, fillTextLeft, fillTextRight,
    branchArmMetrics, condChipMaxWidth, ARM_GUTTER, PIN_TEXT_GAP, FRAME_LABEL_INSET,
    auditPinChrome, auditWireCoverage, wiredPinIds, pinTypeKey, pinTypeFill, pinTypeStroke, dataPinClassName,
    execPinFill, execPinStroke, isNearBlackFill, linkFrameEntryExec, propagatePinTypes, EXEC_PIN_FILL, EXEC_PIN_STROKE, EXEC_PIN_EMPTY_FILL,
    EXEC_TRI, EXEC_HALF, BRANCH_PIP_HALF, BRANCH_PIP_BASE, PIN_R, PIN_HIT
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
