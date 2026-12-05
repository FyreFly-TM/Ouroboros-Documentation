/* Standard Library Reference: searchable index + Print, PrintError & Exit entries. */
(() => {
  const {add, section, compBar, ex, table, note, related} = window.OURO_DOC_HELPERS;

  add('api', 'Standard Library Reference', 'Standard library index', 'A searchable index of every builtin: the sinks, the conversions, the string, console, file and math nodes, and the members of lists, maps and sets.', [
    section('api-intro', 'Builtins in Stage 0',
      `<p>The builtin sinks are <code>Print</code>, <code>PrintError</code> and <code>Exit</code>. You feed <code>Print</code> and <code>PrintError</code> with an arrow (<code>-&gt;</code> or <code>-&lt;</code>), and write <code>Exit</code> as a bare statement or give it a status with <code>code -&gt; Exit</code>. None of them uses C-style call syntax. The index below also lists the other builtins: conversions, string members, console and files, math, results, and the members of lists, maps and sets. Each entry links to its guide section, which has runnable examples.</p>`
      + `<div class="api-search"><input id="api-filter" class="api-filter" type="search" placeholder="Filter builtins (e.g. Print, Parse, Math, Maps)..." aria-label="Filter standard library"><div id="api-count" class="api-count"></div></div>`
      + `<div id="api-list"></div>`),
    section('api-pages', 'Detailed entries',
      table(['Builtin', 'Form', 'Behavior', 'Entry'], [
        ['<code>Print</code>', '<code>expr -&gt; Print</code> or <code>[a, b] -&lt; Print</code>', 'Writes formatted scalars, arrays, lists, or structs to stdout', '<a href="#stdlib-print">Print reference</a>'],
        ['<code>PrintError</code>', '<code>expr -&gt; PrintError</code> or <code>[a, b] -&lt; PrintError</code>', 'Writes the same text as <code>Print</code> to standard error', '<a href="#stdlib-printerror">PrintError reference</a>'],
        ['<code>Exit</code>', '<code>Exit</code>, <code>code -&gt; Exit</code> or <code>-[ cond -&gt; Exit ]-</code>', 'Stops the program at once with status <code>1</code>, or with the integer you give', '<a href="#stdlib-exit">Exit reference</a>']
      ]))
  ], {nav: 'Builtin Index'});

  add('stdlib-print', 'Standard Library Reference', 'Print', 'Write scalars, multi-item fork lists, arrays, lists, and structs to standard output.', [
    section('print-summary', 'Summary & syntax',
      `<p><code>Print</code> is a built-in sink. Feed a single expression with <code>expr -&gt; Print</code>, or feed multiple expressions sequentially with <code>[a, b, ...] -&lt; Print</code>. Neither form returns a value, and scalars print with no implicit trailing newline or space.</p>`
      + table(['Value kind', 'Output', 'Notes'], [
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
    section('print-mistakes', 'Pitfalls',
      note('Do not write Print(x)', '<code>Print</code> is not a function you call with parentheses. Wire values into it with <code>-&gt;</code> or <code>-&lt;</code>. It has no outputs, so <code>&lt;-</code> cannot read from it.')
      + related([['stdlib-printerror', 'PrintError reference'], ['stdlib-exit', 'Exit reference'], ['tokens-keywords/kw-print', 'Print keyword'], ['wiring', 'Wiring & Arrows']]))
  ], {nav: 'Print'});

  add('stdlib-printerror', 'Standard Library Reference', 'PrintError', 'Write scalars, multi-item fork lists, arrays, lists, and structs to standard error.', [
    section('printerror-summary', 'Summary & syntax',
      `<p><code>PrintError</code> is a built-in sink that works exactly like <code>Print</code> but writes to standard error. Every form of <code>Print</code> works: <code>expr -&gt; PrintError</code>, <code>[a, b, ...] -&lt; PrintError</code>, <code>-[ expression ]-&gt; PrintError</code>, <code>list ~&gt; PrintError</code>. Text is UTF-8 and no newline is added. Standard output and standard error are separate streams, so a terminal may mix them in any order, but each keeps the order of the program. Like <code>Print</code>, it has no output: <code>x := 1 -&gt; PrintError</code> is an error.</p>`
      + compBar()),
    section('printerror-ex', 'A warning next to the normal output',
      ex('stdlib/print-error')),
    section('printerror-mistakes', 'Pitfalls',
      note('PrintError is not a log level', 'It only picks the stream. A guard arm cannot run <code>PrintError</code> because an arm runs a node with no inputs; put the call in a node, as in the exit-code example.')
      + related([['stdlib-print', 'Print reference'], ['stdlib-exit', 'Exit reference'], ['types/exit-codes', 'Exit codes and standard error']]))
  ], {nav: 'PrintError'});

  add('stdlib-exit', 'Standard Library Reference', 'Exit', 'Stop the program at once, with status 1 or with an integer you choose.', [
    section('exit-summary', 'Summary & syntax',
      `<p><code>Exit</code> on its own line stops the program with status <code>1</code>. <code>code -&gt; Exit</code> stops it with the integer <code>code</code>: the status is the low eight bits, so <code>256</code> is <code>0</code> and <code>-1</code> is <code>255</code>. <code>0 -&gt; Exit</code> is a success. Any statements or wires that follow (including the rest of every node that called this one) do not execute.</p>`
      + compBar()),
    section('exit-direct-ex', 'Unconditional halt',
      ex('stdlib/exit-direct')),
    section('exit-code-ex', 'Halt with a chosen status',
      ex('stdlib/exit-code')),
    section('exit-guard-ex', 'Guarded halt on invalid state',
      ex('stdlib/exit-guard')),
    section('exit-mistakes', 'Pitfalls',
      note('The code must be one integer', 'A float, string, bool, char or collection as the code, a list of values, or any arrow other than a single <code>-&gt;</code> is <code>CH2227</code>.', true)
      + related([['stdlib-print', 'Print reference'], ['stdlib-printerror', 'PrintError reference'], ['guards', 'Guards Guide'], ['errors', 'Errors (CH2227)']]))
  ], {nav: 'Exit'});
})();
