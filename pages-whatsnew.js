/* What's New: the recent additions to Stage 0, each with a short example and a link to its guide section. */
(() => {
  const {add, section, compBar, ex, table, related, C} = window.OURO_DOC_HELPERS;
  const guide = (target, name) => `<p class="news-guide">Guide: <a href="#${target}">${name}</a></p>`;
  const jump = id => `<a href="#whats-new/${id}">details</a>`;

  add('whats-new', "What's New", "What's new in Ouroboros", 'Everything added to the language lately, each with a one-line description, a short example you can run in the Playground, and a link to its guide section.', [
    section('wn-summary', 'At a glance',
      `<p>These features are new. Pages and sections that carry the <span class="new-badge">NEW</span> badge in the sidebar and in the guide hold them, and every example below opens in the <a href="#playground">Playground</a>.</p>`
      + table(['New', 'Written as', 'Guide', 'Here'], [
        ['Print wire', C('-[ expr ]-> Print'), '<a href="#wiring/print-wire">Wiring</a>', jump('wn-print-wire')],
        ['Guard-assign print', C('x -[ c <- v ]-> Print'), '<a href="#guards/print-guard">Guards</a>', jump('wn-guard-print')],
        ['List literals', C('Int64 List[70, 85, 92]'), '<a href="#collections/indexing">Collections</a>', jump('wn-lists')],
        ['Indexing and element assignment', `${C('xs[i]')} ${C('xs[i] = v')}`, '<a href="#collections/indexing">Collections</a>', jump('wn-lists')],
        ['Insert, RemoveAt, Contains, Count', `${C('[i, v] -< xs.Insert')} ${C('xs.Count')}`, '<a href="#collections/indexing">Collections</a>', jump('wn-members')],
        ['For loop', C('~[i := 0]~[i < 3]~[i++]~>'), '<a href="#loops/for">Loops</a>', jump('wn-for')],
        ['For-each loop', C('~[ s : xs ]~>'), '<a href="#loops/foreach">Loops</a>', jump('wn-foreach')],
        ['break and continue', `${C('break')} ${C('continue')}`, '<a href="#loops/for">Loops</a>', jump('wn-break')],
        ['Growable lists', C('Int64 List[]'), '<a href="#collections/growth">Collections</a>', jump('wn-growth')],
        ['Wire chain', C('[17, 5] -< DivMod >- [q, r]'), '<a href="#wiring/chain">Wiring</a>', jump('wn-chain')],
        ['Conversions', `${C('Text')} ${C('Format')} ${C('-> Int64')} ${C('Int64.Parse')}`, '<a href="#types/conversions">Types</a>', jump('wn-conversions')],
        ['String members', `${C('s.Length')} ${C('s.Trim')} ${C('"," -> s.Split')} ${C('Join')}`, '<a href="#types/strings">Types</a>', jump('wn-strings')],
        ['Console and files', `${C('Args')} ${C('ReadLine')} ${C('ReadLines')} ${C('WriteLines')}`, '<a href="#types/io">Types</a>', jump('wn-io')],
        ['Math', `${C('Abs')} ${C('Min')} ${C('Max')} ${C('Clamp')} ${C('Sqrt')} ${C('Round')} ${C('Pi')}`, '<a href="#types/math">Types</a>', jump('wn-math')],
        ['Early return', '<code>return</code>', '<a href="#nodes/return">Nodes</a>', jump('wn-return')],
        ['Enum nodes', '<code>enum node Light</code> <code>Light.Red</code>', '<a href="#structs/enums">Structs</a>', jump('wn-enum')],
        ['Optional values', '<code>Int64? x := none</code> <code>??</code> <code>?.</code>', '<a href="#types/optionals">Types</a>', jump('wn-optional')],
        ['Result values', '<code>Int64 Result</code> <code>-&gt; Ok</code> <code>-&gt; Err</code> <code>r.ValueOr</code>', '<a href="#types/results">Types</a>', jump('wn-result')],
        ['Node values', '<code>f := node In[...] Out[...] ... end</code> <code>v -&gt; f</code>', '<a href="#nodes/node-values">Nodes</a>', jump('wn-node-values')],
        ['List queries', '<code>-&gt; xs.Where</code> <code>.Select</code> <code>.Any</code> <code>.Sum</code> <code>.Max</code> <code>.Sort</code> <code>.Reverse</code>', '<a href="#collections/queries">Collections</a>', jump('wn-list-queries')],
        ['Lists of lists', '<code>Int64 List[List[1, 2], List[3]]</code> <code>grid[i][j]</code> <code>grid[i][j] = v</code>', '<a href="#collections/nested">Collections</a>', jump('wn-nested-lists')],
        ['Maps and sets', '<code>string Int64 Map["a" : 1]</code> <code>m[k]</code> <code>Int64 Set[1, 2]</code> <code>.TryGet</code>', '<a href="#collections/maps">Collections</a>', jump('wn-maps')],
        ['Exit code and PrintError', `${C('code -> Exit')} ${C('PrintError')}`, '<a href="#types/exit-codes">Types</a>', jump('wn-exit')],
        ['Try / catch / finally', '<code>try T</code> <code>catch msg</code> <code>finally</code> <code>-&gt; Raise</code>', '<a href="#types/try-catch">Types</a>', jump('wn-try')],
        ['Reserved names', `${C('none')} ${C('Pi')} ${C('List')}`, '<a href="#bindings/node-names">Bindings</a>', jump('wn-reserved')],
        ['New errors', `${C('CH2269')} ${C('CH2270')} ${C('CH3003')} ${C('CH3004')} ${C('CH3005')}`, '<a href="#errors/err-catalog">Errors</a>', jump('wn-errors')]
      ])
      + compBar()),
    section('wn-print-wire', 'Print wire: -[ expr ]-> Print',
      `<p>Evaluates one expression and always prints it, so <code>-[ 32 &gt; 52 ]-&gt; Print</code> prints <code>false</code> instead of skipping.</p>`
      + ex('guide/print-wire')
      + guide('wiring/print-wire', 'Wiring &amp; arrows, Print wire'), true),
    section('wn-guard-print', 'Guard-assign: ]-> Print',
      `<p>An assignment guard can end with <code>]-&gt; Print</code>: it assigns as usual, then prints the final value of the destination.</p>`
      + ex('guide/print-wire-guard-assign')
      + guide('guards/print-guard', 'Conditionals &amp; guards, Printing the result'), true),
    section('wn-lists', 'List literals, indexing and element assignment',
      `<p>Write a filled list as <code>Int64 List[70, 85, 92]</code>, read an element with <code>xs[i]</code> and replace it with <code>xs[i] = v</code>, counting from 0.</p>`
      + ex('guide/collections-list-literal')
      + guide('collections/indexing', 'Arrays &amp; lists, List literals, indexing and editing'), true),
    section('wn-members', 'Insert, RemoveAt, Contains and Count',
      `<p>A list can put a value at an index, remove the element at an index, answer whether a value is present, and tell how many elements it holds.</p>`
      + ex('guide/collections-list-edit')
      + guide('collections/indexing', 'Arrays &amp; lists, List literals, indexing and editing'), true),
    section('wn-for', 'The for loop',
      `<p>Three parts (initialise, test, step) and a body: <code>~[i := 0]~[i &lt; 3]~[i++]~&gt; body</code>. The counter lives only inside the loop.</p>`
      + ex('guide/loops-for')
      + guide('loops/for', 'Loops &amp; iterations, For loops'), true),
    section('wn-foreach', 'The for-each loop',
      `<p>Visits every element of a list, an array or a range in order: <code>~[ s : scores ]~&gt; body</code>, or <code>~[ i, s : scores ]~&gt; body</code> to get the position too.</p>`
      + ex('guide/loops-foreach')
      + guide('loops/foreach', 'Loops &amp; iterations, For-each loops'), true),
    section('wn-break', 'break and continue',
      `<p><code>break</code> leaves the innermost loop and <code>continue</code> goes on to the next pass, from a line of their own or from a guard arm.</p>`
      + ex('guide/loops-for-break')
      + guide('loops/for', 'Loops &amp; iterations, For loops'), true),
    section('wn-growth', 'Lists grow as far as you need',
      `<p>A list has no fixed size, so a loop can add a hundred thousand elements, and copies of a list stay independent of the original.</p>`
      + ex('guide/collections-growth')
      + guide('collections/growth', 'Arrays &amp; lists, Lists grow as far as you need'), true),
    section('wn-chain', 'Wire chain: feed a node, split its outputs',
      `<p>A feed wire continues into <code>&gt;-</code>, so one line passes inputs to a node and stores several outputs into bindings: <code>[17, 5] -&lt; DivMod &gt;- [q, r]</code>.</p>`
      + ex('guide/wire-chain')
      + guide('wiring/chain', 'Wiring &amp; arrows, Wire chain'), true),
    section('wn-conversions', 'Text, Format, casts and Parse',
      `<p>Join values into text with <code>Text</code>, shape numbers with <code>Format</code> (<code>D</code>, <code>X</code>, <code>F</code>), cast between numbers and <code>char</code> with <code>-&gt; Type</code>, and read integers from text with <code>Int64.Parse</code> and <code>Int64.TryParse</code>.</p>`
      + ex('guide/conversions-text-format')
      + ex('guide/conversions-parse')
      + guide('types/conversions', 'Types &amp; sticky typing, Text, formatting, casts and parsing'), true),
    section('wn-strings', 'String members',
      `<p>A string knows its <code>Length</code>, can be trimmed and case-changed, indexed with <code>s[i]</code>, split, searched, cut, replaced and padded, and <code>Join</code> glues a list of values back into text. <code>IsDigit</code> and <code>IsLetter</code> test one character.</p>`
      + ex('guide/strings-members')
      + ex('guide/strings-split-words')
      + guide('types/strings', 'Types &amp; sticky typing, String members'), true),
    section('wn-io', 'Console, arguments and files',
      `<p>A program can read its arguments with <code>Args</code>, a line of input with <code>ReadLine</code> or <code>NextLine</code>, and read, write and delete text files with <code>ReadLines</code>, <code>WriteLines</code> and <code>DeleteFile</code>, using <code>TempDir</code> and <code>PathJoin</code> for paths.</p>`
      + ex('guide/io-console-and-files')
      + ex('guide/io-sum-file')
      + guide('types/io', 'Types &amp; sticky typing, Console, arguments and files'), true),
    section('wn-math', 'Math nodes and Pi',
      `<p><code>Abs</code>, <code>Min</code>, <code>Max</code> and <code>Clamp</code> work on numbers of one type; <code>Sqrt</code>, <code>Floor</code>, <code>Ceil</code> and <code>Round</code> work on <code>Float64</code> values; <code>Pi</code> is the constant 3.141592653589793.</p>`
      + ex('guide/math-nodes')
      + ex('guide/math-rounding')
      + guide('types/math', 'Types &amp; sticky typing, Math'), true),
    section('wn-exit', 'Exit codes and PrintError',
      `<p><code>code -&gt; Exit</code> stops the program with the status you choose, and <code>PrintError</code> writes like <code>Print</code> but to standard error.</p>`
      + ex('guide/exit-codes')
      + guide('types/exit-codes', 'Types &amp; sticky typing, Exit codes and standard error'), true),
    section('wn-return', 'Early return',
      `<p><code>return</code> leaves a node at once, from inside any loop, and <code>-[ cond -&gt; return ]-</code> leaves only when the condition holds.</p>`
      + ex('guide/return-early')
      + guide('nodes/return', 'Nodes &amp; programs, Leaving a node early with return'), true),
    section('wn-enum', 'Enum nodes',
      `<p><code>enum node</code> names a fixed set of states; a member is written <code>Light.Red</code>, compares with <code>==</code>, prints as its name and casts to its number.</p>`
      + ex('guide/enum-states')
      + guide('structs/enums', 'Structs &amp; records, Enum nodes'), true),
    section('wn-optional', 'Optional values',
      `<p>A type with <code>?</code> holds a value or <code>none</code>; <code>??</code> supplies a fallback and <code>?.</code> reads a member only when there is a value.</p>`
      + ex('guide/optional-find')
      + guide('types/optionals', 'Types, Optional values'), true),
    section('wn-result', 'Result values',
      `<p>A <code>T Result</code> holds a value or an error message. <code>-&gt; Ok</code> and <code>-&gt; Err</code> make one, <code>IsOk</code>, <code>Error</code> and <code>Value</code> read it, and <code>r.ValueOr</code> supplies a fallback.</p>`
      + ex('guide/result-safe-divide')
      + guide('types/results', 'Types, Result values'), true),
    section('wn-node-values', 'Node values',
      `<p>A node written without a name after <code>:=</code> is a value: keep it in a binding, pass it to a <code>node</code> port, return it and call it with <code>v -&gt; f</code>. It shares the bindings it names with the node around it.</p>`
      + ex('guide/node-value-adder')
      + guide('nodes/node-values', 'Nodes, Node values'), true),
    section('wn-list-queries', 'List queries',
      `<p>A list or array can be filtered, mapped, tested, totalled and sorted: <code>hot := isHot -&gt; temps.Where</code>, <code>twice -&gt; temps.Select</code>, <code>.Any</code>, <code>.All</code>, <code>temps.Sum</code>, <code>.Max</code>, <code>.Min</code>, <code>.Average</code>, and in place <code>hot.Sort</code> and <code>hot.Reverse</code>.</p>`
      + ex('guide/list-queries')
      + guide('collections/queries', 'Collections, Filter, map, total and sort a list'), true),
    section('wn-nested-lists', 'Lists of lists',
      `<p>A list can hold rows: <code>grid := Int64 List[List[1, 2, 3], List[4, 5, 6]]</code>. <code>grid[1][2]</code> reads a cell, <code>grid[1][2] = 60</code> writes it, a row read from the grid is a separate copy, and <code>grid.Count</code>, <code>Insert</code>, <code>RemoveAt</code>, <code>Where</code>, <code>Select</code>, <code>Any</code>, <code>All</code> and <code>Reverse</code> work on the rows.</p>`
      + ex('guide/nested-lists')
      + guide('collections/nested', 'Collections, Lists of lists'), true),
    section('wn-maps', 'Maps and sets',
      `<p>A map pairs keys with values and a set holds each value once: <code>stock := string Int64 Map["bolt" : 40, "nut" : 25]</code>, <code>stock["washer"] = 100</code>, <code>stock.Count</code>, <code>"rivet" -&gt; stock.TryGet</code> (an optional), <code>"nut" -&gt; stock.ContainsKey</code>, <code>"nut" -&gt; stock.Remove</code>, <code>seen := Int64 Set[3, 1]</code>, <code>x -&gt; seen.Add</code>, <code>x -&gt; seen.Contains</code>. <code>~[ key, value : m ]~&gt;</code> walks a map and <code>~[ item : s ]~&gt;</code> a set, in insertion order; <code>m.Keys</code>, <code>m.Values</code> and <code>s.Items</code> are lists.</p>`
      + ex('guide/maps-and-sets')
      + guide('collections/maps', 'Collections, Maps and sets'), true),
    section('wn-try', 'Try, catch, finally and Raise',
      `<p><code>r := try Int64</code> … <code>n -&gt; Ok</code> / <code>catch msg</code> / <code>msg -&gt; Err</code> / <code>finally</code> / <code>end</code> builds a Result. Bare <code>try</code> is for side effects. <code>"s" -&gt; Raise</code> raises; a guard <code>-&gt; Raise</code> uses <code>raised</code>; rethrow with <code>msg -&gt; Raise</code>. Finally runs before Raise, <code>return</code> and <code>Exit</code>. Uncaught Raise is <code>CH3015</code>.</p>`
      + ex('guide/try-typed-result')
      + ex('guide/try-bare-catch')
      + guide('types/try-catch', 'Types, Try / catch'), true),
    section('wn-reserved', 'Reserved names: none, Pi and List',
      `<p>Three words already mean something, so no binding, port, loop name or struct field can be spelled like them: <code>none</code> is the absent value (<code>CH2313</code>), <code>Pi</code> is the constant (<code>CH2285</code>) and <code>List</code> starts a list type (<code>CH2318</code>). Pick another name, such as <code>nothing</code>, <code>pi</code> or <code>rows</code>.</p>`
      + ex('errors/ch2313-binding-named-none')
      + ex('errors/ch2285-binding-named-pi')
      + ex('errors/ch2318-list-is-a-reserved-name')
      + guide('bindings/node-names', 'Variables &amp; bindings, Names that belong to nodes'), true),
    section('wn-errors', 'New errors',
      `<p>The new features come with their own diagnostics. A run-time code stops the program with exit status 2 and names the list or the bound involved; a compile code points at the line.</p>`
      + table(['Code', 'When it appears', 'Guide'], [
        [C('CH2269'), 'A range with a negative literal bound counts as an unsigned type, such as <code>-1..limit</code> with a <code>UInt64</code> bound', '<a href="#loops/range-sign">Ranges with a negative bound</a>'],
        [C('CH3005'), 'The same range, when the negative bound is not a literal: found before the first pass', '<a href="#loops/range-sign">Ranges with a negative bound</a>'],
        [`${C('CH2271')}&ndash;${C('CH2278')}`, 'A node named like <code>Text</code> or a cast, an intrinsic used as a statement, a bad <code>Text</code> input, a <code>Format</code> specification that is not a literal, is unknown or does not fit the value, a cast that cannot apply, or the wrong number of inputs', '<a href="#types/conversions">Text, formatting, casts and parsing</a>'],
        [C('CH3006'), '<code>Int64.Parse</code> reads text that is not an integer', '<a href="#types/conversions">Text, formatting, casts and parsing</a>'],
        [`${C('CH2279')}&ndash;${C('CH2283')}`, 'A string member that does not exist, is written the wrong way, gets the wrong number or type of inputs, is used as a statement, or a string position that is assigned', '<a href="#types/strings">String members</a>'],
        [`${C('CH3009')} ${C('CH3010')} ${C('CH3011')}`, 'A file that cannot be read, written or deleted', '<a href="#types/io">Console, arguments and files</a>'],
        [`${C('CH2284')}&ndash;${C('CH2286')}`, 'A math node given a value that is not a number, values of two types or too few values, or a binding, port or field named <code>Pi</code>', '<a href="#types/math">Math</a>'],
        [`${C('CH3007')} ${C('CH3008')}`, 'A string position or <code>Substring</code> range outside the string, or an empty separator or pattern for <code>Split</code> or <code>Replace</code>', '<a href="#types/strings">String members</a>'],
        [C('CH2227'), 'An exit code that is not one integer, such as <code>"2" -&gt; Exit</code>, or <code>Exit</code> fed by an arrow other than a single <code>-&gt;</code>', '<a href="#types/exit-codes">Exit codes and standard error</a>'],
        [`${C('CH1158')} ${C('CH1159')} ${C('CH2290')}&ndash;${C('CH2294')}`, 'An enum member that is not a name on its own line, an enum with no member, a repeated enum member, an unknown member, an enum name used as a node or value, an enum inside a list or array, or an operator other than <code>==</code> and <code>!=</code> on enum values', '<a href="#structs/enums">Enum nodes</a>'],
        [`${C('CH2295')}&ndash;${C('CH2300')} ${C('CH1160')}`, 'An unsupported optional type, <code>none</code> with no type, <code>??</code> or <code>?.</code> on a value that is not optional, an operator or plain <code>.</code> on an optional, a fallback of the wrong type, comparing a plain value with <code>none</code>, or a stray <code>?</code>', '<a href="#types/optionals">Optional values</a>'],
        [C('CH2313'), 'A binding, port, loop name or struct field named <code>none</code>', '<a href="#types/optionals">Optional values</a>'],
        [`${C('CH1163')} ${C('CH2324')}&ndash;${C('CH2327')} ${C('CH3015')}`, 'A malformed try/catch/finally, a bad Raise, a bare try used as a value or a typed try as a statement, a missing Result yield, a bad catch name, or an uncaught Raise', '<a href="#types/try-catch">Try / catch</a>'],
        [`${C('CH2301')}&ndash;${C('CH2305')} ${C('CH3012')}`, 'A result with an unsupported payload type, <code>Ok</code> or <code>Err</code> given a value they cannot take, <code>Err</code> with no result type, a whole result printed, a misused <code>ValueOr</code> or field member, or the value of an error result read', '<a href="#types/results">Result values</a>'],
        [`${C('CH2306')}&ndash;${C('CH2312')}`, 'A node value with no input, no output or several, or an untyped port, a binding of one that is assigned, one used as a plain value, a call with the wrong number of inputs, or a call written where a node name stands', '<a href="#nodes/node-values">Node values</a>'],
        [`${C('CH2287')}&ndash;${C('CH2289')}`, 'A <code>return</code> before an output has a value, a value wired into <code>return</code>, or <code>return</code> outside a node', '<a href="#nodes/return">Leaving a node early</a>'],
        [`${C('CH2314')}&ndash;${C('CH2317')} ${C('CH3013')}`, 'A list query given something other than a node value, a node that does not give a bool, <code>Sort</code>, <code>Max</code> or <code>Min</code> of a type with no order, <code>Sum</code> or <code>Average</code> of something that is not a number, or <code>Max</code>, <code>Min</code> or <code>Average</code> of an empty list', '<a href="#collections/queries">Filter, map, total and sort a list</a>'],
        [`${C('CH2318')} ${C('CH1161')}`, 'A binding, port or loop name spelled <code>List</code>, or a short <code>List[...]</code> row outside a list literal', '<a href="#collections/nested">Lists of lists</a>'],
        [`${C('CH1162')} ${C('CH2319')}&ndash;${C('CH2323')} ${C('CH3014')}`, 'A map entry without the colon, a key type that is not an integer, <code>bool</code>, <code>char</code> or <code>string</code>, a member a map or set does not have, <code>Add</code> or <code>Remove</code> used for a value, a repeated literal key, a for-each with the wrong number of names, or a key that is not in the map', '<a href="#collections/maps">Maps and sets</a>'],
        [C('CH2270'), 'A binding, port, loop counter or for-each name is spelled like a node', '<a href="#bindings/node-names">Names that belong to nodes</a>'],
        [C('CH3003'), 'A list or array position outside the collection', '<a href="#collections/indexing">List literals, indexing and editing</a>'],
        [C('CH3004'), 'A list or array is changed while a for-each loop is still going over it', '<a href="#loops/foreach">For-each loops</a>'],
        [`${C('CH1139')} ${C('CH1145')}&ndash;${C('CH1147')}`, 'A print wire with an empty bracket, a value before <code>-[</code>, a second expression, or a target other than <code>Print</code>', '<a href="#wiring/print-wire">Print wire</a>'],
        [`${C('CH1151')}&ndash;${C('CH1157')}`, 'A for or for-each header with an empty part, the wrong number of parts or names, or a missing <code>]~[</code>', '<a href="#loops/for">For loops</a>'],
        [`${C('CH2258')}&ndash;${C('CH2263')} ${C('CH2266')}`, 'Indexing something that is not a collection, a non-integer index, or a list member used the wrong way', '<a href="#collections/edge-cases">Arrays &amp; lists, edge cases</a>'],
        [`${C('CH2264')}&ndash;${C('CH2265')}`, '<code>break</code> or <code>continue</code> outside a loop, or with a value wired in', '<a href="#loops/edge-cases">Loops, edge cases</a>'],
        [`${C('CH2267')}&ndash;${C('CH2268')}`, 'Assigning to a for-each element, or looping over something that is not a list, array or range', '<a href="#loops/foreach">For-each loops</a>']
      ])
      + ex('errors/ch2269-range-negative-unsigned')
      + ex('errors/ch2270-binding-named-like-node')
      + ex('errors/ch2227-exit-input')
      + ex('errors/ch2287-return-before-output')
      + ex('errors/ch2291-unknown-enum-member')
      + ex('errors/ch2296-none-without-a-type')
      + ex('errors/ch2313-binding-named-none')
      + ex('errors/ch2303-err-without-a-type')
      + ex('errors/ch2309-node-value-reassigned')
      + related([['errors/err-catalog', 'Every diagnostic code'], ['errors', 'Errors & diagnostics']]), true)
  ], {first: true, pinned: true, badge: 'NEW', nav: "What's New"});
})();
