/* Sections 5-7: Patterns & Cookbook, Optimization Guide, Common Mistakes & Errors. */
(() => {
  const {add, section, compBar, ex, optPair, table, note, related, C} = window.OURO_DOC_HELPERS;

  add('cookbook', 'Patterns & Cookbook', 'Patterns & cookbook', 'Six realistic mini-programs combining structs, guards, loops, multi-file .nod modules, and collection pipelines.', [
    section('cb-intro', 'Combining Ouroboros features',
      `<p>Each recipe below solves a self-contained problem using only verified Stage 0 features, paired with C++, C#, and Python equivalents.</p>`
      + compBar()),
    section('cb-pallet', '1. Warehouse pallet manifest (structs + guards + loops)',
      `<p>Stores freight weights in a <code>struct node</code>, iterates over crates with a range loop, and classifies load safety with an assignment guard.</p>`
      + ex('cookbook/pallet-manifest')),
    section('cb-telemetry', '2. Sensor telemetry unpacker (fork-out + scatter >~)',
      `<p>Separates paired sensor readings into temperature and pressure lists using <code>&gt;~</code> scatter-out and processes them cleanly.</p>`
      + ex('cookbook/telemetry-unpack')),
    section('cb-coins', '3. Greedy coin dispenser (while loop + integer division)',
      `<p>Breaks a cent amount into denominations using a <code>~[ ... ]~&gt;</code> while loop and <code>/</code> / <code>%</code> arithmetic.</p>`
      + ex('cookbook/coin-dispense')),
    section('cb-gradebook', '4. Multi-file gradebook module (.nod + zip ~<)',
      `<p>Splits grading helpers into a sibling <code>.nod</code> file and zips student names with scores via <code>~&lt;</code>.</p>`
      + ex('cookbook/gradebook-module')),
    section('cb-rle', '5. Run-length encoder (arrays + state tracking)',
      `<p>Compresses repeated integer tokens by scanning an array in a helper node and emitting counts and values.</p>`
      + ex('cookbook/rle-compressor')),
    section('cb-payroll', '6. Progressive tax bracket calculator (record + multi-arm guard)',
      `<p>Models immutable bracket config with <code>record node</code> and computes tiered deductions using a multi-arm guard.</p>`
      + ex('cookbook/payroll-brackets')
      + related([['optimization', 'Optimization Guide'], ['nodes', 'Nodes & Modules'], ['collections', 'Arrays & Lists']]))
  ]);

  add('optimization', 'Optimization Guide', 'Optimization guide', 'Verified before/after patterns strictly labeled faster, less memory, or more readable — grounded in Chimera Lowering and X64Runtime.', [
    section('opt-intro', 'How Chimera executes native programs',
      `<p>Native executables emitted by <code>X64Backend</code> allocate heap strings, arrays, lists, and struct copies on a fixed <strong>256 KiB bump-pointer arena</strong> (<code>X64Runtime.cs</code>). Allocations are never freed during a run (overflow exits with <code>CH3001</code>), so avoiding unnecessary intermediate copies directly reduces arena pressure.</p>`
      + note('Strict labels', 'Every pair below carries exactly one label: <strong>less memory</strong> (fewer arena allocations in <code>X64Runtime</code> / <code>Lowering</code>), <strong>faster</strong> (fewer node re-executions via <code>RanFlagGlobalSlot</code> caching), or <strong>more readable</strong> (clearer control flow with identical compiled work).')
      + compBar()),
    section('opt-pairs', 'Before & after pairs',
      optPair('opt-concat', '1. Stream segments to Print instead of building chained string concatenations', 'less memory',
        'Avoid repeated <code>+</code> concatenation when formatting multi-part output.',
        ex('opt/concat-before'), ex('opt/concat-after'),
        'In <code>Lowering.cs</code>, every string <code>+</code> lowers to <code>EmitStrCat</code>, which allocates a brand-new string buffer on the bump arena. Feeding segments via <code>[a, b, c] -&lt; Print</code> writes each piece directly to stdout with zero heap string allocations.')
      + optPair('opt-struct', '2. Accumulate scalars and construct struct once instead of mutating fields inside a loop', 'less memory',
        'Build a <code>struct node</code> once after accumulating rather than reassigning <code>s.field = ...</code> on every iteration.',
        ex('opt/struct-before'), ex('opt/struct-after'),
        '<code>Lowering.cs</code> implements <code>StructFieldSet</code> as copy-on-write over the whole struct onto the bump arena on every field assignment. Computing totals in local scalar bindings and calling <code>Summary(a, b)</code> once allocates a single struct.')
      + optPair('opt-range', '3. Iterate with a..b ~> instead of materializing an array', 'less memory',
        'Use half-open range loops when counting across consecutive integers.',
        ex('opt/range-before'), ex('opt/range-after'),
        'An array literal allocates a heap header and element buffer on the arena before iterating. <code>start..end ~&gt; Node</code> steps an integer counter in a register/local slot with zero heap allocation.')
      + optPair('opt-cache', '4. Cache invariant configuration in a zero-arg node read via <-', 'faster',
        'Read repeated invariant outputs from a zero-input node via <code>&lt;-</code> instead of re-invoking a parameterized node.',
        ex('opt/cache-before'), ex('opt/cache-after'),
        '<code>Lowering.EnsureZeroArgNodeRun</code> guards zero-input nodes with a global <code>RanFlagGlobalSlot</code>: the first <code>&lt;-</code> runs the node once and stores its outputs in globals, so subsequent <code>&lt;-</code> reads skip recomputation and copy the cached value.')
      + optPair('opt-list-alias', '5. Keep one active list tail when pushing with <~', 'less memory',
        'Push to the original list binding rather than branching an aliased copy first.',
        ex('opt/list-alias-before'), ex('opt/list-alias-after'),
        'In <code>X64Runtime.cs</code>, <code>EmitListPush</code> grows capacity in place only while <code>dataBlock.used == header.count</code> (the list is the newest owner at the tail). Pushing to an earlier alias breaks that condition and forces a full element-copy reallocation.')
      + optPair('opt-guard', '6. Replace cascading overwrites with one multi-arm assignment guard', 'more readable',
        'Express mutually exclusive classifications in a single <code>x -[ ... ]</code> guard.',
        ex('opt/guard-before'), ex('opt/guard-after'),
        'Short-circuiting arms state the priority order once, eliminate redundant reassignments of the same slot, and make missing-branch bugs immediately visible.')),
    section('opt-idioms', 'Idiomatic Ouroboros summary',
      table(['Task', 'Idiomatic pattern', 'Why'], [
        ['Formatted printing', '<code>[label, ": ", val, "\\n"] -&lt; Print</code>', 'Avoids intermediate <code>EmitStrCat</code> arena allocations'],
        ['Fixed counting loops', '<code>0..limit ~&gt; Step</code>', 'No heap array needed'],
        ['Immutable configs', '<code>record node Config</code>', 'Compiler enforces immutability via <code>CH2241</code>'],
        ['Repeated invariant setup', 'Zero-arg node + <code>&lt;-</code>', 'Executed once via <code>RanFlagGlobalSlot</code>']
      ])
      + related([['cookbook', 'Patterns & Cookbook'], ['structs', 'Structs & Records'], ['collections', 'Arrays & Lists']]))
  ]);

  add('errors', 'Common Mistakes & Errors', 'Common mistakes & error messages', 'Real compiler diagnostics triggered by common mistakes, plus the full Stage 0 error code reference.', [
    section('err-intro', 'Diagnosing errors in Chimera',
      `<p>Every Stage 0 diagnostic prints a stable error code (<code>CH0002</code>–<code>CH3001</code>) with file, line, column, and message. Every example below is checked by the test suite for its exact error code and source line.</p>`
      + compBar()),
    section('err-lex-parse', 'Lexical & syntax mistakes',
      ex('errors/ch1001-unknown-escape')
      + ex('errors/ch1002-unterminated-str')
      + ex('errors/ch1003-bad-char')
      + ex('errors/ch1103-block-comment')
      + ex('errors/ch1104-missing-end')),
    section('err-program', 'Program structure & binding mistakes',
      ex('errors/ch2001-no-main')
      + ex('errors/ch2003-dup-node')
      + ex('errors/ch2201-undefined-name')
      + ex('errors/ch2212-immut-assign')),
    section('err-types', 'Type, literal & operator mistakes',
      ex('errors/ch2210-lit-overflow')
      + ex('errors/ch2210-negative-literal')
      + ex('errors/ch2220-neg-pow')
      + ex('errors/ch2223-cond-not-bool')
      + ex('errors/ch2221-void-expr')),
    section('err-runtime-data', 'Builtins, records, collections & arena limit',
      ex('errors/ch2226-extra-input')
      + ex('errors/ch2255-take-out-param-node')
      + ex('errors/ch2227-exit-input')
      + ex('errors/ch2241-record-mut')
      + ex('errors/ch2250-hetero-array')
      + ex('errors/ch3001-arena-full')),
    section('err-catalog', 'Complete Stage 0 diagnostic code table',
      table(['Code', 'Phase', 'Meaning'], [
        [`${C('CH0002')}–${C('CH0005')}`, 'CLI / Backend', 'Missing file, invalid flags/target, or unsupported native emit condition'],
        [`${C('CH1001')}–${C('CH1003')}`, 'Lexer', 'Invalid number literal or unknown escape (<code>CH1001</code>), unterminated string/escape (<code>CH1002</code>), or unexpected/unclosed char token (<code>CH1003</code>)'],
        [`${C('CH1101')}–${C('CH1150')}`, 'Parser', 'Syntax error, missing <code>end</code> (<code>CH1104</code>), <code>main</code> ports (<code>CH1115</code>), or max nesting (<code>CH1150</code>)'],
        [`${C('CH2001')}`, 'Semantic', 'Missing <code>node main</code> entry point'],
        [`${C('CH2003')}`, 'Semantic', 'Duplicate node, struct, record, or binding declaration'],
        [`${C('CH2005')}`, 'Semantic', 'Unknown node or type name'],
        [`${C('CH2101')}`, 'Semantic (warning)', 'Unused variable or unset output consumer skipped'],
        [`${C('CH2201')}`, 'Semantic', 'Undefined variable or symbol name'],
        [`${C('CH2202')}–${C('CH2209')}`, 'Semantic', 'Operator type mismatch (strings, bitwise, negation, comparisons, logic)'],
        [`${C('CH2210')}`, 'Semantic', 'Integer or float literal exceeds annotated type range'],
        [`${C('CH2211')}–${C('CH2213')}`, 'Semantic', 'Undeclared assignment (<code>=</code>), immutable write (<code>CH2212</code>), or sticky type mismatch (<code>CH2213</code>)'],
        [`${C('CH2214')}–${C('CH2219')}`, 'Semantic', 'Wire arity mismatch (<code>-></code>, <code><-</code>, <code>-<</code>, <code>>-</code>) or undeclared fork-out target (<code>CH2219</code>)'],
        [`${C('CH2220')}–${C('CH2225')}`, 'Semantic', 'Negative exponent (<code>CH2220</code>), void expr (<code>CH2221</code>), or non-bool condition (<code>CH2223</code>)'],
        [`${C('CH2226')}`, 'Semantic', 'More values supplied than the node declares in <code>In[...]</code>'],
        [`${C('CH2227')}`, 'Semantic', 'Arguments passed to <code>Exit</code>'],
        [`${C('CH2228')}–${C('CH2234')}`, 'Semantic', 'Iterative wire errors (<code>~<</code> arity/sources, <code><~</code>/<code>>~</code> target type, duplicate scatter target)'],
        [`${C('CH2240')}–${C('CH2246')}`, 'Semantic', 'Struct/record errors: constructor arity, <code>record</code> mutation (<code>CH2241</code>), unknown field, invoking type as node'],
        [`${C('CH2250')}–${C('CH2254')}`, 'Semantic', 'Collection errors: mixed array types (<code>CH2250</code>), invalid empty type, nested arrays, mixed <code>>~</code> kinds'],
        [`${C('CH2255')}`, 'Semantic', '<code><-</code> or <code>>-</code> source node declares <code>In[...]</code>'],
        [`${C('CH3001')}`, 'Runtime / Native', 'Runtime panic: bounds error or 256 KiB arena exhausted (exit code 3)']
      ])
      + related([['tokens-keywords', 'Keywords'], ['tokens-operators', 'Operators'], ['optimization', 'Optimization Guide']]))
  ]);
})();
