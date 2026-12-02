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
  const section = (id, title, body) =>
    `<section><h2 id="${id}">${title}<a class="section-link" href="#${id}" aria-label="Link to ${esc(title)}">#</a></h2>${body}</section>`;
  const add = (id, group, title, description, sections, extra = {}) =>
    pages.push({id, group, title, description, sections, ...extra});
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
      ? `<span>Compiler diagnostic (${esc(item.errorCode)} at line ${esc(item.errorLine)})</span><span>exit 2</span>`
      : item.nativeErrorCode
        ? `<span>Interpreter output · Native exits 3 (${esc(item.nativeErrorCode)})</span><span>run: exit ${esc(item.exit)}</span>`
        : `<span>Output (chimera run and chimera build)</span><span>exit ${esc(item.exit)}</span>`;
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
    pages, esc, C, code, note, table, section, add, card, li, related, st, OK, NO,
    compBar, ex, tokEntry, optPair
  };

  add('overview', 'Overview & Getting Started', 'A language built to self-host.', 'Ouroboros is the language and Chimera is its compiler. Each example on this site shows the output Chimera Stage 0 produces, next to the same program in C++, C#, and Python.', [
    section('choose-path', 'Choose your section',
      `<div class="cards three">`
      + `${card('quickstart', '01', 'Overview & Getting Started', 'Install the .NET SDK, build Chimera, and run your first program.')}`
      + `${card('tokens-keywords', 'Aa', 'Token Reference', 'Every keyword, operator, punctuation mark, and literal, with two examples each.')}`
      + `${card('nodes', '◇', 'Language Guide', 'Nodes, bindings, types, wiring, guards, loops, structs, and lists.')}`
      + `${card('api', 'λ', 'Standard Library Reference', 'Print and Exit in detail, with a searchable index.')}`
      + `${card('cookbook', '⚙', 'Patterns & Cookbook', 'Short programs that combine several features.')}`
      + `${card('optimization', '⚡', 'Optimization Guide', 'Before-and-after pairs that use less memory, run faster, or read better.')}`
      + `</div>`
      + `<p>When the compiler rejects a program, <a href="#errors">Errors &amp; diagnostics</a> explains the message. Press <kbd>Ctrl K</kbd> to search, <kbd>/</kbd> to filter pages, and <kbd>[</kbd> or <kbd>]</kbd> to move to the previous or next page.</p>`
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
      ]) + related([['quickstart', 'Installation & First Program'], ['tokens-keywords', 'Keyword Reference'], ['wiring', 'Wiring & Arrows']]))
  ], {hero: true});

  add('quickstart', 'Overview & Getting Started', 'Installation & first program', 'Build Chimera Stage 0, then run and compile your first Ouroboros program.', [
    section('prerequisites', 'Prerequisites',
      `<p>Chimera Stage 0 is written in C# and produces x86_64 programs for Windows and Linux. To build it you need the .NET SDK version named in <code>global.json</code>. Nothing else is required: no NuGet packages, no LLVM, and no external assembler or linker.</p>`
      + table(['Platform', 'Native output'], [
        ['Windows (x86_64)', 'PE executable (<code>.exe</code>), written directly by Chimera'],
        ['Linux (x86_64)', 'ELF executable (no extension, marked executable), written directly by Chimera']
      ])
      + note('Two ways to run a program', '<code>chimera run file.ouro</code> runs it on the Stage 0 interpreter. <code>chimera build file.ouro -o out</code> compiles it to a native x86_64 executable for the system it runs on: a PE <code>.exe</code> on Windows, an ELF file on Linux. Name the output <code>out.exe</code> on Windows.') + compBar()),
    section('hello', 'Your first program',
      code(`# Build Chimera Stage 0\ndotnet publish bootstrap/stage0/Chimera.csproj -c Release -o build\\s0\n\n# Run a program on the interpreter\nbuild\\s0\\chimera.exe run hello.ouro\n\n# Compile it to a native x86_64 executable and run that\nbuild\\s0\\chimera.exe build hello.ouro -o hello.exe\n.\\hello.exe`, 'Terminal (Windows)', 'shell')
      + code(`# Build Chimera Stage 0\ndotnet publish bootstrap/stage0/Chimera.csproj -c Release -o build/s0\n\n# Run a program on the interpreter\n./build/s0/chimera run hello.ouro\n\n# Compile it to a native x86_64 executable and run that\n./build/s0/chimera build hello.ouro -o hello\n./hello`, 'Terminal (Linux)', 'shell')
      + ex('quickstart/welcome-banner')),
    section('compose', 'Top-level composition wires',
      `<p>Bindings and wires can also sit at file scope, outside any <code>node … end</code> block. Wires written there run after <code>node main</code> finishes. A <code>=</code> at top level must appear above <code>node main</code> (<code>CH1134</code> otherwise).</p>`
      + ex('quickstart/top-level-compose')),
    section('multi-file', 'Multi-file .nod modules',
      `<p>Helper nodes can live in their own <code>.nod</code> files. A <code>.ouro</code> file names the files it uses with <code>Import "File.nod"</code> lines at the very top, before any node (<code>CH1137</code> otherwise). The path is quoted and relative to the file that contains the line. Only imported files are compiled: a <code>.nod</code> file that is not imported is ignored, even in the same folder, and calling one of its nodes is <code>CH2005</code>. A <code>.nod</code> file may import other <code>.nod</code> files, and each file is loaded once, even when several files import it. A missing file is <code>CH2007</code> and a path that is not a relative <code>.nod</code> path is <code>CH2008</code>. The imported files are compiled first, together, so they can call each other, and the <code>.ouro</code> file can call any of them; a <code>.nod</code> node can never call a node of the <code>.ouro</code> file (<code>CH2006</code>), because <code>.nod</code> files are not meant to call <code>.ouro</code> nodes. A <code>.nod</code> file holds only <code>Import</code> lines and nodes: <code>node</code>, <code>struct node</code> and <code>record node</code> declarations, plus comments. A binding, wire, <code>Exit</code> or any other statement at file scope in a <code>.nod</code> file is <code>CH1135</code>, and a node named <code>main</code> there is <code>CH1136</code>: <code>main</code> belongs to the <code>.ouro</code> file.</p>`
      + ex('quickstart/multi-file-nod')
      + related([['nodes', 'Nodes & Programs'], ['tokens-keywords', 'Keywords'], ['errors', 'Errors & diagnostics']]))
  ]);

  add('bootstrap', 'Overview & Getting Started', 'Bootstrap subset', 'The part of the language that Chimera Stage 0 supports today.', [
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
      ['Builtins <code>Print</code> and <code>Exit</code>', '<a href="#api">Standard Library</a>']
    ])),
    section('out-subset', 'Not in Stage 0', li([
      'A full memory management model. Native Stage 0 programs allocate from a fixed bump arena.',
      'Entity, variable, component and domain files (<code>.ent</code>, <code>.var</code>, <code>.comp</code>, <code>.dom</code>).',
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
    ['Exit', 'Exit / -[ c -> Exit ]-', OK, 'stdlib-exit'],
    ['Guards (statement)', '-[ cond -> N | M ]-', OK, 'guards'],
    ['Guards (assign)', 'x -[ cond <- v | … ]', OK, 'guards'],
    ['While loop', '~[ cond ]~> Node', OK, 'loops'],
    ['Range loop', 'a..b ~> Node', OK, 'loops'],
    ['Increment / decrement', 'x++ / x--', OK, 'loops'],
    ['Arrays', '[1, 2, 3]', OK, 'collections'],
    ['Typed empties', 'Float64[] / string List[]', OK, 'collections'],
    ['Zip feed', '[as, bs] ~< Node', OK, 'collections'],
    ['Append / refill', 'xs <~ Producer', OK, 'collections'],
    ['Scatter outs', 'Producer >~ [as, bs]', OK, 'collections'],
    ['struct node', 'struct node P … end', OK, 'structs'],
    ['record node', 'record node R … end', OK, 'structs'],
    ['Field read / write', 'p.x / p.x = 1', OK, 'structs'],
    ['Native PE/ELF', 'chimera build', OK, 'quickstart'],
    ['.ent / .var / .dom', '(post-bootstrap)', NO, 'bootstrap']
  ];
  const letters = [...new Set(FEATURES.map(f => (f[0].match(/[A-Za-z]/) || ['#'])[0].toUpperCase()))].sort();
  add('feature-index', 'Overview & Getting Started', 'Feature index (A–Z)', 'Every construct in Chimera Stage 0, with its status and a link to its guide.', [
    section('fi-legend', 'Reading the index',
      `<p>${OK} means the feature works in both the interpreter and native builds. ${NO} means it is planned for after the bootstrap subset. Builtins have their own <a href="#api">index</a>.</p>`
      + `<div class="letter-jump">${letters.map(l => `<a href="#feature-index/fi-${l}">${l}</a>`).join('')}</div>`),
    ...letters.map(l => section(`fi-${l}`, l, table(['Feature', 'Syntax', 'Status', 'Guide'],
      FEATURES.filter(f => (f[0].match(/[A-Za-z]/) || ['#'])[0].toUpperCase() === l)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(f => [f[0], C(f[1]), f[2], `<a href="#${f[3]}">{{title:${f[3]}}}</a>`]))))
  ]);

  add('limitations', 'Overview & Getting Started', 'Known limitations & compiler notes', 'What Stage 0 cannot do yet, and rules that tend to surprise people coming from other languages.', [
    section('known-gaps', 'Stage 0 limitations', table(['Area', 'Behavior', 'Details'], [
      ['Native heap arena', '256 KiB fixed bump-pointer arena; allocations are never freed', 'Exceeding 256 KiB exits with <code>CH3001</code> (exit code 3)'],
      ['Operator <code>^</code> vs <code>**</code>', '<code>^</code> is bitwise XOR; exponentiation is <code>**</code> only', '<code>2 ** -3</code> is <code>CH2220</code>'],
      ['<code>&lt;&lt;</code> / <code>&gt;&gt;</code> precedence', 'Shifts share precedence with <code>*</code>, <code>/</code>, <code>%</code> (tighter than <code>+</code> / <code>-</code>)', 'Parenthesize shifts when mixing with <code>+</code> or <code>-</code>'],
      ['Bitwise below comparisons', '<code>&amp;</code>, <code>^</code>, <code>|</code> bind looser than <code>==</code> / <code>&lt;</code>', 'Write <code>(mask &amp; 1) == 1</code>'],
      ['Negative values that are not literals', '<code>-(200)</code> and <code>0 - 200</code> are expressions, so they are not range-checked and wrap at the declared width (a bare <code>-200</code> literal is range-checked)', 'Write the literal directly: <code>Int16 x := -200</code>'],
      ['Side files', '<code>.ent</code> / <code>.var</code> / <code>.comp</code> / <code>.dom</code> are post-bootstrap', 'Only <code>.ouro</code> and <code>.nod</code> are active in Stage 0']
    ]))
  ]);

  return {pages, esc, code, section};
})();
