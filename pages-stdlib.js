/* Standard Library Reference: searchable index + Print & Exit entries. */
(() => {
  const {add, section, compBar, ex, table, note, related} = window.OURO_DOC_HELPERS;

  add('api', 'Standard Library Reference', 'Standard library index', 'Searchable index of every builtin sink and wiring convention in Chimera Stage 0.', [
    section('api-intro', 'Builtins in Stage 0',
      `<p>Stage 0 exposes two built-in runtime sinks: <code>Print</code> and <code>Exit</code>. Both are invoked via arrows (<code>-&gt;</code>, <code>-&lt;</code>, or bare statement <code>Exit</code>) rather than C-style function-call syntax.</p>`
      + `<div class="api-search"><input id="api-filter" type="search" placeholder="Filter builtins (e.g. Print, Exit, I/O)..." aria-label="Filter standard library"><div id="api-count" class="api-count"></div></div>`
      + `<div id="api-list"></div>`),
    section('api-pages', 'Detailed entries',
      table(['Builtin', 'Form', 'Behavior', 'Entry'], [
        ['<code>Print</code>', '<code>expr -&gt; Print</code> or <code>[a, b] -&lt; Print</code>', 'Writes formatted scalars, arrays, lists, or structs to stdout', '<a href="#stdlib-print">Print reference</a>'],
        ['<code>Exit</code>', '<code>Exit</code> or <code>-[ cond -&gt; Exit ]-</code>', 'Terminates process immediately with exit code <code>1</code>', '<a href="#stdlib-exit">Exit reference</a>']
      ]))
  ], {nav: 'Builtin Index'});

  add('stdlib-print', 'Standard Library Reference', 'Print', 'Write scalars, multi-item fork lists, arrays, lists, and structs to standard output.', [
    section('print-summary', 'Summary & syntax',
      `<p><code>Print</code> is a built-in sink. Feed a single expression with <code>expr -&gt; Print</code>, or feed multiple expressions sequentially with <code>[a, b, ...] -&lt; Print</code>. Neither form returns a value, and scalars print with no implicit trailing newline or space.</p>`
      + table(['Value kind', 'Output format emitted by Stage 0', 'Notes'], [
        ['<code>Int*</code> / <code>UInt*</code> / <code>Float*</code> / <code>char</code> / <code>string</code>', 'Raw textual value', 'No automatic newline'],
        ['<code>bool</code>', '<code>true</code> or <code>false</code>', 'Lowercase'],
        ['Empty array (<code>T[]</code>)', '<code>Empty array\\n</code>', 'Includes trailing newline'],
        ['Empty list (<code>T List[]</code>)', '<code>Empty list\\n</code>', 'Includes trailing newline'],
        ['Non-empty array / list', '<code>Index 0 [v0]\\nIndex 1 [v1]\\n...</code>', 'One line per element'],
        ['<code>struct node</code> / <code>record node</code>', 'Fields formatted in order, concatenated', 'No delimiters inserted']
      ])
      + compBar()),
    section('print-scalars-ex', 'Scalars and multi-item fork-in',
      ex('stdlib/print-scalars')),
    section('print-aggregates-ex', 'Arrays, lists, and structs',
      ex('stdlib/print-aggregates')),
    section('print-mistakes', 'Common mistakes & related',
      note('Do not write Print(x)', '<code>Print</code> is not a parenthesized function call. Always wire into it with <code>-&gt;</code> or <code>-&lt;</code>, and never try to assign from it with <code>&lt;-</code>.')
      + related([['stdlib-exit', 'Exit reference'], ['tokens-keywords/kw-print', 'Print keyword'], ['wiring', 'Wiring & Arrows']]))
  ], {nav: 'Print'});

  add('stdlib-exit', 'Standard Library Reference', 'Exit', 'Terminate the process immediately with exit code 1.', [
    section('exit-summary', 'Summary & syntax',
      `<p><code>Exit</code> immediately terminates execution with process exit code <code>1</code>. Any statements or wires that follow <code>Exit</code> (including top-level wires after <code>node main</code> if <code>Exit</code> runs inside <code>main</code>) do not execute.</p>`
      + compBar()),
    section('exit-direct-ex', 'Unconditional halt',
      ex('stdlib/exit-direct')),
    section('exit-guard-ex', 'Guarded halt on invalid state',
      ex('stdlib/exit-guard')),
    section('exit-mistakes', 'Common mistakes & related',
      note('Exit takes zero inputs', 'Feeding a status code such as <code>2 -&gt; Exit</code> fails compile time with <code>CH2227</code>. Stage 0 always exits with code <code>1</code>.', true)
      + related([['stdlib-print', 'Print reference'], ['guards', 'Guards Guide'], ['errors', 'Errors (CH2227)']]))
  ], {nav: 'Exit'});
})();
