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
        [`${C('x = 20')}`, 'Reassign existing mutable binding', 'n/a']
      ])
      + compBar()),
    section('minimal', 'Minimal example',
      ex('guide/bindings-mut-immut')),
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
      + ex('errors/ch2270-binding-named-like-node'), true),
    section('interactions', 'Interactions with other features',
      `<p>Mutable bindings (including <code>In[...]</code> ports inside a node body) can be updated by <code>=</code>, <code>++</code>/<code>--</code>, <code>x -[ cond &lt;- a | &lt;- b ]</code>, <code>Source &gt;- [a, b]</code>, and <code>xs &lt;~ Producer</code>.</p>`
      + related([['types', 'Types & Sticky Typing'], ['guards', 'Conditionals & Guards'], ['tokens-operators/op-coloneq', ':= operator']]))
  ], {badge: 'NEW'});

  add('types', 'Language Guide', 'Types & sticky typing', 'Fixed-width integers, floats, bool, char, string, promotion rules, and sticky types.', [
    section('concept', 'Concept',
      `<p>Every expression has a static type in Stage 0: signed integers (<code>Int8</code>, <code>Int16</code>, <code>Int32</code>, <code>Int64</code>), unsigned integers (<code>UInt8</code>, <code>UInt16</code>, <code>UInt32</code>, <code>UInt64</code>), floats (<code>Float32</code>, <code>Float64</code>), <code>bool</code>, <code>char</code>, <code>string</code>, structs/records, arrays (<code>T[]</code>), and lists (<code>T List</code>).</p>`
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
    section('richer', 'Statement guards, Exit termination, and multi-condition grading',
      `<p>Statement guards evaluate conditions top-to-bottom and run the first matching branch, or the optional bare fallback arm before <code>]-</code>.</p>`
      + ex('guide/guards-statement')
      + `<p>A guard arm that targets <code>Exit</code> stops the program as soon as the state is invalid.</p>`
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
    section('richer', 'Immutable record node and value-copy semantics',
      `<p>Use <code>record node</code> when fields must never change after construction.</p>`
      + ex('guide/structs-record')
      + `<p>Assigning a struct to another variable (<code>b := a</code>) or passing it into a node copies the struct&#39;s fields by value, so mutating <code>b.field</code> never alters <code>a.field</code>.</p>`
      + ex('guide/structs-copy')),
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
    section('growth', 'Lists grow as far as you need',
      `<p>A list has no fixed size: it makes room as elements arrive, so a loop can add a hundred thousand elements and edit or remove them again. Copies stay independent, so <code>b := a</code> followed by an edit of <code>b</code> never changes <code>a</code>, however large the list. <code>Insert</code> at the end is cheap; <code>Insert</code> at the front and <code>RemoveAt(0)</code> move every element and take time proportional to <code>Count</code>.</p>`
      + ex('guide/collections-growth'), true),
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
