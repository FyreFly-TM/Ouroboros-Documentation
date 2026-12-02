/* Patterns & Cookbook, Optimization Guide, and Errors & Diagnostics pages. */
(() => {
  const {add, section, compBar, ex, optPair, table, note, related, code, li, C} = window.OURO_DOC_HELPERS;

  add('cookbook', 'Patterns & Cookbook', 'Patterns & cookbook', 'Six short programs that combine structs, records, guards, loops, multi-file .nod modules, and collections.', [
    section('cb-intro', 'Combining Ouroboros features',
      `<p>Each recipe solves one small problem with Stage 0 features and comes with C++, C#, and Python versions.</p>`
      + compBar()),
    section('cb-pallet', '1. Warehouse pallet manifest (struct, range loop, guard)',
      `<p>Builds a <code>struct node</code> for each pallet slot inside a range loop, adds up the weight, and counts the heavy slots with a statement guard.</p>`
      + ex('cookbook/pallet-manifest')),
    section('cb-telemetry', '2. Telemetry packet decoder (record, shifts, masks)',
      `<p>Unpacks a device ID, a battery level and an alert flag from one packed integer with <code>&gt;&gt;</code> and <code>&amp;</code>, and returns them as a <code>record node</code>.</p>`
      + ex('cookbook/telemetry-unpack')),
    section('cb-coins', '3. Greedy coin dispenser (while loops)',
      `<p>Breaks a cent amount into quarters, dimes and nickels with three <code>~[ ... ]~&gt;</code> while loops. Whatever is left over is paid in pennies.</p>`
      + ex('cookbook/coin-dispense')),
    section('cb-gradebook', '4. Multi-file gradebook module (.nod, zip ~<)',
      `<p>Splits grading helpers into a <code>.nod</code> file that the program imports with <code>Import "curve.nod"</code> and zips student names with scores via <code>~&lt;</code>.</p>`
      + ex('cookbook/gradebook-module')),
    section('cb-rle', '5. Run-length encoder (array, top-level state)',
      `<p>Walks an array with <code>~&gt;</code>, keeps the current run in top-level bindings, and prints each run as a count and a value.</p>`
      + ex('cookbook/rle-compressor')),
    section('cb-payroll', '6. Progressive tax bracket calculator (Float64, multi-arm guard)',
      `<p>Converts the income to <code>Float64</code> and picks the formula for its bracket with one multi-arm assignment guard.</p>`
      + ex('cookbook/payroll-brackets')
      + related([['optimization', 'Optimization Guide'], ['nodes', 'Nodes & Modules'], ['collections', 'Arrays & Lists']]))
  ]);

  add('optimization', 'Optimization Guide', 'Optimization guide', 'Before-and-after pairs, each labeled faster, less memory, or more readable, based on how Chimera compiles native code.', [
    section('opt-intro', 'How native programs use memory',
      `<p>Native executables allocate strings, arrays, lists, and struct copies from a fixed 256 KiB bump-pointer arena. Nothing is freed during a run, and a full arena stops the program with <code>CH3001</code>. Every intermediate copy you avoid leaves more room.</p>`
      + note('Labels', 'Each pair has one label. <em>Less memory</em> means fewer arena allocations. <em>Faster</em> means a node runs fewer times because its outputs are reused. <em>More readable</em> means clearer control flow for the same compiled work.')
      + compBar()),
    section('opt-pairs', 'Before & after pairs',
      optPair('opt-concat', '1. Stream segments to Print instead of building chained string concatenations', 'less memory',
        'Avoid repeated <code>+</code> concatenation when formatting multi-part output.',
        ex('opt/concat-before'), ex('opt/concat-after'),
        'Every string <code>+</code> allocates a new string buffer in the arena. <code>[a, b, c] -&lt; Print</code> writes each piece straight to stdout and allocates no strings.')
      + optPair('opt-struct', '2. Construct a struct with its final values instead of filling in fields afterwards', 'less memory',
        'Pass the field values to the constructor rather than creating a placeholder and assigning <code>s.field = ...</code> one field at a time.',
        ex('opt/struct-before'), ex('opt/struct-after'),
        'Each field assignment copies the whole struct into the arena, so three assignments make three extra copies. Constructing it with <code>[40, 30, 20] -&lt; CrateSpec</code> allocates it once.')
      + optPair('opt-range', '3. Iterate with a..b ~> instead of materializing an array', 'less memory',
        'Use half-open range loops when counting across consecutive integers.',
        ex('opt/range-before'), ex('opt/range-after'),
        'An array literal allocates a header and an element buffer in the arena before the loop starts. <code>start..end ~&gt; Node</code> only steps an integer counter and allocates nothing.')
      + optPair('opt-cache', '4. Cache invariant configuration in a zero-arg node read via <-', 'faster',
        'Read repeated invariant outputs from a zero-input node via <code>&lt;-</code> instead of re-invoking a parameterized node.',
        ex('opt/cache-before'), ex('opt/cache-after'),
        'A zero-input node read with <code>&lt;-</code> runs at most once. The first read runs it and stores its outputs, and later reads copy the stored values instead of running it again.')
      + optPair('opt-list-alias', '5. Keep one active list tail when pushing with <~', 'less memory',
        'Push to the original list binding rather than branching an aliased copy first.',
        ex('opt/list-alias-before'), ex('opt/list-alias-after'),
        'A list grows in place only while it owns the tail of its buffer. Pushing to an older alias breaks that, so every element is copied into a new buffer.')
      + optPair('opt-guard', '6. Replace cascading overwrites with one multi-arm assignment guard', 'more readable',
        'Express mutually exclusive classifications in a single <code>x -[ ... ]</code> guard.',
        ex('opt/guard-before'), ex('opt/guard-after'),
        'The arms are checked in order and the first match wins. The priority is written once, the binding is assigned once, and a missing case is easy to spot.')),
    section('opt-idioms', 'Idioms at a glance',
      table(['Task', 'Idiomatic pattern', 'Why'], [
        ['Formatted printing', '<code>[label, ": ", val, "\\n"] -&lt; Print</code>', 'No intermediate string allocations'],
        ['Fixed counting loops', '<code>0..limit ~&gt; Step</code>', 'No heap array needed'],
        ['Immutable configs', '<code>record node Config</code>', 'The compiler rejects field writes (<code>CH2241</code>)'],
        ['Repeated invariant setup', 'Zero-arg node + <code>&lt;-</code>', 'Runs once; later reads reuse its outputs']
      ])
      + related([['cookbook', 'Patterns & Cookbook'], ['structs', 'Structs & Records'], ['collections', 'Arrays & Lists']]))
  ]);

  add('errors', 'Errors & Diagnostics', 'Errors & diagnostics', 'What the compiler reports for the mistakes people make most often, and the full list of Stage 0 error codes.', [
    section('err-intro', 'Reading a diagnostic',
      `<p>Every Stage 0 diagnostic has a stable error code, from <code>CH0002</code> to <code>CH3001</code>, and is printed the same way by <code>chimera run</code>, <code>chimera build</code> and the Playground:</p>`
      + code(["main.ouro:5:5: error CH2213: cannot feed 'label' (string) into port 'n' (Int64) of node 'Square'", "   |", " 5 |     label -> Square", "   |     ^^^^^ string", "   |", " reason: Port 'n' of node 'Square' is declared Int64, but the wire carries string.", "   help: pass an Int64 value, or declare the port as string: In[string n]", "", "1 error"].join("\n"), "Diagnostic", "text")
      + li([
        "<strong>Header</strong>: the file that holds the mistake (<code>main.ouro</code>, or an imported file such as <code>geometry.nod</code> or <code>lib/shapes.nod</code>), the line and column, the code and a one-line summary that names the variable or value with its type.",
        "<strong>Source line</strong>: the line of the mistake, with <code>^</code> under the exact characters and, where it helps, the type of that value.",
        "<strong>reason</strong>: why the compiler rejects this case, using its names and types.",
        "<strong>help</strong>: the fix, written as code where there is one.",
        "<strong>Count line</strong>: <code>1 error</code>, <code>2 errors</code> or <code>1 error, 1 warning</code> after the last diagnostic."
      ])
      + `<p>Command-line errors (<code>CH0002</code>..<code>CH0005</code>) and the failures of a built native program (<code>CH2220</code>, <code>CH3001</code>) have no position, so they show only the header, reason and help. Syntax errors name the token that was expected instead of a type. Each example below shows the exact text the compiler prints.</p>`
      + compBar()),
    section('err-lex-parse', 'Lexical and syntax errors',
      ex('errors/ch1001-unknown-escape')
      + ex('errors/ch1002-unterminated-str')
      + ex('errors/ch1003-bad-char')
      + ex('errors/ch1103-block-comment')
      + ex('errors/ch1104-missing-end')),
    section('err-program', 'Program structure and bindings',
      ex('errors/ch2001-no-main')
      + ex('errors/ch2003-dup-node')
      + ex('errors/ch2201-undefined-name')
      + ex('errors/ch2212-immut-assign')),
    section('err-types', 'Types, literals and operators',
      ex('errors/ch2210-lit-overflow')
      + ex('errors/ch2210-negative-literal')
      + ex('errors/ch2220-neg-pow')
      + ex('errors/ch2223-cond-not-bool')
      + ex('errors/ch2223-guard-non-bool')
      + ex('errors/ch1128-guard-fallback-not-last')
      + ex('errors/ch2221-void-expr')),
    section('err-runtime-data', 'Builtins, guards, records, collections and the arena limit',
      ex('errors/ch2226-extra-input')
      + ex('errors/ch2255-take-out-param-node')
      + ex('errors/ch2255-guard-target-needs-in')
      + ex('errors/ch2256-guard-unused-dest')
      + ex('errors/ch2227-exit-input')
      + ex('errors/ch2241-record-mut')
      + ex('errors/ch2250-hetero-array')
      + ex('errors/ch3001-arena-full')),
    section('err-catalog', 'All Stage 0 diagnostic codes',
      `<p>Every code below is printed with a reason and a fix. The message also names the type of the variable or value involved for the semantic codes (<code>CH2201</code> onwards, where a value exists); lexical, syntax, import and command-line codes have no value to type, so they name the expected token, file or option instead.</p>`
      + table(['Code', 'Phase', 'Meaning'], [
        [`${C('CH0002')}–${C('CH0005')}`, 'CLI / Backend', 'Missing file, invalid flags/target, or unsupported native emit condition'],
        [`${C('CH1001')}–${C('CH1003')}`, 'Lexer', 'Invalid number literal or unknown escape (<code>CH1001</code>), unterminated string/escape (<code>CH1002</code>), or unexpected/unclosed char token (<code>CH1003</code>)'],
        [`${C('CH1101')}–${C('CH1150')}`, 'Parser', 'Syntax error, missing <code>end</code> (<code>CH1104</code>), <code>&lt;-</code> arm without destination (<code>CH1123</code>), fallback guard arm that is not last (<code>CH1128</code>), empty guard (<code>CH1129</code>), trailing <code>|</code> in a guard (<code>CH1133</code>), file-scope <code>=</code> after <code>node main</code> (<code>CH1134</code>), non-node content in a <code>.nod</code> file (<code>CH1135</code>), <code>main</code> in a <code>.nod</code> file (<code>CH1136</code>), an <code>Import</code> after code (<code>CH1137</code>), a malformed <code>Import</code> line (<code>CH1138</code>), or max nesting (<code>CH1150</code>)'],
        [`${C('CH2001')}`, 'Semantic', 'Missing <code>node main</code> entry point'],
        [`${C('CH2003')}`, 'Semantic', 'Duplicate node, struct, record, port, or binding declaration'],
        [`${C('CH2005')}`, 'Semantic', 'Unknown node or type name'],
        [`${C('CH2006')}`, 'Semantic', 'A <code>.nod</code> file uses a node or type of the <code>.ouro</code> file (<code>.nod</code> files are compiled first)'],
        [`${C('CH2007')}`, 'Semantic', 'An <code>Import "File.nod"</code> names a file that does not exist'],
        [`${C('CH2008')}`, 'Semantic', 'An <code>Import</code> path that is not a relative <code>.nod</code> path (other extension, drive letter, leading <code>/</code>, <code>\\</code> or <code>:</code>)'],
        [`${C('CH2101')}`, 'Semantic (warning)', 'Node <code>Out[...]</code> port was never bound in the node body'],
        [`${C('CH2201')}`, 'Semantic', 'Undefined variable or symbol name'],
        [`${C('CH2202')}–${C('CH2209')}`, 'Semantic', 'Operator type mismatch (strings, bitwise, negation, ordering a string against a non-string <code>CH2207</code>, comparing different kinds <code>CH2208</code>, logic)'],
        [`${C('CH2210')}`, 'Semantic', 'Integer literal exceeds annotated type range, or float literal overflows <code>Float32</code>/<code>Float64</code>'],
        [`${C('CH2211')}–${C('CH2213')}`, 'Semantic', 'Undeclared assignment (<code>=</code>), immutable write (<code>CH2212</code>), or sticky/port type mismatch (<code>CH2213</code>)'],
        [`${C('CH2214')}–${C('CH2219')}`, 'Semantic', 'Wire arity mismatch (<code>-></code>, <code><-</code>, <code>-<</code>, <code>>-</code>), bracketed single feed-in (<code>CH2216</code>), or undeclared fork-out target (<code>CH2219</code>)'],
        [`${C('CH2220')}–${C('CH2225')}`, 'Semantic', 'Negative exponent (<code>CH2220</code>), void expr (<code>CH2221</code>), or non-bool while/guard condition (<code>CH2223</code>)'],
        [`${C('CH2226')}`, 'Semantic', 'More values supplied than the node declares in <code>In[...]</code>'],
        [`${C('CH2227')}`, 'Semantic', 'Arguments passed to <code>Exit</code>'],
        [`${C('CH2228')}–${C('CH2234')}`, 'Semantic', 'Iterative wire errors (<code>~<</code> arity/sources, <code><~</code>/<code>>~</code> target type, duplicate scatter target)'],
        [`${C('CH2240')}–${C('CH2246')}`, 'Semantic', 'Struct/record errors: constructor arity, <code>record</code> mutation (<code>CH2241</code>), unknown field, invoking type as node'],
        [`${C('CH2250')}–${C('CH2254')}`, 'Semantic', 'Collection errors: mixed array types (<code>CH2250</code>), invalid empty/port element type (<code>CH2252</code>), nested arrays (<code>CH2254</code>), mixed <code>>~</code> kinds'],
        [`${C('CH2257')}`, 'Semantic', 'A node on a call cycle (calls itself, or is part of a cycle of calls) has an untyped <code>Out[...]</code> port; write <code>Out[Type name]</code>'],
        [`${C('CH2255')}`, 'Semantic', '<code><-</code>, <code>>-</code>, or guard arm runs <code>Print</code> or a node declaring <code>In[...]</code> without inputs'],
        [`${C('CH2256')}`, 'Semantic', 'Guard destination before <code>-[</code> has no <code><-</code> arm'],
        [`${C('CH3001')}`, 'Runtime / Native', 'Runtime panic: 256 KiB native memory arena exhausted (exit code 3)']
      ])
      + related([['tokens-keywords', 'Keywords'], ['tokens-operators', 'Operators'], ['optimization', 'Optimization Guide']]))
  ]);
})();
