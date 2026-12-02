/* Handbook core helpers and Overview / Getting Started section. Spec truth: docs/spec/. */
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
  const choose = (use, other) =>
    `<div class="choose"><div class="choose-col use"><h4>✓ Use it when</h4>${li(use)}</div><div class="choose-col else"><h4>↪ Do something else when</h4>${li(other)}</div></div>`;
  const related = items =>
    `<p class="related"><strong>Related:</strong> ${items.map(([id, label]) => `<a href="#${id}">${label}</a>`).join(' &middot; ')}</p>`;
  const st = (kind, text) => `<span class="status ${kind}">${text}</span>`;
  const OK = st('ok', 'in bootstrap'), PART = st('part', 'partial'), NO = st('no', 'not yet');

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
        : `<span>Verified output (chimera run &amp; build)</span><span>exit ${esc(item.exit)}</span>`;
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
    + `<div class="tok-label">Common mistakes</div>${mistakes}`
    + `<div class="tok-label">Related tokens &amp; guides</div>`
    + `<div class="tok-pills">${relLinks.map(([href, lbl]) => `<a class="tok-pill" href="#${href}">${esc(lbl)}</a>`).join('')}</div>`
    + `</div>`;

  const optPair = (id, title, badgeKind, summary, beforeHtml, afterHtml, why) => {
    const cls = badgeKind.replace(/\s+/g, '-');
    return `<div class="opt-pair" id="${esc(id)}">`
      + `<div class="opt-head"><h3>${esc(title)}</h3><span class="opt-badge ${esc(cls)}">${esc(badgeKind)}</span></div>`
      + `<p>${summary}</p>`
      + `<div class="ba-grid">`
      + `<div><div class="ba-col-label">Before (straightforward)</div>${beforeHtml}</div>`
      + `<div><div class="ba-col-label">After (improved)</div>${afterHtml}</div>`
      + `</div>`
      + `<p><strong>Why it is ${esc(badgeKind)}:</strong> ${why}</p>`
      + `</div>`;
  };

  window.OURO_DOC_HELPERS = {
    pages, esc, C, code, note, table, section, add, card, li, choose, related, st, OK, PART, NO,
    compBar, ex, tokEntry, optPair
  };

  add('overview', 'Overview & Getting Started', 'A language built to self-host.', 'Ouroboros is the language; Chimera is its compiler. Every example on this site is verified against Chimera Stage 0 and paired with C++, C#, and Python equivalents.', [
    section('choose-path', 'Choose your section',
      `<div class="cards three">`
      + `${card('quickstart', '01', 'Overview & Getting Started', 'Install prerequisites, run the check, build your first program.')}`
      + `${card('tokens-keywords', 'Aa', 'Token Reference', 'Every keyword, operator, punctuation mark, and literal with 2 examples each.')}`
      + `${card('nodes', '◇', 'Language Guide', 'Deep dives on nodes, bindings, types, wiring, guards, loops, structs, and lists.')}`
      + `${card('api', 'λ', 'Standard Library Reference', 'Full docs for Print and Exit, plus searchable index.')}`
      + `${card('cookbook', '⚙', 'Patterns & Cookbook', 'Realistic multi-feature mini-programs.')}`
      + `${card('optimization', '⚡', 'Optimization Guide', 'Before/after improvements grounded in Chimera IR and X64Runtime.')}`
      + `</div>`
      + `<p>Also see <a href="#errors">Common Mistakes &amp; Error Messages</a>. Press <kbd>Ctrl K</kbd> to search, <kbd>/</kbd> to filter pages, and <kbd>[</kbd> / <kbd>]</kbd> for previous / next. Canonical rules live in <code>docs/spec/</code>.</p>`
      + compBar()),
    section('small-program', 'Small syntax. Explicit wiring.',
      `<p>Statements are newline-separated and blocks close with <code>end</code>. Instead of nested function calls like <code>Print(total)</code>, data moves between nodes and builtins using explicit arrows (<code>-&gt;</code>, <code>-&lt;</code>, <code>&lt;-</code>, <code>&gt;-</code>, <code>~&gt;</code>).</p>`
      + ex('overview/shipping-quote')),
    section('mental-model', 'Mental model: nodes and arrows',
      `<p>A program is a graph of <strong>nodes</strong>. Each node is a named computation unit with optional <code>In[…]</code> and <code>Out[…]</code> ports. Chimera starts execution at <code>node main</code>.</p>`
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

  add('quickstart', 'Overview & Getting Started', 'Installation & first program', 'From a clean checkout to running and compiling Ouroboros programs with Chimera Stage 0.', [
    section('prerequisites', 'Prerequisites',
      `<p>Ouroboros Stage 0 (Chimera) is written in C# and targets Windows and Linux (<code>x86_64</code>) directly. Only the pinned .NET SDK from <code>global.json</code> is required — no NuGet packages, no LLVM, and no external assembler or linker.</p>`
      + table(['Platform', 'Check command', 'Native binary format'], [
        ['Windows (x86_64)', '<code>.\\scripts\\check.cmd</code>', 'Emits PE executable directly (<code>.exe</code>)'],
        ['Linux (x86_64)', '<code>./scripts/check</code>', 'Emits ELF executable directly']
      ])
      + note('Two execution modes', '<code>chimera run file.ouro</code> runs on the Stage 0 tree-walking interpreter. <code>chimera build file.ouro -o out.exe</code> lowers to IR and emits native x86_64 machine code via <code>X64Backend</code>.') + compBar()),
    section('hello', 'First runnable program',
      code(`# Build stage 0 and run all quality gates\n.\\scripts\\check.cmd\n\n# Interpret a program\nbuild\\s0\\chimera.exe run hello.ouro\n\n# Compile a standalone native x86_64 executable\nbuild\\s0\\chimera.exe build hello.ouro -o hello.exe\n.\\hello.exe`, 'Terminal (Windows)', 'shell')
      + ex('quickstart/welcome-banner')),
    section('compose', 'Top-level composition wires',
      `<p>Mutable/immutable bindings and wires can also live at file scope outside <code>node … end</code> blocks. Top-level wires run after <code>node main</code> finishes.</p>`
      + ex('quickstart/top-level-compose')),
    section('multi-file', 'Multi-file .nod modules',
      `<p>When you pass a <code>.ouro</code> file to Chimera, every sibling <code>*.nod</code> file in the same directory is automatically loaded into the same program namespace, so helper nodes can be split cleanly into separate files.</p>`
      + ex('quickstart/multi-file-nod')),
    section('quality-gate', 'The quality gate',
      `<p><code>scripts\\check.cmd</code> empties <code>build/</code>, verifies formatting and zero warnings, scans for <code>TODO</code>/<code>FIXME</code>/<code>HACK</code>/<code>XXX</code>, builds Stage 0, runs unit tests, verifies spec rule citations, runs <code>run-pass</code>, <code>native-pass</code>, <code>compile-fail</code>, <code>regression</code>, <code>conformance</code>, and <code>docs-examples</code>, and runs the seeded fuzzer.</p>`
      + related([['nodes', 'Nodes & Programs'], ['tokens-keywords', 'Keywords'], ['errors', 'Common Mistakes & Errors']]))
  ]);

  add('status', 'Overview & Getting Started', 'Project status', 'Where Chimera Stage 0 stands today.', [
    section('milestone', 'Current milestone',
      `<p><strong>M3</strong> (Stage 0 completes the bootstrap subset) is active. Chimera Stage 0 includes the lexer, recursive-descent parser, scope &amp; body semantic checker, IR lowering, tree-walking interpreter, direct x86_64 PE/ELF emitter, and native bump-arena runtime.</p>`
      + related([['limitations', 'Known limitations'], ['bootstrap', 'Bootstrap subset']])),
    section('layout', 'Repository layout', table(['Path', 'Role'], [
      ['<code>AGENTS.md</code>', 'Binding project rules and milestone definitions'],
      ['<code>docs/spec/</code>', 'Authoritative language specification with rule IDs'],
      ['<code>docs/decisions/</code>', 'Settled architecture and design decisions'],
      ['<code>bootstrap/stage0/</code>', 'Chimera Stage 0 compiler in C#'],
      ['<code>compiler/</code>', 'Self-hosted Ouroboros compiler source (M4+)'],
      ['<code>tests/</code>', '<code>unit</code>, <code>run-pass</code>, <code>compile-fail</code>, <code>regression</code>, <code>conformance</code>, <code>docs-examples</code>, <code>fuzz</code>'],
      ['<code>scripts/check</code>', 'Single quality gate runner']
    ]))
  ], {nav: 'Status'});

  add('bootstrap', 'Overview & Getting Started', 'Bootstrap subset', 'Features the self-hosted compiler and Chimera S0 implement today.', [
    section('in-subset', 'In the subset', table(['Area', 'Spec family', 'Guide'], [
      ['Nodes &amp; <code>node main</code>', '<code>NODE-*</code>', '<a href="#nodes">Nodes</a>'],
      ['<code>In</code> / <code>Out</code> ports &amp; <code>.nod</code> siblings', '<code>NODE-*</code>', '<a href="#nodes">Nodes</a>'],
      ['Mutable <code>:=</code>, immutable <code>=:</code>, reassign <code>=</code>', '<code>BIND-*</code>', '<a href="#bindings">Bindings</a>'],
      ['Fixed type roster &amp; sticky types', '<code>TYPE-*</code>, <code>LIT-*</code>', '<a href="#types">Types</a>'],
      ['Arithmetic, <code>**</code>, bitwise, ordinal strings, logic', '<code>OP-*</code>', '<a href="#operators">Operators</a>'],
      ['Arrows <code>-&gt;</code>, <code>-&lt;</code>, <code>&lt;-</code>, <code>&gt;-</code>', '<code>WIRE-*</code>', '<a href="#wiring">Wiring</a>'],
      ['Guards <code>-[ … ]</code> and <code>-[ … ]-</code>', '<code>GUARD-*</code>', '<a href="#guards">Guards</a>'],
      ['Loops <code>~[cond]~&gt;</code>, <code>a..b ~&gt;</code>, <code>xs ~&gt;</code>, <code>~&lt;</code>, <code>&lt;~</code>, <code>&gt;~</code>', '<code>ITER-*</code>', '<a href="#loops">Loops</a>'],
      ['Mutable <code>struct node</code> &amp; immutable <code>record node</code>', '<code>STRUCT-*</code>', '<a href="#structs">Structs</a>'],
      ['Arrays, typed empties, growable <code>List[]</code>', '<code>COLL-*</code>', '<a href="#collections">Collections</a>'],
      ['Builtins <code>Print</code> and <code>Exit</code>', '<code>STD-*</code>', '<a href="#api">Standard Library</a>']
    ]) + note('Expand through the ledger', 'New language features enter the bootstrap subset only through settled rows in <code>docs/DESIGN-LEDGER.md</code> and spec rule IDs.')),
    section('out-subset', 'Out of bootstrap scope', li([
      'Full custom memory management model (Stage 0 native uses a fixed bump arena)',
      'Post-bootstrap entity/component/domain files (<code>.ent</code>, <code>.var</code>, <code>.comp</code>, <code>.dom</code>)',
      'Self-hosted <code>compiler/</code> fixed-point stages S1/S2/S3 (M4–M5)'
    ]))
  ]);

  const FEATURES = [
    ['node / end', 'node Name … end', OK, 'nodes'],
    ['main entry', 'node main', OK, 'nodes'],
    ['In / Out ports', 'In[a] Out[b]', OK, 'nodes'],
    ['Sibling .nod modules', '*.nod next to .ouro', OK, 'nodes'],
    ['Mutable declare', 'x := value', OK, 'bindings'],
    ['Immutable declare', 'x =: value', OK, 'bindings'],
    ['Reassign', 'x = value', OK, 'bindings'],
    ['Top-level bindings', 'x := 1 (outside nodes)', OK, 'bindings'],
    ['Typed declare', 'Int32 x := 0', OK, 'types'],
    ['Sticky types', 'fixed at first declare', OK, 'types'],
    ['Arithmetic', '+ - * / %', OK, 'operators'],
    ['Exponent', '**', OK, 'operators'],
    ['Bitwise', '& | ^ << >>', OK, 'operators'],
    ['Logic', 'and or not', OK, 'operators'],
    ['Comparisons', '== != < > <= >=', OK, 'operators'],
    ['String concat', '"a" + "b"', OK, 'operators'],
    ['String order', 'ordinal < > <= >=', OK, 'operators'],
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
  add('feature-index', 'Overview & Getting Started', 'Feature index (A–Z)', 'Constructs in Chimera Stage 0 with status and guide link.', [
    section('fi-legend', 'Reading the index',
      `<p>${OK} is specified, implemented in both interpreter and native backend, and tested. ${PART} works with documented limits. ${NO} is post-bootstrap. Builtins: <a href="#api">Standard Library Index</a>.</p>`
      + `<div class="letter-jump">${letters.map(l => `<a href="#feature-index/fi-${l}">${l}</a>`).join('')}</div>`),
    ...letters.map(l => section(`fi-${l}`, l, table(['Feature', 'Syntax', 'Status', 'Guide'],
      FEATURES.filter(f => (f[0].match(/[A-Za-z]/) || ['#'])[0].toUpperCase() === l)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(f => [f[0], C(f[1]), f[2], `<a href="#${f[3]}">{{title:${f[3]}}}</a>`]))))
  ]);

  add('limitations', 'Overview & Getting Started', 'Known limitations & compiler notes', 'Honest Stage 0 limits and subtle interpreter vs native differences.', [
    section('known-gaps', 'Stage 0 limitations', table(['Area', 'Current behavior / limitation', 'Details'], [
      ['Native heap arena', '256 KiB fixed bump-pointer arena; allocations are never freed', 'Exceeding 256 KiB exits with <code>CH3001</code> (exit code 3)'],
      ['Operator <code>^</code> vs <code>**</code>', '<code>^</code> is bitwise XOR; exponentiation is <code>**</code> only', '<code>2 ** -3</code> is <code>CH2220</code>'],
      ['<code>&lt;&lt;</code> / <code>&gt;&gt;</code> precedence', 'Shifts share precedence with <code>*</code>, <code>/</code>, <code>%</code> (tighter than <code>+</code> / <code>-</code>)', 'Parenthesize shifts when mixing with <code>+</code> or <code>-</code>'],
      ['Bitwise below comparisons', '<code>&amp;</code>, <code>^</code>, <code>|</code> bind looser than <code>==</code> / <code>&lt;</code>', 'Write <code>(mask &amp; 1) == 1</code>'],
      ['Negative values that are not literals', '<code>-(200)</code> and <code>0 - 200</code> are expressions, so they are not range-checked and wrap at the declared width (a bare <code>-200</code> literal is range-checked)', 'Write the literal directly: <code>Int16 x := -200</code>'],
      ['Side files', '<code>.ent</code> / <code>.var</code> / <code>.comp</code> / <code>.dom</code> are post-bootstrap', 'Only <code>.ouro</code> and <code>.nod</code> are active in Stage 0']
    ])),
    section('roadmap', 'Next milestones', '<p>Close remaining Stage 0 edge cases, keep <code>scripts/check</code> green, then advance to M4 (self-hosted <code>compiler/</code>) and M5 (S2/S3 fixed point). See <code>docs/ROADMAP.md</code> and <code>docs/STATUS.md</code>.</p>')
  ]);

  return {pages, esc, code, section};
})();
