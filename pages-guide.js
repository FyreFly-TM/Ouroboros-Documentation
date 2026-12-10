/* Language Guide pages. Each page has a concept, a minimal example, richer examples, edge cases, and interactions. */
(() => {
  const {add, section, compBar, ex, table, note, related, C} = window.OURO_DOC_HELPERS;

  add('nodes', 'Language Guide', 'Nodes & programs', 'Every program starts at node main and composes named computation units with explicit In and Out ports.', [
    section('concept', 'Concept',
      `<p>A <code>node</code> is the unit of reusable behavior in Ouroboros. It plays the role of a function in C++, C#, or Python, but its inputs and outputs are declared as <code>In[...]</code> and <code>Out[...]</code> ports and connected with arrows. Execution begins at <code>node main</code> (<code>main</code> may also declare <code>Out[...]</code> ports read by top-level wires after it finishes).</p>`
      + compBar()),
    section('minimal', 'Minimal example',
      `<p>The smallest runnable program defines <code>node main</code> and ends it with <code>end</code>.</p>`
      + ex('guide/nodes-minimal')),
    section('richer', 'Ports, optional port types, and multi-file modules',
      `<p>A helper node receives inputs through <code>In[...]</code> (mutable locals initialized from the caller&#39;s arguments) and produces outputs by declaring each <code>Out[...]</code> name inside the body with <code>:=</code> or <code>=:</code>. Each port entry can be untyped and polymorphic (<code>In[x] Out[y]</code>) or carry an optional type prefix (<code>In[bool isCritical, Int32 retries, string label] Out[string line]</code>), including scalars, arrays (<code>T[]</code>), lists (<code>T List</code>), and <code>struct</code>/<code>record</code> types.</p>`
      + ex('guide/nodes-ports')
      + `<p>Typed ports check call-site arguments and body output bindings statically (<code>CH2213</code> for type mismatch, <code>CH2210</code> for out-of-range bare literals) and fix the parameter&#39;s sticky type inside the body.</p>`
      + ex('guide/nodes-typed-ports')
      + `<p>Nodes can be split across files with <code>Import "File.nod"</code> lines at the top of a file, before any node (<code>CH1137</code> otherwise). The path is a quoted string relative to the importing file. Only imported <code>.nod</code> files are compiled; a <code>.nod</code> file that is not imported is ignored, even in the same directory. A <code>.nod</code> file may import other <code>.nod</code> files, and every file is loaded once, even through a cycle. A missing file is <code>CH2007</code>, a path that is not a relative <code>.nod</code> path is <code>CH2008</code>, and a malformed line, such as a lowercase <code>import</code>, is <code>CH1138</code>. The imported files are compiled first, together, and the <code>.ouro</code> file is compiled against them: <code>.nod</code> nodes are public helpers that the <code>.ouro</code> file and other <code>.nod</code> files can call, but a <code>.nod</code> node can never call a node or use a type that only the <code>.ouro</code> file declares (<code>CH2006</code>), because <code>.nod</code> files are not meant to call <code>.ouro</code> nodes. Errors in the <code>.nod</code> files are reported before errors in the <code>.ouro</code> file, and node names must be unique across the program (<code>CH2003</code>, reported at the later declaration, which is the <code>.ouro</code> copy when the other is in a <code>.nod</code> file). A node of one <code>.ouro</code> file is not visible to a different <code>.ouro</code> file, even in the same directory (<code>CH2005</code>). A <code>.nod</code> file may contain only <code>Import</code> lines, <code>node</code>, <code>struct node</code> and <code>record node</code> declarations and comments; any other file-scope content, such as a binding, a wire or <code>Exit</code>, is <code>CH1135</code>, and a node named <code>main</code> in a <code>.nod</code> file is <code>CH1136</code>: <code>main</code> belongs to the <code>.ouro</code> file.</p>`
      + ex('guide/nodes-multifile')),
    section('defaults', 'Default and named arguments',
      `<p>An <code>In</code> port may end with <code>:= value</code>. Callers may omit that port, or name another with <code>port &lt;- value</code> inside the argument list. Ports without a default stay required; too many values is still <code>CH2226</code>.</p>`
      + ex('guide/default-named-args'), true),
    section('overloads', 'Overloads',
      `<p>The same node name may be declared more than once when the <code>In</code> lists differ in count or types. Identical lists stay <code>CH2003</code>. The call picks the matching overload from the fed values.</p>`
      + ex('guide/overloads'), true),
    section('generics', 'Generics',
      `<p>A <code>For[...]</code> clause between the node name and <code>In</code> declares type parameters: <code>For[T]</code> or <code>For[Comparable T]</code>. Ports may use <code>T</code>, <code>T List</code> / <code>T[]</code> and <code>T?</code>. Each call infers <code>T</code> from the fed values. <code>Comparable</code> allows <code>&lt; &gt; &lt;= &gt;=</code> on <code>T</code>; without it, ordering is <code>CH2337</code>.</p>`
      + ex('guide/generics')
      + ex('errors/ch2337-generic-not-comparable'), true),
    section('visibility', 'Private nodes and Import As',
      `<p>A <code>.nod</code> file may hide helpers with <code>private node</code> (visible only in that file; <code>CH2341</code> from outside). <code>Import "file.nod" As Name</code> puts that file&#39;s public nodes under <code>Name.</code> instead of the flat namespace. Call them as <code>x -&gt; Name.Node</code>. <code>private</code> in a <code>.ouro</code> file is <code>CH1167</code>.</p>`
      + ex('guide/visibility')
      + ex('errors/ch2341-private-from-outside')
      + ex('errors/ch1167-private-in-ouro'), true),
    section('return', 'Leaving a node early with return',
      `<p><code>return</code> on a line of its own stops the node at that point: nothing after it runs, even from inside loops, and the node completes with its outputs as they are. Write it as a guard arm, <code>-[ cond -&gt; return ]-</code>, to leave only when a condition holds. Every <code>Out</code> port must already have a value at the <code>return</code>, so set a default first.</p>`
      + ex('guide/return-early')
      + `<p>The caller carries on after the call, and <code>return</code> in <code>main</code> ends <code>main</code> normally (status <code>0</code>); <code>Exit</code> is what stops the whole program. A <code>return</code> before an output has a value is <code>CH2287</code>, a value wired into it is <code>CH2288</code>, and a <code>return</code> outside a node is <code>CH2289</code>.</p>`
      + ex('errors/ch2287-return-before-output'), true),
    section('node-values', 'Node values: node ... end as a value',
      `<p>A node written without a name, after <code>:=</code>, is a value you can keep in a binding, pass to another node and call. <code>f := node In[Int64 x] Out[Int64 y] ... end</code> needs at least one <code>In</code> port, exactly one <code>Out</code> port, and a type on every port. The type of a port that takes or returns one is <code>node</code>. Call it with a wire, <code>v -&gt; f</code> or <code>[a, b] -&lt; f</code>, in a declaration or an assignment.</p>`
      + ex('guide/node-value-adder')
      + `<p>The node value keeps the bindings it names from the node around it: it shares them, it does not copy them, so a change made inside it is seen outside, and a change made outside before the call is seen inside. It keeps them for as long as it exists, even after the node that made it has finished. Each time the line that makes it runs, it is a new node value with its own captured bindings. A port a node value declares hides an outer name that is spelled the same.</p>`
      + ex('guide/node-value-compose-and-counter')
      + `<p>A node value has no In port: <code>CH2306</code>. It has no <code>Out</code> port or several: <code>CH2307</code>. A port has no type: <code>CH2308</code>. A binding that holds a node value cannot be assigned or changed: <code>CH2309</code>. A node value can be bound, passed to a <code>node</code> port and returned in a <code>node</code> <code>Out</code> port; used as an operand, a list item, in <code>Print</code> or in a comparison it is <code>CH2310</code>. The wrong number of inputs is <code>CH2311</code>, and a call written where a node name stands, such as a statement on its own, is <code>CH2312</code>; keep the output with <code>r := 1 -&gt; f</code>. Lists, struct fields and optionals of node values are not supported, nor is calling a node value that was returned by a call through another node value.</p>`
      + ex('errors/ch2306-node-value-without-an-input')
      + ex('errors/ch2309-node-value-reassigned')
      + ex('errors/ch2310-print-a-node-value'), true),
    section('edge-cases', 'Edge cases',
      `<p>Leaving an <code>Out[...]</code> port unset on a path that runs emits a <code>CH2101</code> warning and skips downstream consumers wired from that output. Duplicate node or port names fail with <code>CH2003</code>, and unknown port types fail with <code>CH2005</code> (or <code>CH2252</code> for unknown collection element types).</p>`
      + ex('guide/nodes-unset-out')
      + `<p>A node that calls itself, or that is part of a cycle of calls (<code>A</code> calls <code>B</code> and <code>B</code> calls <code>A</code>), must declare a type on every <code>Out</code> port, such as <code>Out[Int64 r]</code>. An untyped one is <code>CH2257</code>; the message names the node and the port and suggests <code>Out[Type name]</code>.</p>`
      + ex('errors/ch2257-recursive-untyped-out')
      + ex('guide/nodes-recursive-typed')),
    section('interactions', 'Interactions with other features',
      `<p>Every wiring arrow (<code>-&gt;</code>, <code>-&lt;</code>, <code>&lt;-</code>, <code>&gt;-</code>) works with nodes. A zero-input node can be the target of a statement guard arm (<code>-[ c -&gt; Helper ]-</code>), a parameterized node can be driven by a loop (<code>0..n ~&gt; Helper</code>), and a multi-output node can fill several lists at once through <code>&gt;~</code>.</p>`
      + related([['wiring', 'Wiring & Arrows'], ['bindings', 'Variables & Bindings'], ['tokens-keywords/kw-node', 'node keyword']]))
  ]);

  add('bindings', 'Language Guide', 'Variables & bindings', 'Mutable (:=), immutable (=:), reassignment (=), and sticky types.', [
    section('concept', 'Concept',
      `<p>Ouroboros separates <strong>declaring</strong> a variable from <strong>updating</strong> it. <code>:=</code> creates a mutable binding, <code>=:</code> creates an immutable binding, and <code>=</code> reassigns an existing mutable binding. A binding&#39;s type is <em>sticky</em>: once inferred or annotated, it never changes.</p>`
      + table(['Form', 'Meaning', 'Reassignable?'], [
        [`${C('x := 10')}`, 'Declare mutable binding (type inferred as <code>Int64</code>)', 'Yes (with <code>=</code>)'],
        [`${C('x =: 10')}`, 'Declare immutable binding', 'No (<code>CH2212</code>)'],
        [`${C('Int64 n := 10')}`, 'Explicit type + mutable declare', 'Yes (same type)'],
        [`${C('x = 20')}`, 'Reassign existing mutable binding', 'n/a'],
        [`${C('x += 5')}`, 'Compound update (<code>x = x + 5</code>); also <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code> <code>&amp;=</code> <code>|=</code> <code>^=</code> <code>&lt;&lt;=</code> <code>&gt;&gt;=</code>', 'Yes']
      ])
      + compBar()),
    section('minimal', 'Minimal example',
      ex('guide/bindings-mut-immut')),
    section('compound', 'Compound assignment',
      `<p>Each compound operator glues a binary operator to <code>=</code>: <code>x += y</code> means <code>x = x + y</code>. The same forms write struct fields and list or map elements, and they are legal in a for-loop step slot.</p>`
      + ex('guide/compound-assign'), true),
    section('richer', 'Top-level bindings and explicit width types',
      `<p>Bindings and wires can also sit at top level, outside any <code>node</code>. Top-level bindings are initialized before <code>node main</code> runs, and top-level wires run after it finishes.</p>`
      + ex('guide/bindings-toplevel')
      + `<p>Annotating a narrower integer type like <code>Int8</code> pins the binding&#39;s width so overflow wraps modulo 2<sup>8</sup> rather than widening.</p>`
      + ex('guide/bindings-typed-wrap')),
    section('edge-cases', 'Edge cases',
      `<p>Assigning to an immutable <code>=:</code> variable produces <code>CH2212</code>. Redeclaring a variable in the same scope with <code>:=</code> triggers <code>CH2003</code>, and assigning with <code>=</code> before declaring triggers <code>CH2211</code>.</p>`
      + ex('guide/bindings-rebind-immut')
      + `<p>At top level, a <code>=</code> (or field assignment) is allowed only <em>above</em> <code>node main</code>, because top-level bindings are set up before <code>main</code> runs. Written after <code>node main</code> it is <code>CH1134</code>: put it above <code>node main</code> or inside a node body. Declarations with <code>:=</code> and <code>=:</code> after <code>node main</code> stay valid.</p>`
      + ex('errors/ch1134-file-scope-assign-after-main')),
    section('node-names', 'Names that belong to nodes',
      `<p>A node name is taken for the whole program. A binding, a <code>In[...]</code> or <code>Out[...]</code> port, a for-loop counter or a for-each name that is spelled like a node (yours, a struct or record, or the builtins <code>Print</code> and <code>Exit</code>) is <code>CH2270</code>, so <code>-&gt; Letter</code> and <code>Letter -&gt; ...</code> never read two ways. A name that differs only in case, such as <code>letter</code>, is a different name and is accepted.</p>`
      + ex('errors/ch2270-binding-named-like-node')
      + `<p>Three words are reserved for the language, and no binding, port, loop name or struct field may be spelled like them: <code>none</code> (<code>CH2313</code>), <code>Pi</code> (<code>CH2285</code>) and <code>List</code> (<code>CH2318</code>). A node cannot take the name of a built-in either: <code>Text</code>, <code>Format</code>, the casts and <code>Pi</code> are <code>CH2271</code>.</p>`
      + ex('errors/ch2313-binding-named-none')
      + ex('errors/ch2285-binding-named-pi')
      + ex('errors/ch2318-list-is-a-reserved-name'), true),
    section('interactions', 'Interactions with other features',
      `<p>Mutable bindings (including <code>In[...]</code> ports inside a node body) can be updated by <code>=</code>, compound operators such as <code>+=</code>, <code>++</code>/<code>--</code>, <code>x -[ cond &lt;- a | &lt;- b ]</code>, <code>Source &gt;- [a, b]</code>, and <code>xs &lt;~ Producer</code>.</p>`
      + related([['types', 'Types & Sticky Typing'], ['guards', 'Conditionals & Guards'], ['tokens-operators/op-coloneq', ':= operator'], ['tokens-operators/op-plus-eq', '+=']]))
  ], {badge: 'NEW'});

  add('types', 'Language Guide', 'Types & sticky typing', 'Fixed-width integers, floats, bool, char, string, promotion rules, and sticky types.', [
    section('concept', 'Concept',
      `<p>Every expression has a static type in Stage 0: signed integers (<code>Int8</code>, <code>Int16</code>, <code>Int32</code>, <code>Int64</code>), unsigned integers (<code>UInt8</code>, <code>UInt16</code>, <code>UInt32</code>, <code>UInt64</code>), floats (<code>Float32</code>, <code>Float64</code>), <code>bool</code>, <code>char</code>, <code>string</code>, <code>Ptr</code>, structs/records, arrays (<code>T[]</code>), and lists (<code>T List</code>).</p>`
      + compBar()),
    section('minimal', 'Minimal example',
      ex('guide/types-integers')),
    section('richer', 'Floats, text, and numeric promotion',
      `<p>Decimal literals infer <code>Float64</code>; single quotes produce <code>char</code>; double quotes produce <code>string</code>.</p>`
      + ex('guide/types-floats-text')
      + `<p>Mixed numeric arithmetic promotes narrower types up to the wider numeric type: <code>Float64</code> beats <code>Float32</code>, any float beats any integer, and at the same width unsigned beats signed.</p>`
      + ex('guide/types-promotion')
      + `<p>A declaration may name any type a typed port accepts: a scalar, an array (<code>Int32[] xs := [1, 2]</code>), a list (<code>Int64 List ys := Int64 List[]</code>), or a struct (<code>Point p := [1, 2] -&lt; Point</code>). A non-empty array literal is checked element by element against the element type (<code>CH2210</code> for a bare number that does not fit, <code>CH2213</code> for any other mismatch), and <code>[1, 2]</code> always builds an array, so <code>Int64 List ys := [1, 2]</code> is <code>CH2213</code>; write a list with its element type, <code>Int64 List[1, 2]</code>.</p>`
      + ex('guide/types-typed-collections')),
    section('conversions', 'Text, formatting, casts and parsing',
      `<p>Values change type only where you say so. <code>Text</code> joins any scalars into one string, <code>Format</code> shapes a number with a specification written as a string literal (<code>D</code> pads decimal digits, <code>X</code> and <code>x</code> write hexadecimal, <code>F</code> fixes the digits after the point, each with an optional count), and <code>value -&gt; Type</code> casts between numbers and <code>char</code>.</p>`
      + ex('guide/conversions-text-format')
      + `<p>A cast never fails: an integer wraps to the target width (<code>300 -&gt; UInt8</code> is 44), a float truncates toward zero and clamps at the <code>Int64</code> limits, and <code>x -&gt; char</code> takes the low 16 bits. A <code>bool</code> or <code>string</code> is not castable (<code>CH2277</code>).</p>`
      + ex('guide/conversions-casts')
      + `<p><code>text -&gt; Int64.Parse</code> reads an optional sign and digits only and stops the program with <code>CH3006</code> for anything else. <code>text -&gt; Int64.TryParse &gt;- [ok, value]</code> never stops: <code>ok</code> says whether the text was a number and <code>value</code> is 0 when it was not.</p>`
      + ex('guide/conversions-parse')
      + `<p>A specification that does not fit the value, such as <code>"D2"</code> for a float, is <code>CH2276</code>; an unknown letter or a count above 30 is <code>CH2275</code>; a specification that is not a literal is <code>CH2274</code>. <code>Text</code>, <code>Format</code>, <code>Int64.Parse</code> and the casts produce a value, so they must feed a binding and cannot stand alone as a statement (<code>CH2272</code>), and a node cannot take one of their names (<code>CH2271</code>).</p>`
      + ex('errors/ch2276-format-decimal-of-a-float')
      + ex('errors/ch2277-convert-text-to-integer'), true),
    section('strings', 'String members',
      `<p>A string has a <code>Length</code> (counted in 16-bit units) and can be indexed with <code>s[i]</code>, which gives a <code>char</code>. <code>Trim</code> (space, tab, line feed, carriage return), <code>ToUpper</code> and <code>ToLower</code> (ASCII letters only) are written like fields. <code>Split</code>, <code>SplitNonEmpty</code>, <code>Contains</code>, <code>IndexOf</code>, <code>Substring</code>, <code>Replace</code> and <code>PadLeft</code> take inputs through a wire from a string name: <code>"," -&gt; line.Split</code> or <code>[0, 5] -&lt; line.Substring</code>.</p>`
      + ex('guide/strings-members')
      + `<p><code>Split</code> keeps empty pieces and <code>SplitNonEmpty</code> drops them; <code>IndexOf</code> gives -1 when the text is absent; <code>Substring</code> takes a start and a length and stops the program (<code>CH3007</code>) when they leave the string; an empty separator or pattern stops it with <code>CH3008</code>. <code>[separator, items] -&lt; Join</code> writes every element of a list of numbers, chars, bools or strings as text between separators.</p>`
      + ex('guide/strings-split-words')
      + `<p><code>IsDigit</code> and <code>IsLetter</code> take one <code>char</code> and answer whether it is an ASCII digit or letter. A string cannot be changed in place, so <code>s[0] = 'x'</code> is <code>CH2283</code>; build a new string instead.</p>`
      + ex('guide/strings-char-classes')
      + `<p>A member the string does not have is <code>CH2279</code>, and a member written the wrong way (a wire member as a field, or a field-style member with a wire) is <code>CH2280</code>.</p>`
      + ex('errors/ch2279-unknown-string-member'), true),
    section('io', 'Console, arguments and files',
      `<p><code>argv &lt;- Args</code> fills a <code>string List[]</code> with the arguments the program was started with (not counting the program itself). <code>answer &lt;- ReadLine</code> reads one line of standard input without its line ending, and gives an empty string when the input has ended; <code>"Your age? " -&gt; NextLine</code> prints a prompt and then reads the next line, which is how a program asks several questions in a row (<code>ReadLine</code>, like every node without inputs, runs once and keeps its answer). <code>TempDir</code> is the folder for temporary files, and <code>[folder, "name.txt"] -&lt; PathJoin</code> joins a folder and a file name with the right separator.</p>`
      + `<p><code>path -&gt; ReadLines</code> gives the lines of a text file (a line ends at <code>\\n</code>, <code>\\r\\n</code> or <code>\\r</code>, the last line needs no ending), <code>[path, lines] -&lt; WriteLines</code> replaces the file with the lines, each followed by a line feed, and <code>path -&gt; DeleteFile</code> removes it (a file that is not there is fine). Files are UTF-8; bytes that are not valid UTF-8 read as <code>U+FFFD</code>, and a leading byte order mark is dropped. In the Playground there are no arguments, the input is empty and the files live in memory for the run.</p>`
      + ex('guide/io-console-and-files')
      + `<p>A file that cannot be read, written or deleted stops the program with <code>CH3009</code>, <code>CH3010</code> or <code>CH3011</code> and names the path. A node cannot take the name of a built-in such as <code>ReadLine</code> (<code>CH2271</code>).</p>`
      + ex('guide/io-sum-file')
      + ex('errors/ch2271-node-named-like-readline'), true),
    section('exit-codes', 'Exit codes and standard error',
      `<p><code>Exit</code> alone stops the program with status <code>1</code>. <code>code -&gt; Exit</code> stops it with the integer you give, so a script can tell why the program ended: <code>0</code> is success, any other value is a failure. Only the low eight bits count, so <code>256</code> is <code>0</code> and <code>-1</code> is <code>255</code>. <code>PrintError</code> writes like <code>Print</code> but to standard error, which keeps messages out of the normal output.</p>`
      + ex('guide/exit-codes')
      + `<p>The code must be one integer. A float, string, bool, char or collection, or an arrow other than a single <code>-&gt;</code>, is <code>CH2227</code>. <code>PrintError</code> has no output, so <code>x := 1 -&gt; PrintError</code> is <code>CH2221</code> like <code>Print</code>.</p>`
      + ex('errors/ch2227-exit-input'), true),
    section('math', 'Math: Abs, Min, Max, Clamp, Sqrt, rounding and Pi',
      `<p><code>x -&gt; Abs</code> is the size of a number without its sign. <code>[a, b] -&lt; Min</code> and <code>[a, b] -&lt; Max</code> give the smaller and the larger of two values, and <code>[value, low, high] -&lt; Clamp</code> pulls a value into the range from <code>low</code> to <code>high</code>. All the values of one call are numbers of the same type and the answer has that type: a bare literal does not change to the type of the other values, so <code>[x, 3] -&lt; Min</code> with an <code>Int32</code> <code>x</code> needs <code>3 -&gt; Int32</code>. <code>Abs</code> of the smallest value of a signed type wraps to itself, as negating it does.</p>`
      + ex('guide/math-nodes')
      + `<p><code>Sqrt</code>, <code>Floor</code>, <code>Ceil</code> and <code>Round</code> take a <code>Float64</code> (an integer is widened) and give a <code>Float64</code>. <code>Sqrt</code> of a negative number is <code>NaN</code>; <code>Round</code> sends a half away from zero (<code>2.5</code> is <code>3</code>, <code>-2.5</code> is <code>-3</code>), and a rounding never answers <code>-0</code>. <code>Pi</code> is the <code>Float64</code> constant <code>3.141592653589793</code>.</p>`
      + ex('guide/math-rounding')
      + ex('guide/math-circle-area')
      + `<p>A value that is not a number, or values of two types, is <code>CH2284</code>; too few values for the node is <code>CH2286</code>; <code>Pi</code> cannot name a binding, port, loop counter or struct field (<code>CH2285</code>), and these names cannot be used for a node (<code>CH2271</code>).</p>`
      + ex('errors/ch2284-min-of-mixed-types')
      + ex('errors/ch2286-min-with-one-value')
      + ex('errors/ch2285-binding-named-pi'), true),
    section('optionals', 'Optional values: Int64? and none',
      `<p>A type followed directly by <code>?</code> holds a value or nothing: <code>Int64? index := none</code>. <code>none</code> is the absent value and takes the optional type of the place it is stored into. A plain value stored into an optional becomes present, under the store rule of its own type. <code>x == none</code> and <code>x != none</code> test for presence. <code>a ?? b</code> is the value of <code>a</code> when it has one and <code>b</code> otherwise, and <code>a?.Length</code> reads a member only when <code>a</code> has a value. <code>Print</code> and <code>Text</code> write <code>none</code> for an absent value and the value itself otherwise.</p>`
      + ex('guide/optional-find')
      + ex('guide/optional-members')
      + `<p>Optional numbers, <code>bool</code>, <code>char</code>, <code>string</code>, enums, structs and records are supported; optional lists, arrays and struct fields, and <code>T??</code>, are <code>CH2295</code>. A <code>none</code> with no optional type to take is <code>CH2296</code>. <code>??</code> or <code>?.</code> on a value that is not optional is <code>CH2297</code>. Arithmetic, ordering, logic, comparing two optionals and a plain <code>.</code> on an optional are <code>CH2298</code>. A fallback of the wrong type is <code>CH2299</code>, and comparing a non-optional with <code>none</code> is <code>CH2300</code>. A stray <code>?</code> is <code>CH1160</code>. <code>none</code> is reserved: a binding, port, loop name or struct field named <code>none</code> is <code>CH2313</code>.</p>`
      + ex('errors/ch2313-binding-named-none')
      + ex('errors/ch2296-none-without-a-type')
      + ex('errors/ch2298-optional-arithmetic'), true),
    section('try-catch', 'Try, catch, finally and Raise',
      `<p>A typed try builds a <code>T Result</code>: <code>r := try Int64</code> … <code>n -&gt; Ok</code> … <code>catch msg</code> … <code>msg -&gt; Err</code> … <code>finally</code> … <code>end</code>. Raise with <code>"message" -&gt; Raise</code>, or as a guard arm <code>-[ cond -&gt; Raise ]-</code> (message <code>raised</code>). <code>msg -&gt; Raise</code> in a catch rethrows after <code>finally</code>; <code>msg -&gt; Err</code> stays a Result value. Catch and finally are optional; without a catch, a Raise escapes.</p>`
      + ex('guide/try-typed-result')
      + `<p>A bare <code>try</code> is a statement for side effects: catch can print and <code>Exit</code>, and <code>finally</code> still runs before the leave. An uncaught Raise stops the program with <code>CH3015</code> (exit 2). A bare try used as a value is <code>CH2325</code>, a typed try path without <code>-&gt; Ok</code> or <code>-&gt; Err</code> is <code>CH2326</code>, and a bad Raise form is <code>CH2324</code>.</p>`
      + ex('guide/try-bare-catch')
      + ex('errors/ch2325-bare-try-as-value')
      + ex('errors/ch2326-missing-yield')
      + ex('errors/ch3015-uncaught-raise'), true),
    section('async', 'Async nodes and tasks',
      `<p>An <code>async node</code> starts when fed and immediately returns a <code>T Task</code> that may still be running. Use async arrows: <code>-&gt;&gt;</code> / <code>-&lt;&lt;</code> to spawn, <code>&lt;&lt;-</code> / <code>&gt;&gt;-</code> / <code>&gt;&gt;~</code> to await (join), and <code>~&gt;&gt;</code> / <code>~&lt;&lt;</code> / <code>&lt;&lt;~</code> for iterative async wires. <code>ms -&gt; Delay</code> sleeps on every engine. Concurrent tasks overlap — two equal Delays finish in about one Delay, not two. There is no <code>await</code> keyword.</p>`
      + ex('guide/async')
      + `<p>Await unpacks into many bindings with <code>&gt;&gt;-</code>, and <code>&gt;&gt;~</code> awaits a task collection into a list. Multi-feed spawn uses <code>-&lt;&lt;</code>.</p>`
      + ex('guide/async-unpack')
      + ex('guide/async-append')
      + ex('guide/async-fork')
      + `<p>Await works in expression position and inside a guard arm. An async node may yield a <code>T Result</code>; await the task, then read <code>.Value</code> / <code>.Error</code>.</p>`
      + ex('guide/async-expr-guard')
      + ex('guide/async-result')
      + `<p>Struct methods stay sync, but they may spawn and await with the same arrows. Iterative forms fire work across a range, refill a list from a zero-in async node, or zip two lists into an async callee.</p>`
      + ex('guide/async-struct-method')
      + ex('guide/async-iter'), true),
    section('import-native', 'ImportNative: call a shared library',
      `<p><code>ImportNative "lib" As Alias</code> names a shared library. Empty-body stubs in the same file become exports: symbol = node name, call as <code>Alias.name</code>. Port types may be integers, floats, <code>bool</code>, <code>char</code>, <code>Ptr</code>, or fixed-layout structs of those. A struct <code>In</code> is a pointer to a temporary; status codes are ordinary return values. The Playground cannot load host libraries (<code>CH3016</code>).</p>`
      + ex('guide/import-native')
      + ex('errors/ch1170-bad-importnative')
      + ex('errors/ch2352-foreign-bad-type')
      + ex('errors/ch3016-native-load-failed'), true),
    section('raw-memory', 'Buffer and SIMD floats',
      `<p><code>Alloc</code> creates an off-heap <code>Buffer</code>. <code>StoreF32</code> / <code>LoadF32</code> read and write IEEE-754 binary32 at a byte offset. <code>Pin</code> yields a <code>Ptr</code> for <code>ImportNative</code>; <code>Unpin</code> / <code>Free</code> are statements. <code>SimdF32x4</code> is four lanes with <code>SimdLoadF32</code>, <code>SimdStoreF32</code>, <code>SimdAddF32</code>, and <code>SimdMulF32</code>. Wrong types are <code>CH2354</code>; out of range or free while pinned is <code>CH3017</code>.</p>`
      + ex('guide/raw-memory')
      + ex('errors/ch2354-bad-buffer'), true),
    section('threads', 'Threads, atomics and Mutex',
      `<p><code>entry -> Spawn</code> starts an OS thread for a zero-In zero-Out sync node and yields a <code>Thread</code>. <code>t -> Join</code> waits (distinct from string <code>Join</code>). File-scope <code>:=</code> bindings are visible inside spawned bodies. <code>AtomicInt64</code> / <code>AtomicPtr</code> with <code>AtomicLoad</code>, <code>AtomicStore</code>, <code>AtomicAdd</code>, <code>AtomicCas</code>, and <code>Mutex</code> with <code>Lock</code> / <code>Unlock</code>, share state safely. Task arrows stay as they are. Wrong types are <code>CH2355</code>; double join or bad unlock is <code>CH3018</code>.</p>`
      + ex('guide/threads')
      + ex('errors/ch2355-bad-thread'), true),
    section('var-files', 'Custom variable types (.var)',
      `<p>A <code>.var</code> file declares reusable value types with <code>variable Name</code> and fields <code>Type field := default</code>. Import them with <code>Import "types.var"</code> (same shape as <code>.nod</code> imports). Build with defaults via a bare type name (<code>v := Vector3</code>), or feed leading fields with <code>-&gt;</code> / <code>-&lt;</code>; remaining fields keep their defaults. Read and write fields like a struct: <code>v.x</code> and <code>v.x = 1.0</code>. Nested variable fields chain: <code>t.position.x = 1.0</code>. Nested <code>node</code> methods match structs — field-like <code>n := v.Length</code>, mutating <code>In</code> members, and value methods <code>r := other -&gt; v.Add</code>. Sketch <code>float</code> is written <code>Float64</code>. Operators on variables stay out (<code>CH2244</code>); lists of variables are <code>CH2357</code>. Codes <code>CH1171</code> and <code>CH2356</code>.</p>`
      + ex('guide/var-files')
      + ex('errors/ch1171-var-in-ouro')
      + ex('errors/ch2356-var-missing-default'), true),
    section('var-math', 'Vec / Mat / Quat math methods',
      `<p>Standard vector, quaternion and matrix types live in <code>.var</code> files and expose methods rather than operators. Vectors support <code>Add</code>, <code>Sub</code>, <code>Scale</code>, <code>Dot</code>, <code>Lerp</code> and <code>Normalize</code> (plus <code>Cross</code> on <code>Vector3</code>). Quaternions support <code>Multiply</code>, <code>Conjugate</code> and <code>Normalize</code> (identity defaults to <code>w := 1</code>). <code>Mat3</code> and <code>Mat4</code> default to identity and offer <code>Mul</code> and <code>TransformPoint</code>. Call value methods with a wire: <code>sum := other -&gt; v.Add</code>.</p>`
      + ex('guide/var-math'), true),
    section('results', 'Result values: Int64 Result',
      `<p>A <code>T Result</code> holds a value or an error message. <code>value -&gt; Ok</code> makes a result that holds the value, and <code>&quot;message&quot; -&gt; Err</code> makes an error; an error takes the result type of the binding, port or guard target it is stored into. A result has three members: <code>r.IsOk</code>, <code>r.Error</code> (the message, empty for an ok result) and <code>r.Value</code>. <code>fallback -&gt; r.ValueOr</code> gives the value of an ok result and the fallback otherwise. Reading <code>r.Value</code> of an error stops the program with <code>CH3012</code>, so test <code>IsOk</code> first or use <code>ValueOr</code>.</p>`
      + ex('guide/result-safe-divide')
      + ex('guide/result-pass-error-up')
      + `<p>A result holds a number, <code>bool</code>, <code>char</code> or <code>string</code>; any other payload type is <code>CH2301</code>. <code>Ok</code> takes one value of those types and <code>Err</code> takes one <code>string</code> (<code>CH2302</code>). An <code>Err</code> with no result type to take is <code>CH2303</code>. A whole result cannot be printed (<code>CH2304</code>); print its members. <code>ValueOr</code> used as a field, as a statement or with the wrong inputs, and a field member used as a wire, are <code>CH2305</code>. A file with its own node called <code>Ok</code> or <code>Err</code> uses that node instead.</p>`
      + ex('errors/ch2303-err-without-a-type')
      + ex('errors/ch2304-print-a-result'), true),
    section('edge-cases', 'Edge cases',
      `<p>Types are sticky. Once <code>doorArmed := false</code> makes the binding a <code>bool</code>, assigning a <code>string</code> to it later is a compile-time error (<code>CH2213</code>).</p>`
      + ex('guide/types-sticky-mismatch')
      + `<p>A negative literal is range-checked as one value, so <code>Int8 x := -200</code> and <code>UInt8 x := -1</code> fail with <code>CH2210</code>, as <code>Int8 x := 200</code> does, while the exact minimum of every signed width (<code>-128</code>, <code>-32768</code>, <code>-2147483648</code>, <code>-9223372036854775808</code>) fits.</p>`
      + ex('guide/types-signed-minimums')
      + ex('errors/ch2210-negative-literal')
      + note('Parenthesised negatives are expressions', '<code>-(200)</code> and <code>0 - 200</code> are arithmetic on <code>200</code>, not literals: they are not range-checked and wrap at the declared width.', true)),
    section('interactions', 'Interactions with other features',
      `<p>Array literals require uniform element types (<code>CH2250</code>), and typed empty collections (<code>Float64[]</code>, <code>string List[]</code>) lock their element type at creation.</p>`
      + related([['bindings', 'Bindings'], ['collections', 'Arrays & Lists'], ['operators', 'Operators & Precedence']]))
  ]);

  add('operators', 'Language Guide', 'Operators & precedence', 'Exact operator precedence, integer wrapping, division by zero, strings, logic, and bitwise rules.', [
    section('concept', 'Concept',
      `<p>The arithmetic (<code>+ - * / % **</code>), comparison (<code>== != &lt; &gt; &lt;= &gt;=</code>), logic (<code>and or not</code>), and bitwise (<code>&amp; | ^ &lt;&lt; &gt;&gt;</code>) operators look familiar, but three precedence rules differ from C++, C#, and Python. The table lists every level, loosest first.</p>`
      + table(['Level', 'Operators', 'Watch out'], [
        ['1', `${C('or')}`, 'Short-circuit boolean OR'],
        ['2', `${C('and')}`, 'Short-circuit boolean AND'],
        ['3', `${C('not')}`, 'Prefix boolean negation'],
        ['4–6', `${C('|')} &lt; ${C('^')} &lt; ${C('&')}`, 'Bitwise OR, XOR and AND bind <em>looser</em> than comparisons'],
        ['7', `${C('== != < > <= >=')}`, 'Non-chaining comparisons'],
        ['8', `${C('+ -')}`, 'Addition, subtraction, string concatenation'],
        ['9', `${C('* / % << >>')}`, 'Shifts share precedence with <code>* / %</code> (tighter than <code>+ -</code>)'],
        ['10', `${C('**')}`, 'Exponentiation (right-associative)'],
        ['11', `unary ${C('-')}`, 'Binds tighter than <code>**</code> (<code>-2 ** 2 == 4</code>)'],
        ['12', `${C('.field')}`, 'Member field access']
      ])
      + compBar()),
    section('minimal', 'Precedence in practice',
      ex('guide/operators-precedence')),
    section('richer', 'Division by zero, strings, logic, and bitwise',
      `<p>Integer <code>/</code> and <code>%</code> by <code>0</code> return <code>0</code> instead of trapping. Float <code>/</code> and <code>%</code> follow IEEE 754: <code>1.5 / 0.0</code> is <code>Infinity</code>, and both <code>0.0 / 0.0</code> and <code>5.5 % 0.0</code> (or <code>% -0.0</code>) are <code>NaN</code>.</p>`
      + ex('guide/operators-zero-div')
      + `<p>Strings support <code>+</code> concatenation and ordinal comparisons (<code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>==</code>, <code>!=</code>); a <code>char</code> is ordered by its Unicode scalar value (<code>&#39;Z&#39; &lt; &#39;a&#39;</code> is <code>true</code>). <code>==</code> and <code>!=</code> accept two numbers (after promotion), two <code>bool</code>, two <code>char</code> or two strings; operands of different kinds, such as <code>3 == "3"</code>, are <code>CH2208</code> instead of quietly being <code>false</code>. Logical operators require <code>bool</code>.</p>`
      + ex('guide/operators-strings-logic')
      + ex('guide/operators-char-order')
      + ex('errors/ch2208-equality-mixed-types')
      + `<p>Wrap a bitwise sub-expression in parentheses before you compare it with <code>==</code> or <code>!=</code>.</p>`
      + ex('guide/operators-bitwise')),
    section('edge-cases', 'Edge cases',
      `<p>A negative integer exponent fails with <code>CH2220</code> (at compile time for constant exponents, or at runtime with exit code <code>2</code> when evaluated dynamically). Remainder keeps the dividend&#39;s sign (<code>-7 % 3 == -1</code>), matching C/C#/x86 rather than Python.</p>`),
    section('interactions', 'Interactions with other features',
      `<p><code>..</code> is a range expression wired to <code>~&gt;</code> rather than an arithmetic operator, and <code>++</code> / <code>--</code> are standalone statements, not expression operators.</p>`
      + related([['tokens-operators', 'Operator Reference'], ['types', 'Types'], ['guards', 'Guards']]))
  ]);

  add('wiring', 'Language Guide', 'Wiring & arrows', 'Moving values into and out of nodes with ->, -<, <-, and >-.', [
    section('concept', 'Concept',
      `<p>Ouroboros has no function-call syntax. Producers and consumers are connected with four arrows: <code>-&gt;</code> (single feed-in), <code>-&lt;</code> (fork-in), <code>&lt;-</code> (single take-out), and <code>&gt;-</code> (fork-out).</p>`
      + compBar()),
    section('minimal', 'Single feed-in and fork-in',
      ex('guide/wiring-single-fork')),
    section('richer', 'Single take-out, fork-out, and zero-arg node caching',
      `<p><code>&lt;-</code> reads a single output from a zero-input node; <code>&gt;-</code> unpacks multiple outputs into already-declared variables.</p>`
      + ex('guide/wiring-take-forkout')
      + `<p>If you read a zero-argument node several times with <code>&lt;-</code> or <code>&gt;-</code>, the node runs once, on the first read, and later reads reuse its outputs.</p>`
      + ex('guide/wiring-zeroarg-cache')),
    section('print-wire', 'Print wire: -[ expression ]-> Print',
      `<p>A print wire evaluates one expression and always prints the result: <code>-[ 32 &gt; 52 ]-&gt; Print</code> prints <code>false</code>. The bracket takes anything valid on the right of <code>:=</code>, and nothing is written before <code>-[</code>. It never skips: a false comparison prints <code>false</code>.</p>`
      + ex('guide/print-wire')
      + `<p>An empty bracket is <code>CH1139</code>, a value before <code>-[</code> is <code>CH1145</code>, a second expression or a <code>|</code> arm is <code>CH1146</code>, and a target other than <code>Print</code> is <code>CH1147</code> (not yet implemented).</p>`
      + ex('errors/ch1139-print-wire-empty')
      + ex('errors/ch1145-print-wire-value-on-left')
      + ex('errors/ch1146-print-wire-two-expressions')
      + ex('errors/ch1147-print-wire-target-not-yet'), true),
    section('chain', 'Wire chain: inputs in, several outputs out',
      `<p>A feed wire can continue into <code>&gt;-</code>: the node receives its inputs, then its outputs go into declared bindings in the order of its <code>Out</code> ports. This is how a node that takes inputs hands back more than one value without a record.</p>`
      + ex('guide/wire-chain')
      + `<p>Targets follow the rules of <code>&gt;-</code>: at least two names, a node with at least two outputs, and no more names than outputs. Fewer names than outputs is fine and drops the rest. <code>Print</code> and <code>Exit</code> have no outputs. A <code>&gt;-</code> that does not follow a feed still runs its node with no inputs, so a node with <code>In</code> there is <code>CH2255</code>.</p>`
      + ex('errors/ch2217-chain-needs-two-outputs'), true),
    section('edge-cases', 'Edge cases',
      `<p>Supplying more values than a node&#39;s <code>In[...]</code> ports fails with <code>CH2226</code>; supplying fewer leaves the remaining ports unbound. Feeding outputs from a zero-output node like <code>Print</code> into a variable also fails.</p>`
      + ex('guide/wiring-extra-inputs-err')
      + ex('guide/wiring-arity-err')
      + note('<- and >- need a node without In', '<code>&lt;-</code> and <code>&gt;-</code> run the source node without inputs, so a node that declares <code>In[...]</code> is rejected with <code>CH2255</code>. Feed such nodes with <code>res := arg -&gt; Node</code> or <code>res := [a, b] -&lt; Node</code>.')
      + ex('guide/wiring-take-out-param-err')),
    section('interactions', 'Interactions with other features',
      `<p>Iteration arrows (<code>~&gt;</code>, <code>~&lt;</code>, <code>&lt;~</code>, <code>&gt;~</code>) extend these four shapes to ranges, while loops, and collections.</p>`
      + related([['nodes', 'Nodes'], ['collections', 'Collections & Iteration Arrows'], ['loops', 'Loops']]))
  ], {badge: 'NEW'});

  add('guards', 'Language Guide', 'Conditionals & guards', 'Branch with statement guards (-[ ... ]-) and variable-assignment guards (x -[ ... ]).', [
    section('concept', 'Concept',
      `<p>Ouroboros replaces <code>if / else</code> with two guard forms: <strong>statement guards</strong> (<code>-[ cond -&gt; ZeroArgNode | Default ]-</code>) for routing execution to zero-input nodes or <code>Exit</code>, and <strong>assignment guards</strong> (<code>Dest -[ cond &lt;- expr | &lt;- fallback ]</code>) for assigning a value into an already-declared mutable variable. Both <code>]</code> and <code>]-</code> close either form; guard arms do not support inline feed wires (put argument wiring inside a zero-input helper node or compute the value with an assignment guard first).</p>`
      + compBar()),
    section('minimal', 'Assignment guard',
      ex('guide/guards-inline')),
    section('is-patterns', '`is` patterns',
      `<p>Write the subject once: <code>code is 200</code> means <code>code == 200</code>, and <code>code is &gt;= 500 and &lt; 600</code> chains left-less comparisons. Use it in any <code>bool</code> place, including guard arms.</p>`
      + ex('guide/is-patterns'), true),
    section('expr-guard', 'Expression guard',
      `<p>A parenthesized assignment guard is a value when every arm uses <code>&lt;-</code> and the last arm is a fallback: <code>( -[ n % 2 == 0 &lt;- &quot;even&quot; | &lt;- &quot;odd&quot; ] )</code>.</p>`
      + ex('guide/expr-guard'), true),
    section('richer', 'Statement guards, Exit termination, and multi-condition grading',
      `<p>Statement guards evaluate conditions top-to-bottom and run the first matching branch, or the optional bare fallback arm before <code>]-</code>.</p>`
      + ex('guide/guards-statement')
      + `<p>A guard arm that targets <code>Exit</code> stops the program as soon as the state is invalid; give a status with <code>code -&gt; Exit</code> in a node (see <em>Exit codes and standard error</em> under Types).</p>`
      + ex('guide/guards-exit-halt')
      + `<p>A multi-arm assignment guard sorts a value into ranges without nested <code>if / else if</code> chains.</p>`
      + ex('guide/guards-multi-assign')
      + `<p>An arm with no condition is the fallback arm: it runs when no earlier arm holds. In an assignment guard write it as <code>&lt;- value</code>; in a statement guard write the bare node name. It must be the last arm. <code>true &lt;- value</code> means the same thing and stays valid.</p>`
      + ex('guide/guards-fallback')),
    section('print-guard', 'Printing the result: ]-> Print',
      `<p>An assignment guard can end with <code>]-&gt; Print</code> (or <code>] -&gt; Print</code>): the guard assigns as usual, then the final value of the destination is printed. When no arm holds, the destination keeps its old value and that value is printed. With a destination and <code>&lt;-</code> arms it is an assignment guard followed by a print; with nothing before <code>-[</code> it prints the bracket&#39;s expression instead (see the <a href="#wiring/print-wire">print wire</a>).</p>`
      + ex('guide/print-wire-guard-assign'), true),
    section('edge-cases', 'Edge cases & compile errors',
      note('Dest -[ vs cond -> ZeroArgNode — three strict guard compile errors',
        '<ul>'
        + '<li><strong>Non-<code>bool</code> condition (<code>CH2223</code>):</strong> every guard condition must evaluate to <code>bool</code>. Integers, strings, and other values are rejected instead of silently failing to match.</li>'
        + '<li><strong>Unused <code>Dest -[</code> destination (<code>CH2256</code>):</strong> a name before <code>-[</code> is an assignment destination (validated as declared <code>CH2211</code> and mutable <code>CH2212</code>), not a switch subject. At least one arm must use <code>&lt;-</code>; omit the destination for a statement guard.</li>'
        + '<li><strong>Fallback arm not last (<code>CH1128</code>):</strong> an arm with no condition (<code>&lt;- value</code> or a bare node name) always holds, so any arm after it could never run. It is rejected unless it is the last arm.</li>'
        + '<li><strong>Arm target requires inputs (<code>CH2255</code>):</strong> <code>cond -&gt; Target</code> and bare else <code>Target</code> invoke <code>Target</code> with zero inputs. Targeting <code>Print</code> or any user node declaring <code>In[...]</code> is rejected; use a zero-input helper node or compute a value with <code>Dest -[ cond &lt;- expr ]</code> and wire it on the next line.</li>'
        + '</ul>')
      + `<p>There is no <code>_</code> wildcard: write <code>| &lt;- fallback</code> (or <code>| true &lt;- fallback</code>) in assignment guards or <code>| FallbackNode ]-</code> in statement guards.</p>`
      + `<p>A guard needs at least one arm, and every <code>|</code> must be followed by another arm: <code>-[ ]-</code> is <code>CH1129</code> and a trailing <code>|</code> is <code>CH1133</code>.</p>`
      + ex('errors/ch1129-guard-empty')
      + ex('errors/ch1133-guard-trailing-pipe')
      + ex('errors/ch1128-guard-fallback-not-last')
      + ex('errors/ch2223-guard-non-bool')
      + ex('errors/ch2256-guard-unused-dest')
      + ex('errors/ch2255-guard-target-needs-in')),
    section('interactions', 'Interactions with other features',
      `<p>Statement guards can run inside helper nodes invoked from <code>~[cond]~&gt;</code> or <code>a..b ~&gt;</code> loops, and assignment guards can update declared <code>Out[...]</code> bindings or local variables.</p>`
      + related([['tokens-punctuation/punct-guardopen', '-[ punctuation'], ['stdlib-exit', 'Exit'], ['loops', 'Loops']]))
  ], {badge: 'NEW'});

  add('loops', 'Language Guide', 'Loops & iterations', 'While loops (~[cond]~>), for loops (~[init]~[cond]~[step]~>), for-each loops (~[ s : xs ]~>), half-open ranges (a..b ~>), break/continue, ++/--, and nested helpers.', [
    section('concept', 'Concept',
      `<p>Ouroboros has four loop forms, plus iteration over collections: the while loop (<code>~[cond]~&gt; body</code>), the for loop (<code>~[init]~[cond]~[step]~&gt; body</code>), the for-each loop (<code>~[ s : xs ]~&gt; body</code>) and the half-open integer range loop (<code>start..end ~&gt; target</code>). The body of a while, for or for-each loop is one statement on the line of <code>~&gt;</code>, or, when the line ends right after <code>~&gt;</code>, the lines below it up to an <code>end</code>. A range loop drives one helper node on the line of <code>~&gt;</code>.</p>`
      + compBar()),
    section('minimal', 'While loop',
      ex('guide/loops-while')),
    section('richer', 'Range loops, ++/--, and nested iteration',
      `<p><code>start..end ~&gt; Node</code> feeds each integer from <code>start</code> through <code>end - 1</code> into <code>Node</code>. When <code>start &gt;= end</code>, the loop runs zero times.</p>`
      + ex('guide/loops-range')
      + `<p><code>++</code> and <code>--</code> mutate a numeric binding by 1 as standalone statements.</p>`
      + ex('guide/loops-incdec')
      + `<p>To run multi-step bodies from a range loop, have the range feed a helper <code>node</code> that runs an inner loop.</p>`
      + ex('guide/loops-nested')),
    section('for', 'For loops',
      `<p>A for loop has three parts joined by <code>]~[</code>: an initialisation, a condition and a step. All three are required. The initialisation runs once; each pass checks the condition, runs the body, then runs the step. The counter declared in the initialisation exists only inside the loop. Lists and arrays are numbered from 0, so <code>scores[i]</code> reads one element and <code>scores.Count</code> says how many there are.</p>`
      + ex('guide/loops-for')
      + `<p>Write the body on the lines below when <code>~&gt;</code> ends its line, and close it with <code>end</code>. <code>break</code> leaves the innermost loop and <code>continue</code> goes on to the next pass (a for loop still runs its step). Both can stand on their own line or be a guard arm target.</p>`
      + ex('guide/loops-for-break'), true),
    section('foreach', 'For-each loops',
      `<p>A for-each loop visits every element of a list, an array or a range in order: <code>~[ s : scores ]~&gt; body</code>. Write two names to get the position first, counted from 0: <code>~[ i, s : scores ]~&gt; body</code>. Put spaces around the colon. The names exist only inside the loop (a name already bound in the node is <code>CH2003</code>), and each pass gets a fresh copy of the element, so assigning to either name is <code>CH2267</code>. The body is one statement on the line of <code>~&gt;</code>, or a block closed by <code>end</code>, and <code>break</code> and <code>continue</code> work as in a for loop.</p>`
      + ex('guide/loops-foreach')
      + `<p>A range is read half-open, so <code>1..10</code> visits 1 through 9. A block body can hold any statements, including guards.</p>`
      + ex('guide/loops-foreach-block')
      + `<p>While a loop walks <code>scores</code>, nothing may change that same binding: an assignment, an element assignment, <code>Insert</code>, <code>RemoveAt</code> or a refill stops the program with the run-time error <code>CH3004</code> (exit status 2), even inside a node the body calls. Edit a copy, or another list, instead. The source of a loop must be a list, an array or a range (<code>CH2268</code>); an empty source is <code>CH1151</code> and a header with a different number of names is <code>CH1157</code>.</p>`
      + ex('guide/loops-foreach-err'), true),
    section('range-sign', 'Ranges with a negative bound',
      `<p>The two bounds of a range (<code>a..b ~&gt;</code> or <code>~[ i : a..b ]~&gt;</code>) are first converted to one common type. When that type is unsigned, a negative bound has no value in it and would wrap to a huge number, so the range would silently run no pass. A bound written as a negative literal is the compile error <code>CH2269</code>; any other negative bound stops the program with the run-time error <code>CH3005</code> before the first pass. <code>-1..3</code> (both <code>Int64</code>) and <code>0..UInt64 3</code> are unchanged and still run.</p>`
      + ex('errors/ch2269-range-negative-unsigned'), true),
    section('edge-cases', 'Edge cases',
      `<p>The while and for conditions must be <code>bool</code> (<code>CH2223</code>). A for header with fewer or more than three parts is <code>CH1152</code>; a part left empty is <code>CH1151</code>; the initialisation and the step must be a declaration, an assignment or <code>++</code>/<code>--</code> (<code>CH1155</code>). <code>break</code> and <code>continue</code> outside a loop, or in a node the loop only calls, are <code>CH2264</code>. A body that opens with <code>~&gt;</code> at the end of a line after a range or collection arrow (<code>a..b ~&gt;</code>, <code>xs ~&gt;</code>) is <code>CH1153</code>; use a for-each loop for a block body. <code>++</code>/<code>--</code> cannot be used inside expressions or on <code>=:</code> variables.</p>`
      + ex('guide/loops-for-err')),
    section('interactions', 'Interactions with other features',
      `<p>For collection-driven loops (<code>xs ~&gt;</code>, <code>[as, bs] ~&lt;</code>, <code>xs &lt;~</code>, <code>&gt;~</code>), see the Collections guide.</p>`
      + related([['collections', 'Collections & Lists'], ['guards', 'Guards'], ['optimization', 'Optimization: ranges vs arrays']]))
  ], {badge: 'NEW'});

  add('structs', 'Language Guide', 'Structs & records', 'Mutable struct node, immutable record node, value-copy semantics, and field access.', [
    section('concept', 'Concept',
      `<p>There are two kinds of composite type: <code>struct node Name</code> (mutable fields) and <code>record node Name</code> (immutable fields). Both declare typed fields one per line inside the body (<code>Type field</code>), construct values by wiring field values into the type name (<code>[v1, v2] -&lt; Name</code> for two or more fields, or <code>v1 -&gt; Name</code> for one field), and read fields with <code>.field</code>.</p>`
      + compBar()),
    section('minimal', 'Mutable struct node',
      ex('guide/structs-mut')),
    section('methods', 'Methods on structs',
      `<p>A nested <code>node</code> inside a <code>struct node</code> is a member. Fields are plain names inside it. A zero-input member with one <code>Out</code> reads like a field (<code>r.Area</code>). A member with <code>In</code> ports edits a mutable <code>:=</code> receiver in place (<code>2 -&gt; r.Scale</code>), the same way as <code>scores.Insert</code>. A <code>record</code> may only declare field-like members; a mutating member is <code>CH2335</code>.</p>`
      + ex('guide/struct-methods')
      + ex('errors/ch2332-struct-method-as-field')
      + ex('errors/ch2335-record-method-mutate'), true),
    section('interfaces', 'Interfaces',
      `<p>An <code>interface node</code> lists member signatures (name and ports, no body). A <code>struct</code> or <code>record</code> opts in with <code>Implements[IShape]</code> after its name and must provide a matching nested <code>node</code> for every signature (<code>CH2338</code>). An <code>IShape List</code> holds any implementer; a non-implementer is <code>CH2340</code>. Field-like members on an interface-typed value run the concrete type&#39;s member.</p>`
      + ex('guide/interfaces')
      + ex('errors/ch1166-empty-interface')
      + ex('errors/ch2338-missing-interface-member')
      + ex('errors/ch2340-not-implementer'), true),
    section('inheritance', 'Inheritance: Extends and override',
      `<p><code>Extends[Base]</code> inherits base fields and nested members. <code>override node</code> replaces a base member with the same ports. A <code>Base List</code> holds the base or any type that extends it; field-like members run the concrete override.</p>`
      + ex('guide/inheritance'), true),
    section('richer', 'Immutable record node and value-copy semantics',
      `<p>Use <code>record node</code> when fields must never change after construction.</p>`
      + ex('guide/structs-record')
      + `<p>Assigning a struct to another variable (<code>b := a</code>) or passing it into a node copies the struct&#39;s fields by value, so mutating <code>b.field</code> never alters <code>a.field</code>.</p>`
      + ex('guide/structs-copy')),
    section('enums', 'Enum nodes',
      `<p><code>enum node Name</code> declares a fixed set of named states, one member per line, numbered from <code>0</code> in the order written. Read a member as <code>Name.Member</code>. The type is the enum name, so <code>Light now := Light.Red</code> and <code>In[Light current]</code> work like any other type. Compare two values of the same enum with <code>==</code> and <code>!=</code>. <code>Print</code> and <code>Text</code> give the member name, and <code>-&gt; Int64</code> gives its number; there is no conversion from a number back to an enum.</p>`
      + ex('guide/enum-states')
      + `<p>An unknown member is <code>CH2291</code>. Ordering, arithmetic or logic on enum values is <code>CH2294</code>. An enum name used as a node or a value is <code>CH2292</code>, and an enum inside a list or array is <code>CH2293</code>. A repeated member is <code>CH2290</code>; a member line that is not a single name is <code>CH1158</code>, and an enum with no members is <code>CH1159</code>.</p>`
      + ex('errors/ch2291-unknown-enum-member')
      + ex('errors/ch2294-enum-ordering'), true),
    section('edge-cases', 'Edge cases',
      `<p>Mutating any field on a <code>record node</code> instance is rejected at compile time with <code>CH2241</code>.</p>`
      + ex('guide/structs-record-err')),
    section('interactions', 'Interactions with other features',
      `<p>Every <code>s.field = val</code> copies the whole struct. If you update many fields in a hot loop, read the Optimization Guide first.</p>`
      + related([['optimization', 'Optimization Guide'], ['tokens-keywords/kw-struct', 'struct'], ['tokens-keywords/kw-record', 'record']]))
  ]);

  add('collections', 'Language Guide', 'Arrays & lists', 'Fixed-literal arrays, growable T List[], zip (~<), append (<~), scatter (>~), and copy rules.', [
    section('concept', 'Concept',
      `<p>Ouroboros has arrays, whose elements all share one type (<code>[10, 20, 30]</code> infers <code>Int64[]</code>, or <code>Int32[]</code> for an empty typed array), and growable lists (<code>Int32 List[]</code>). Four wires work on collections: <code>xs ~&gt;</code> (for-each), <code>[as, bs] ~&lt;</code> (zip), <code>xs &lt;~</code> (append), and <code>&gt;~</code> (scatter).</p>`
      + compBar()),
    section('minimal', 'Arrays and iteration',
      ex('guide/collections-arrays')),
    section('richer', 'Growable lists, zip (~<), and scatter (>~)',
      `<p>Declare an empty growable list with <code>T List[]</code> and push elements from a producer node with <code>&lt;~</code>.</p>`
      + ex('guide/collections-lists')
      + `<p><code>&gt;~</code> scatters multi-output producer streams into multiple lists, and <code>~&lt;</code> zips multiple collections element-by-element into a multi-input node.</p>`
      + ex('guide/collections-zip-scatter')),
    section('indexing', 'List literals, indexing and editing',
      `<p>Write a filled list with its element type before <code>List</code>: <code>Int64 List[70, 85, 92]</code>. <code>xs[i]</code> reads and <code>xs[i] = v</code> replaces an element of an array or a list, counting from 0 (assignment needs a binding declared with <code>:=</code>). <code>xs.Count</code> is the number of elements.</p>`
      + ex('guide/collections-list-literal')
      + `<p>A list also has three operations written as wire targets: <code>[0, 60] -&lt; scores.Insert</code> puts a value at an index, <code>(scores.Count - 1) -&gt; scores.RemoveAt</code> removes the element at an index, and <code>has := 85 -&gt; scores.Contains</code> answers whether a value is present. <code>(expr) -&gt; Node</code> feeds an expression to a node. A position outside the collection stops the program with the run-time error <code>CH3003</code>.</p>`
      + ex('guide/collections-list-edit'), true),
    section('slicing', 'Slices and from-the-end indexes',
      `<p>Inside <code>[ ]</code>, <code>xs[a..b]</code>, <code>xs[..b]</code> and <code>xs[a..]</code> take a half-open slice (same meaning as a loop range). <code>xs[^n]</code> counts from the end. Strings work the same way: <code>word[..3]</code> and <code>word[^1]</code>. A slice is a copy; a bad bound is <code>CH3003</code> on a collection and <code>CH3007</code> on a string. Binary <code>^</code> stays XOR.</p>`
      + ex('guide/slicing'), true),
    section('growth', 'Lists grow as far as you need',
      `<p>A list has no fixed size: it makes room as elements arrive, so a loop can add a hundred thousand elements and edit or remove them again. Copies stay independent, so <code>b := a</code> followed by an edit of <code>b</code> never changes <code>a</code>, however large the list. <code>Insert</code> at the end is cheap; <code>Insert</code> at the front and <code>RemoveAt(0)</code> move every element and take time proportional to <code>Count</code>.</p>`
      + ex('guide/collections-growth'), true),
    section('queries', 'Filter, map, total and sort a list',
      `<p>A list or array has members that answer questions about all of its elements. <code>Where</code>, <code>Select</code>, <code>Any</code> and <code>All</code> take a node value (see <a href="#nodes/node-values">Node values</a>) on their wire input: <code>hot := isHot -&gt; temps.Where</code> keeps the elements the node says yes to as a new list, <code>doubled := twice -&gt; temps.Select</code> is a new list of what the node gives for each element, and <code>Any</code> and <code>All</code> give a <code>bool</code> and stop at the first element that decides it. The node has one <code>In</code> port that takes the element and one <code>Out</code> port; for <code>Where</code>, <code>Any</code> and <code>All</code> it is a <code>bool</code>. <code>Sum</code>, <code>Max</code>, <code>Min</code> and <code>Average</code> are read like <code>Count</code>: <code>temps.Sum</code>. <code>Sort</code> and <code>Reverse</code> change the list in place and are statements on their own line: <code>hot.Sort</code>.</p>`
      + ex('guide/list-queries')
      + `<p><code>Sum</code> adds in the element type and wraps like <code>+</code>; <code>Average</code> is always a <code>Float64</code>. <code>Max</code> and <code>Min</code> work on numbers, <code>char</code> and <code>string</code>; <code>Sort</code> orders by the same rule, and a <code>NaN</code> comes after every other number. <code>Max</code>, <code>Min</code> and <code>Average</code> of an empty list stop the program with <code>CH3013</code>; <code>Sum</code> of an empty list is <code>0</code>. A node given to <code>Where</code> or <code>Select</code> that changes the list it is reading does not change which elements it visits. <code>Sort</code> and <code>Reverse</code> inside a for-each over the same list are <code>CH3004</code>.</p>`
      + ex('guide/list-sort-and-totals')
      + `<p>Something other than a node value on the left is <code>CH2314</code>; a <code>Where</code>, <code>Any</code> or <code>All</code> node whose output is not a <code>bool</code> is <code>CH2315</code>; <code>Sort</code>, <code>Max</code> or <code>Min</code> of a type with no order, such as <code>bool</code>, is <code>CH2316</code>; <code>Sum</code> or <code>Average</code> of something that is not a number is <code>CH2317</code>. <code>Select</code> of a node that gives a list makes a list of lists (see <a href="#collections/nested">Lists of lists</a>).</p>`
      + ex('errors/ch2314-where-needs-a-node-value')
      + ex('errors/ch2315-where-node-gives-no-bool')
      + ex('errors/ch2316-sort-of-bools')
      + ex('errors/ch2317-sum-of-strings'), true),
    section('nested', 'Lists of lists',
      `<p>A list can hold lists. Write the rows with their element type, or with the short form <code>List[...]</code>, which takes the element type from the list around it: <code>grid := Int64 List[Int64 List[1, 2, 3], Int64 List[4, 5, 6]]</code> and <code>grid := Int64 List[List[1, 2, 3], List[4, 5, 6]]</code> are the same list. <code>grid[1][2]</code> reads a cell and <code>grid[1][2] = 60</code> writes one; <code>grid[1]</code> is a row, <code>grid.Count</code> counts the rows and <code>grid[1].Count</code> the cells of one row. The type is written <code>Int64 List[List]</code> (one more <code>[List ...]</code> for each level), which is also the empty list of rows.</p>`
      + ex('guide/nested-lists')
      + `<p>A row is a value like any list: <code>row := grid[0]</code> and <code>copy := grid</code> are independent copies, and a row you <code>Insert</code> into the grid is copied in. A row that has to change is bound to a name, edited and stored back with <code>grid[0] = row</code>; members that read (<code>grid[0].Count</code>, <code>grid[0].Sum</code>) work on <code>grid[0]</code> directly. A node can take and return <code>Int64 List[List]</code> ports, and <code>Where</code>, <code>Any</code>, <code>All</code>, <code>Reverse</code> and <code>Select</code> work on the rows.</p>`
      + ex('guide/nested-lists-rows')
      + `<p>The name <code>List</code> belongs to the language: a binding, port or loop name spelled <code>List</code> is <code>CH2318</code>, and the short <code>List[...]</code> outside a list literal is <code>CH1161</code> because it has no element type to take. A row outside the grid is the usual <code>CH3003</code> at either index. On the list of rows, <code>Contains</code> is <code>CH2244</code>, <code>Sort</code>, <code>Max</code> and <code>Min</code> are <code>CH2316</code>, <code>Sum</code> and <code>Average</code> are <code>CH2317</code>, because a row has no order; arrays never nest (<code>CH2254</code>).</p>`
      + ex('errors/ch2318-list-is-a-reserved-name')
      + ex('errors/ch1161-row-shorthand-outside-a-list'), true),
    section('maps', 'Maps and sets',
      `<p>A map pairs keys with values: <code>stock := string Int64 Map["bolt" : 40, "nut" : 25]</code> is a map from <code>string</code> to <code>Int64</code>, and <code>string Int64 Map[]</code> is the empty one. A key is an integer, <code>bool</code>, <code>char</code> or <code>string</code>; a value is any single type, including a struct. <code>stock["bolt"]</code> reads a value, <code>stock["washer"] = 100</code> replaces the value of an existing key or adds a new key at the end, and <code>stock.Count</code> counts the entries. To ask whether a key is there, <code>has := "nut" -&gt; stock.ContainsKey</code> is a <code>bool</code> and <code>q := "rivet" -&gt; stock.TryGet</code> is an optional (<code>Int64?</code>) that is <code>none</code> when the key is missing, so <code>q ?? 0</code> reads it with a fallback. <code>Print</code> writes one line per entry, <code>Key bolt [35]</code>, in the order the keys were first added.</p>`
      + ex('guide/maps-and-sets')
      + `<p>A set holds each value once: <code>seen := Int64 Set[3, 1]</code>. <code>x -&gt; seen.Add</code> and <code>x -&gt; seen.Remove</code> are statements that do nothing when the item is already there or missing, and <code>x -&gt; seen.Contains</code> is a <code>bool</code>. <code>Print</code> writes <code>Item [3]</code> per item, or <code>Empty set</code>.</p>`
      + ex('guide/sets-membership')
      + `<p>A for-each walks a map as <code>~[ key, value : m ]~&gt;</code> and a set as <code>~[ item : s ]~&gt;</code>, in insertion order. <code>m.Keys</code>, <code>m.Values</code> and <code>s.Items</code> are new lists, so <code>names := m.Keys</code> followed by <code>names.Sort</code> sorts a copy and leaves the map as it was. A map or set is a value like a list: <code>b := a</code> copies it, and it can be an input or output port. Changing a map or set inside the for-each that walks it stops the program with <code>CH3004</code>.</p>`
      + ex('guide/maps-loops')
      + `<p>Reading a key that is not in the map stops the program with <code>CH3014</code> (exit status 2); test with <code>ContainsKey</code> or read with <code>TryGet</code>. <code>Remove</code> and <code>Add</code> change the map or set and give no value (<code>CH2321</code>). A map entry without the colon is <code>CH1162</code>, a key type that is not an integer, <code>bool</code>, <code>char</code> or <code>string</code> is <code>CH2319</code>, a member a map or set does not have is <code>CH2320</code>, a repeated literal key is <code>CH2322</code>, and a for-each with the wrong number of names is <code>CH2323</code>. Maps and sets have no <code>==</code>, are not elements of arrays or lists, and cannot be struct fields, optionals or results. A lookup scans the entries in order, so a map suits hundreds or a few thousand entries rather than millions.</p>`
      + ex('errors/ch1162-map-entry-without-a-colon')
      + ex('errors/ch2319-map-key-of-a-float')
      + ex('errors/ch2321-remove-with-a-value')
      + ex('errors/ch2322-key-written-twice'), true),
    section('edge-cases', 'Edge cases',
      `<p>Mixing element types in an array literal causes <code>CH2250</code>. An index must be an integer (<code>CH2259</code>), and only an array or list can be indexed (<code>CH2258</code>). Reassigning a collection variable onto an immutable <code>=:</code> binding fails with <code>CH2212</code>. Collections have value semantics: copying with <code>b := a</code> and mutating <code>b</code> never changes <code>a</code>.</p>`
      + ex('guide/collections-copy-err')
      + ex('guide/collections-index-err')),
    section('interactions', 'Interactions with other features',
      `<p>The <code>Print</code> reference shows how arrays and lists are formatted when you wire them to <code>Print</code>.</p>`
      + related([['stdlib-print', 'Print Reference'], ['loops', 'Loops'], ['optimization', 'Optimization: List aliasing']]))
  ], {badge: 'NEW'});

  add('comments', 'Language Guide', 'Comments', 'Single-line // comments and why block comments are rejected.', [
    section('concept', 'Concept',
      `<p>Ouroboros supports <code>//</code> single-line comments anywhere whitespace is allowed, from <code>//</code> to the end of the line. There are no block comments: <code>/* ... */</code> fails with <code>CH1103</code>.</p>`
      + compBar()),
    section('minimal', 'Line comments',
      ex('guide/comments-line')),
    section('richer', 'Documenting guard and pipeline logic',
      ex('guide/comments-guards')),
    section('edge-cases', 'Edge cases',
      `<p><code>//</code> inside a string literal like <code>"https://example.com"</code> is part of the string, not a comment. Putting <code>/* ... */</code> anywhere outside strings triggers a compile error.</p>`),
    section('interactions', 'Interactions with other features',
      `<p>A comment on a guard arm or a wiring step helps most when it says why the step is there, not what the syntax does.</p>`
      + related([['tokens-punctuation/punct-comment', '// token'], ['errors', 'Errors (CH1103)']]))
  ]);
})();
