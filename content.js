/* Handbook core helpers and the Overview & Getting Started pages. */
window.OURO_DOCS = (() => {
  const pages = [];
  const examples = window.OURO_EXAMPLES || {};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const C = s => `<code>${esc(s)}</code>`;
  const code = (text, label = 'Ouroboros', language = 'ouro') =>
    `<div class="codeblock"><div class="code-head"><span>${esc(label)}</span><button class="copy-button" aria-label="Copy ${esc(label)} code">Copy code</button></div><pre><code data-language="${language}">${esc(String(text).trim())}</code></pre></div>`;
  const note = (title, text, warning = false) =>
    `<div class="callout ${warning ? 'warning' : ''}"><strong>${title}</strong>${text}</div>`;
  const table = (headers, rows) =>
    `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const NEWB = '<span class="new-badge">NEW</span>';
  const section = (id, title, body, isNew = false) =>
    `<section><h2 id="${id}">${title}${isNew ? NEWB : ''}<a class="section-link" href="#${id}" aria-label="Link to ${esc(title)}">#</a></h2>${body}</section>`;
  const add = (id, group, title, description, sections, extra = {}) => {
    const page = {id, group, title, description, sections, ...extra};
    if (extra.first) pages.unshift(page); else pages.push(page);
  };
  const card = (id, icon, title, text) =>
    `<a class="card" href="#${id}"><span class="card-arrow">↗</span><span class="card-icon">${icon}</span><h3>${title}</h3><p>${text}</p></a>`;
  const li = items => `<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const related = items =>
    `<p class="related">See also: ${items.map(([id, label]) => `<a href="#${id}">${label}</a>`).join(' &middot; ')}</p>`;
  const st = (kind, text) => `<span class="status ${kind}">${text}</span>`;
  const OK = st('ok', 'in Stage 0'), NO = st('no', 'not yet');

  const compBar = () =>
    `<div class="comp-bar"><span>Compare examples with</span><button class="comp-btn" data-lang="cpp">C++</button><button class="comp-btn" data-lang="cs">C#</button><button class="comp-btn" data-lang="py">Python</button><button class="comp-btn" data-lang="all">All 3</button></div>`;

  const ex = (id, caption = '') => {
    const item = examples[id];
    if (!item) return note('Missing example', `Example <code>${esc(id)}</code> not found in examples-data.js.`, true);
    const nodHtml = item.nod
      ? Object.entries(item.nod).map(([fname, src]) => code(src, fname, 'ouro')).join('')
      : '';
    const isErr = Boolean(item.errorCode);
    const outLabel = isErr
      ? `<span>Playground compiler output (${esc(item.errorCode)} at line ${esc(item.errorLine)})</span><span>exit 2</span>`
      : `<span>Playground output (stdout)</span><span>exit ${esc(item.exit)}</span>`;
    const outText = item.output === '' ? '(no stdout)' : item.output;
    return `<div class="ex-card" data-ex-id="${esc(id)}">`
      + `<div class="ex-head"><span class="ex-title">${esc(item.title)}</span><span class="ex-id">${esc(id)}</span></div>`
      + (caption ? `<p class="ex-cap">${caption}</p>` : '')
      + nodHtml
      + code(item.ouro, 'Ouroboros', 'ouro')
      + `<div class="ex-out${isErr ? ' is-err' : ''}"><div class="ex-out-label">${outLabel}</div><pre>${esc(outText)}</pre></div>`
      + `<div class="ex-tabs"><span class="ex-tabs-label">Equivalent:</span>`
      + `<button class="ex-tab" data-lang="cpp">C++</button>`
      + `<button class="ex-tab" data-lang="cs">C#</button>`
      + `<button class="ex-tab" data-lang="py">Python</button>`
      + `<button class="ex-tab" data-lang="all">All</button></div>`
      + `<div class="ex-compare-grid">`
      + `<div class="ex-compare-panel" data-lang="cpp">${code(item.cpp, 'C++', 'cpp')}</div>`
      + `<div class="ex-compare-panel" data-lang="cs">${code(item.cs, 'C#', 'cs')}</div>`
      + `<div class="ex-compare-panel" data-lang="py">${code(item.py, 'Python', 'py')}</div>`
      + `</div></div>`;
  };

  const tokEntry = (anchorId, token, kind, what, syntax, minHtml, realHtml, mistakes, relLinks) =>
    `<div class="tok-entry" id="${esc(anchorId)}">`
    + `<div class="tok-head"><h3>${esc(token)}</h3><span class="tok-kind">${esc(kind)}</span></div>`
    + `<p>${what}</p>`
    + `<div class="tok-label">Syntax</div><pre><code>${esc(syntax)}</code></pre>`
    + `<div class="tok-label">Minimal example</div>${minHtml}`
    + `<div class="tok-label">Realistic example</div>${realHtml}`
    + `<div class="tok-label">Pitfalls</div>${mistakes}`
    + `<div class="tok-label">Related tokens &amp; guides</div>`
    + `<div class="tok-pills">${relLinks.map(([href, lbl]) => `<a class="tok-pill" href="#${href}">${esc(lbl)}</a>`).join('')}</div>`
    + `</div>`;

  const optPair = (id, title, badgeKind, summary, beforeHtml, afterHtml, why) => {
    const cls = badgeKind.replace(/\s+/g, '-');
    return `<div class="opt-pair" id="${esc(id)}">`
      + `<div class="opt-head"><h3>${esc(title)}</h3><span class="opt-badge ${esc(cls)}">${esc(badgeKind)}</span></div>`
      + `<p>${summary}</p>`
      + `<div class="ba-grid">`
      + `<div><div class="ba-col-label">Before</div>${beforeHtml}</div>`
      + `<div><div class="ba-col-label">After</div>${afterHtml}</div>`
      + `</div>`
      + `<p>${why}</p>`
      + `</div>`;
  };

  window.OURO_DOC_HELPERS = {
    pages, esc, C, code, note, table, section, add, card, li, related, st, OK, NO, NEWB,
    compBar, ex, tokEntry, optPair
  };

  add('overview', 'Overview & Getting Started', 'A language built to self-host.', 'Ouroboros is a language of nodes and arrows. Each example on this site shows the output the Playground prints for it, next to the same program in C++, C#, and Python.', [
    section('choose-path', 'Choose your section',
      note('New in Stage 0', 'Print wires, list literals with indexing and editing, for and for-each loops, <code>break</code> and <code>continue</code>, and lists that grow as far as you need are all here now. <a href="#whats-new">See what&#39;s new</a>.')
      + `<div class="cards three">`
      + `${card('quickstart', '01', 'Overview & Getting Started', 'Open the Playground, write your first program, and run it in your browser.')}`
      + `${card('tokens-keywords', 'Aa', 'Token Reference', 'Every keyword, operator, punctuation mark, and literal, with two examples each.')}`
      + `${card('nodes', '◇', 'Language Guide', 'Nodes, bindings, types, wiring, guards, loops, structs, and lists.')}`
      + `${card('api', 'λ', 'Standard Library Reference', 'Print, PrintError and Exit in detail, with a searchable index.')}`
      + `${card('cookbook', '⚙', 'Patterns & Cookbook', 'Short programs that combine several features.')}`
      + `${card('optimization', '⚡', 'Optimization Guide', 'Before-and-after pairs that use less memory, run faster, or read better.')}`
      + `</div>`
      + `<p>Every example can be loaded into the <a href="#playground">Playground</a> and run there. When the Playground reports an error, <a href="#errors">Errors &amp; diagnostics</a> explains the message. Press <kbd>Ctrl K</kbd> to search, <kbd>/</kbd> to filter pages, and <kbd>[</kbd> or <kbd>]</kbd> to move to the previous or next page.</p>`
      + compBar()),
    section('small-program', 'Small syntax, explicit wiring',
      `<p>A statement ends at the end of its line, and a block closes with <code>end</code>. There are no nested calls like <code>Print(total)</code>. Values travel between nodes and builtins along arrows (<code>-&gt;</code>, <code>-&lt;</code>, <code>&lt;-</code>, <code>&gt;-</code>, <code>~&gt;</code>).</p>`
      + ex('overview/shipping-quote')),
    section('mental-model', 'Mental model: nodes and arrows',
      `<p>A program is a graph of nodes. A node is a named piece of computation with optional <code>In[…]</code> and <code>Out[…]</code> ports, and execution starts at <code>node main</code>.</p>`
      + ex('overview/sensor-pipeline')
      + table(['Written as', 'Meaning', 'Guide'], [
        [`${C('node Name … end')}`, 'Computation box (or entry <code>node main</code>)', '<a href="#nodes">Nodes</a>'],
        [`${C('x := …')} / ${C('x =: …')} / ${C('x = …')}`, 'Declare mutable / immutable / reassign', '<a href="#bindings">Bindings</a>'],
        [`${C('value -> Node')}`, 'Single feed-in', '<a href="#wiring">Wiring</a>'],
        [`${C('[a, b] -< Node')}`, 'Fork-in (2+ inputs or multi-item Print)', '<a href="#wiring">Wiring</a>'],
        [`${C('name <- Node')}`, 'Single take-out from zero-arg node', '<a href="#wiring">Wiring</a>'],
        [`${C('Node >- [A, B]')}`, 'Fork-out (2+ declared targets)', '<a href="#wiring">Wiring</a>'],
        [`${C('-[ cond -> N | … ]-')}`, 'Statement guard (multi-branch routing)', '<a href="#guards">Guards</a>'],
        [`${C('~[cond]~> / a..b ~> / xs ~>')}`, 'While, half-open range, and collection loops', '<a href="#loops">Loops</a>']
      ]) + related([['quickstart', 'Your First Program'], ['tokens-keywords', 'Keyword Reference'], ['wiring', 'Wiring & Arrows']]))
  ], {hero: true});

  add('quickstart', 'Overview & Getting Started', 'Your first program', 'Open the Playground, then write and run your first Ouroboros program in your browser.', [
    section('open-playground', 'Open the Playground',
      `<p>All you need is a current browser. Open the <a href="#playground">Playground</a> and enter the access token the site owner gave you. The editor opens with a small program in it: press <strong>Run</strong>, or <kbd>Ctrl</kbd> + <kbd>Enter</kbd>, and the program's output appears under the editor.</p>`
      + note('Every example runs there', 'Each example in this handbook is in the Playground\'s <strong>Open an example</strong> list. Load one, run it, then change it and run it again. Your files stay in the browser between visits, and a program can span several files: see <a href="#playground/pg-workspace">Files and imports</a>.') + compBar()),
    section('hello', 'Your first program',
      `<p>A program starts at <code>node main</code>. Each line inside it is one statement, and <code>-&gt; Print</code> wires a value into the <code>Print</code> builtin, which writes it to the output. Type this program into the Playground and run it:</p>`
      + ex('quickstart/welcome-banner')),
    section('compose', 'Top-level composition wires',
      `<p>Bindings and wires can also sit at file scope, outside any <code>node … end</code> block. Wires written there run after <code>node main</code> finishes. A <code>=</code> at top level must appear above <code>node main</code> (<code>CH1134</code> otherwise).</p>`
      + ex('quickstart/top-level-compose')),
    section('multi-file', 'Multi-file .nod modules',
      `<p>Helper nodes can live in their own <code>.nod</code> files. A <code>.ouro</code> file names the files it uses with <code>Import "File.nod"</code> lines at the very top, before any node (<code>CH1137</code> otherwise). The path is quoted and relative to the file that contains the line. Only imported files are compiled: a <code>.nod</code> file that is not imported is ignored, even in the same folder, and calling one of its nodes is <code>CH2005</code>. A <code>.nod</code> file may import other <code>.nod</code> files, and each file is loaded once, even when several files import it. A missing file is <code>CH2007</code> and a path that is not a relative <code>.nod</code> path is <code>CH2008</code>. The imported files are compiled first, together, so they can call each other, and the <code>.ouro</code> file can call any of them; a <code>.nod</code> node can never call a node of the <code>.ouro</code> file (<code>CH2006</code>), because <code>.nod</code> files are not meant to call <code>.ouro</code> nodes. A <code>.nod</code> file holds only <code>Import</code> lines and nodes: <code>node</code>, <code>struct node</code> and <code>record node</code> declarations, plus comments. A binding, wire, <code>Exit</code> or any other statement at file scope in a <code>.nod</code> file is <code>CH1135</code>, and a node named <code>main</code> there is <code>CH1136</code>: <code>main</code> belongs to the <code>.ouro</code> file.</p>`
      + ex('quickstart/multi-file-nod')
      + related([['nodes', 'Nodes & Programs'], ['tokens-keywords', 'Keywords'], ['errors', 'Errors & diagnostics']]))
  ]);

  add('bootstrap', 'Overview & Getting Started', 'Bootstrap subset', 'The part of the language that Stage 0 supports today.', [
    section('in-subset', 'In the subset', table(['Area', 'Guide'], [
      ['Nodes and <code>node main</code>', '<a href="#nodes">Nodes</a>'],
      ['<code>In</code> / <code>Out</code> ports and <code>.nod</code> siblings', '<a href="#nodes">Nodes</a>'],
      ['Mutable <code>:=</code>, immutable <code>=:</code>, reassign <code>=</code>', '<a href="#bindings">Bindings</a>'],
      ['Fixed set of types, sticky typing', '<a href="#types">Types</a>'],
      ['Arithmetic, <code>**</code>, bitwise, ordinal strings, logic', '<a href="#operators">Operators</a>'],
      ['Arrows <code>-&gt;</code>, <code>-&lt;</code>, <code>&lt;-</code>, <code>&gt;-</code>', '<a href="#wiring">Wiring</a>'],
      ['Guards <code>-[ … ]</code> and <code>-[ … ]-</code>', '<a href="#guards">Guards</a>'],
      ['Loops <code>~[cond]~&gt;</code>, <code>a..b ~&gt;</code>, <code>xs ~&gt;</code>, <code>~&lt;</code>, <code>&lt;~</code>, <code>&gt;~</code>', '<a href="#loops">Loops</a>'],
      ['Mutable <code>struct node</code> and immutable <code>record node</code>', '<a href="#structs">Structs</a>'],
      ['Arrays, typed empties, growable <code>List[]</code>', '<a href="#collections">Collections</a>'],
      ['Print wire <code>-[ expr ]-&gt; Print</code> and guard-assign <code>]-&gt; Print</code>', '<a href="#wiring">Wiring</a> &middot; <a href="#guards">Guards</a>'],
      ['For loops, for-each loops, <code>break</code> and <code>continue</code>', '<a href="#loops">Loops</a>'],
      ['List literals, indexing, <code>Insert</code>, <code>RemoveAt</code>, <code>Contains</code> and <code>Count</code>', '<a href="#collections">Collections</a>'],
      ['Wire chain <code>[a, b] -&lt; Node &gt;- [x, y]</code>', '<a href="#wiring/chain">Wiring</a>'],
      ['<code>Text</code>, <code>Format</code>, casts, <code>Int64.Parse</code> and <code>Int64.TryParse</code>', '<a href="#types/conversions">Types</a>'],
      ['String members, <code>Join</code>, <code>IsDigit</code> and <code>IsLetter</code>', '<a href="#types/strings">Types</a>'],
      ['<code>Args</code>, <code>ReadLine</code>, <code>ReadLines</code>, <code>WriteLines</code> and file nodes', '<a href="#types/io">Types</a>'],
      ['<code>Abs</code>, <code>Min</code>, <code>Max</code>, <code>Clamp</code>, <code>Sqrt</code>, rounding and <code>Pi</code>', '<a href="#types/math">Types</a>'],
      ['Early <code>return</code>', '<a href="#nodes/return">Nodes</a>'],
      ['Node values <code>f := node ... end</code>', '<a href="#nodes/node-values">Nodes</a>'],
      ['<code>enum node</code>', '<a href="#structs/enums">Structs</a>'],
      ['Optional values <code>Int64?</code>, <code>none</code>, <code>??</code> and <code>?.</code>', '<a href="#types/optionals">Types</a>'],
      ['<code>T Result</code> with <code>Ok</code> and <code>Err</code>', '<a href="#types/results">Types</a>'],
      ['List queries, lists of lists, maps and sets', '<a href="#collections/queries">Collections</a>'],
      ['Exit codes <code>code -&gt; Exit</code>', '<a href="#types/exit-codes">Types</a>'],
      ['Reserved names <code>none</code>, <code>Pi</code> and <code>List</code>', '<a href="#bindings/node-names">Bindings</a>'],
      ['<code>try</code> / <code>catch</code> / <code>finally</code> / <code>Raise</code>', '<a href="#types/try-catch">Types</a>'],
      ['<code>ImportNative</code>, <code>Buffer</code> / SIMD, threads and atomics', '<a href="#types/import-native">Types</a>'],
      ['Custom <code>.var</code> types and Vec / Mat / Quat methods', '<a href="#types/var-files">Types</a>'],
      ['Builtins <code>Print</code>, <code>PrintError</code> and <code>Exit</code>, and the builtin index', '<a href="#api">Standard Library</a>']
    ])),
    section('out-subset', 'Not in Stage 0', li([
      'A full memory management model.',
      'Entity, component and domain files (<code>.ent</code>, <code>.comp</code>, <code>.dom</code>). Custom <code>.var</code> types are in Stage 0.',
      'A compiler written in Ouroboros itself.'
    ]))
  ]);

  const FEATURES = [
    ['node / end', 'node Name … end', OK, 'nodes'],
    ['main entry', 'node main', OK, 'nodes'],
    ['In / Out ports', 'In[a] / In[T a] Out[b]', OK, 'nodes'],
    ['Imported .nod modules', 'Import "File.nod" at the top of a file', OK, 'nodes'],
    ['Mutable declare', 'x := value', OK, 'bindings'],
    ['Immutable declare', 'x =: value', OK, 'bindings'],
    ['Reassign', 'x = value', OK, 'bindings'],
    ['Top-level bindings', 'x := 1 (outside nodes)', OK, 'bindings'],
    ['Typed declare', 'Int32 x := 0 / Int32[] xs := [1] / Int64 List ys := ...', OK, 'types'],
    ['Sticky types', 'fixed at first declare', OK, 'types'],
    ['Arithmetic', '+ - * / %', OK, 'operators'],
    ['Exponent', '**', OK, 'operators'],
    ['Bitwise', '& | ^ << >>', OK, 'operators'],
    ['Logic', 'and or not', OK, 'operators'],
    ['Comparisons', '== != < > <= >=', OK, 'operators'],
    ['String concat', '"a" + "b"', OK, 'operators'],
    ['String order', 'ordinal < > <= >=', OK, 'operators'],
    ['Char order', 'by Unicode scalar value', OK, 'operators'],
    ['Integer wrap', 'overflow wraps to width', OK, 'types'],
    ['Div/mod by zero', 'integers yield 0; floats follow IEEE (Infinity, NaN)', OK, 'operators'],
    ['Single feed-in', 'x -> Node', OK, 'wiring'],
    ['Fork-in', '[a, b] -< Node', OK, 'wiring'],
    ['Single take-out', 'x <- Node', OK, 'wiring'],
    ['Fork-out', 'Node >- [A, B]', OK, 'wiring'],
    ['Print', '… -> Print / -< Print', OK, 'stdlib-print'],
    ['Print wire', '-[ expr ]-> Print', OK, 'wiring', true],
    ['Guard-assign print', 'x -[ c <- v ]-> Print', OK, 'guards', true],
    ['PrintError', '… -> PrintError / -< PrintError', OK, 'stdlib-printerror', true],
    ['Exit', 'Exit / -[ c -> Exit ]-', OK, 'stdlib-exit'],
    ['Exit code', 'n -> Exit', OK, 'stdlib-exit', true],
    ['Guards (statement)', '-[ cond -> N | M ]-', OK, 'guards'],
    ['Guards (assign)', 'x -[ cond <- v | … ]', OK, 'guards'],
    ['While loop', '~[ cond ]~> Node', OK, 'loops'],
    ['Range loop', 'a..b ~> Node', OK, 'loops'],
    ['For loop', '~[i := 0]~[i < 3]~[i++]~> body', OK, 'loops', true],
    ['For-each loop', '~[ s : xs ]~> body / ~[ i, s : xs ]~> body', OK, 'loops', true],
    ['break / continue', 'break / continue in a loop body', OK, 'loops', true],
    ['return', 'return / -[ c -> return ]-', OK, 'nodes/return', true],
    ['Increment / decrement', 'x++ / x--', OK, 'loops'],
    ['Arrays', '[1, 2, 3]', OK, 'collections'],
    ['Typed empties', 'Float64[] / string List[]', OK, 'collections'],
    ['List literal', 'Int64 List[70, 85, 92]', OK, 'collections', true],
    ['Index and element assignment', 'xs[i] / xs[i] = v', OK, 'collections', true],
    ['Insert / RemoveAt / Contains', '[i, v] -< xs.Insert / i -> xs.RemoveAt / v -> xs.Contains', OK, 'collections', true],
    ['Count', 'xs.Count', OK, 'collections', true],
    ['List queries', 'f -> xs.Where / xs.Sum / xs.Sort', OK, 'collections/queries', true],
    ['Lists of lists', 'Int64 List[List[1, 2], List[3]] / grid[i][j]', OK, 'collections/nested', true],
    ['Maps and sets', 'string Int64 Map["a" : 1] / m[k] / s.Add', OK, 'collections/maps', true],
    ['Zip feed', '[as, bs] ~< Node', OK, 'collections'],
    ['Append / refill', 'xs <~ Producer', OK, 'collections'],
    ['Scatter outs', 'Producer >~ [as, bs]', OK, 'collections'],
    ['struct node', 'struct node P … end', OK, 'structs'],
    ['record node', 'record node R … end', OK, 'structs'],
    ['enum node', 'enum node Light … end', OK, 'structs/enums', true],
    ['Optional values', 'Int64? x := none / x ?? 0 / x?.Length', OK, 'types/optionals', true],
    ['Result values', 'Int64 Result / x -> Ok / msg -> Err / r.ValueOr', OK, 'types/results', true],
    ['Node values', 'f := node In[Int64 x] Out[Int64 y] ... end / v -> f', OK, 'nodes/node-values', true],
    ['Field read / write', 'p.x / p.x = 1', OK, 'structs'],
    ['Wire chain', '[17, 5] -< DivMod >- [q, r]', OK, 'wiring/chain', true],
    ['Text', '[a, " ", b] -< Text', OK, 'types/conversions', true],
    ['Format', '[x, "F2"] -< Format', OK, 'types/conversions', true],
    ['Casts', 'x -> Int64 / n -> char', OK, 'types/conversions', true],
    ['Parse', 'text -> Int64.Parse / text -> Int64.TryParse >- [ok, v]', OK, 'types/conversions', true],
    ['String members', 's.Length / "," -> s.Split / s[i] / Join', OK, 'types/strings', true],
    ['Console and files', 'Args / ReadLine / ReadLines / WriteLines', OK, 'types/io', true],
    ['Math nodes', 'Abs Min Max Clamp Sqrt Floor Ceil Round', OK, 'types/math', true],
    ['Pi', 'Pi', OK, 'types/math', true],
    ['Try / catch / finally', 'try T / catch msg / finally / -> Raise', OK, 'types/try-catch', true],
    ['ImportNative / Ptr', 'ImportNative "lib" As Alias / Ptr', OK, 'types/import-native', true],
    ['Buffer / SIMD', 'Alloc / Pin / StoreF32 / SimdF32x4', OK, 'types/raw-memory', true],
    ['Threads', 'Spawn / Join / Mutex / AtomicInt64', OK, 'types/threads', true],
    ['.var files', 'variable Name / Import "types.var"', OK, 'types/var-files', true],
    ['Vec / Mat / Quat math', 'v.Add / v.Dot / q.Multiply / m.TransformPoint', OK, 'types/var-math', true],
    ['Reserved names', 'none / Pi / List cannot name a binding', OK, 'bindings/node-names', true],
    ['.ent / .comp / .dom', '(post-bootstrap)', NO, 'bootstrap']
  ];
  const letters = [...new Set(FEATURES.map(f => (f[0].match(/[A-Za-z]/) || ['#'])[0].toUpperCase()))].sort();
  add('feature-index', 'Overview & Getting Started', 'Feature index (A–Z)', 'Every construct in Stage 0, with its status and a link to its guide.', [
    section('fi-legend', 'Reading the index',
      `<p>${OK} means the feature works today and runs in the <a href="#playground">Playground</a>. ${NO} means it is planned for after the bootstrap subset. Builtins have their own <a href="#api">index</a>.</p>`
      + `<div class="letter-jump">${letters.map(l => `<a href="#feature-index/fi-${l}">${l}</a>`).join('')}</div>`),
    ...letters.map(l => section(`fi-${l}`, l, table(['Feature', 'Syntax', 'Status', 'Guide'],
      FEATURES.filter(f => (f[0].match(/[A-Za-z]/) || ['#'])[0].toUpperCase() === l)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(f => [f[0], C(f[1]), f[4] ? `${f[2]} ${NEWB}` : f[2], `<a href="#${f[3]}">{{title:${f[3]}}}</a>`]))))
  ]);

  add('limitations', 'Overview & Getting Started', 'Known limitations & compiler notes', 'What Stage 0 cannot do yet, and rules that tend to surprise people coming from other languages.', [
    section('known-gaps', 'Stage 0 limitations', table(['Area', 'Behavior', 'Details'], [
      ['Operator <code>^</code> vs <code>**</code>', '<code>^</code> is bitwise XOR; exponentiation is <code>**</code> only', '<code>2 ** -3</code> is <code>CH2220</code>'],
      ['<code>&lt;&lt;</code> / <code>&gt;&gt;</code> precedence', 'Shifts share precedence with <code>*</code>, <code>/</code>, <code>%</code> (tighter than <code>+</code> / <code>-</code>)', 'Parenthesize shifts when mixing with <code>+</code> or <code>-</code>'],
      ['Bitwise below comparisons', '<code>&amp;</code>, <code>^</code>, <code>|</code> bind looser than <code>==</code> / <code>&lt;</code>', 'Write <code>(mask &amp; 1) == 1</code>'],
      ['Negative values that are not literals', '<code>-(200)</code> and <code>0 - 200</code> are expressions, so they are not range-checked and wrap at the declared width (a bare <code>-200</code> literal is range-checked)', 'Write the literal directly: <code>Int16 x := -200</code>'],
      ['Recursion depth', 'Each node call that has not returned yet uses stack space; the Playground runs out after about 1,800 nested calls', 'Running out is <code>CH3002</code> at the call; loop with <code>~[ n &gt; 0 ]~&gt;</code> or <code>0..n ~&gt;</code> instead'],
      ['Side files', '<code>.ent</code> / <code>.comp</code> / <code>.dom</code> are post-bootstrap; <code>.var</code> custom types are in Stage 0', '<code>.ouro</code>, <code>.nod</code> and <code>.var</code> are active today']
    ]))
  ]);

  return {pages, esc, code, section};
})();
