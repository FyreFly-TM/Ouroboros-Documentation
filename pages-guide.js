/* Language Guide pages: concept -> minimal -> richer -> edge cases -> interactions. */
(() => {
  const {add, section, compBar, ex, table, note, related, C} = window.OURO_DOC_HELPERS;

  add('nodes', 'Language Guide', 'Nodes & programs', 'Every program starts at node main and composes named computation units with explicit In and Out ports.', [
    section('concept', 'Concept',
      `<p>In Ouroboros, a <code>node</code> is the unit of reusable behavior (similar to a function or procedure in C++, C#, or Python, except inputs and outputs are declared on <code>In[...]</code> and <code>Out[...]</code> ports and wired with arrows). Execution begins at <code>node main</code>, which has no ports.</p>`
      + compBar()),
    section('minimal', 'Minimal example',
      `<p>The smallest runnable program defines <code>node main</code> and ends it with <code>end</code>.</p>`
      + ex('guide/nodes-minimal')),
    section('richer', 'Ports and multi-file modules',
      `<p>Helper nodes accept inputs via <code>In[...]</code> and write results to <code>Out[...]</code>. Input ports are read-only inside the body; output ports are mutable locals that must be assigned before the node finishes.</p>`
      + ex('guide/nodes-ports')
      + `<p>Chimera automatically loads every sibling <code>*.nod</code> file in the same directory as the entry <code>.ouro</code> file into the same program.</p>`
      + ex('guide/nodes-multifile')),
    section('edge-cases', 'Edge cases',
      `<p>Every <code>Out[...]</code> port must be assigned before control leaves the node. Leaving an output unassigned produces <code>CH2214</code> at compile time. Duplicate node names fail with <code>CH2003</code>, and giving <code>node main</code> ports fails with <code>CH1115</code>.</p>`
      + ex('guide/nodes-unset-out')),
    section('interactions', 'Interactions with other features',
      `<p>Nodes work with all wiring arrows (<code>-&gt;</code>, <code>-&lt;</code>, <code>&lt;-</code>, <code>&gt;-</code>), can serve as single-step targets of guards (<code>-[ c -&gt; Helper ]-</code>) and loops (<code>0..n ~&gt; Helper</code>), and can return multiple streams via <code>&gt;~</code> scatter-out.</p>`
      + related([['wiring', 'Wiring & Arrows'], ['bindings', 'Variables & Bindings'], ['tokens-keywords/kw-node', 'node keyword']]))
  ]);

  add('bindings', 'Language Guide', 'Variables & bindings', 'Mutable (:=), immutable (=:), reassignment (=), and sticky types.', [
    section('concept', 'Concept',
      `<p>Ouroboros separates <strong>declaring</strong> a variable from <strong>updating</strong> it. <code>:=</code> creates a mutable binding, <code>=:</code> creates an immutable binding, and <code>=</code> reassigns an existing mutable binding. A binding&#39;s type is <em>sticky</em>: once inferred or annotated, it never changes.</p>`
      + table(['Form', 'Meaning', 'Reassignable?'], [
        [`${C('x := 10')}`, 'Declare mutable binding (type inferred as <code>Int64</code>)', 'Yes (with <code>=</code>)'],
        [`${C('x =: 10')}`, 'Declare immutable binding', 'No (<code>CH2212</code>)'],
        [`${C('Int64 n := 10')}`, 'Explicit type + mutable declare', 'Yes (same type)'],
        [`${C('x = 20')}`, 'Reassign existing mutable binding', '—']
      ])
      + compBar()),
    section('minimal', 'Minimal example',
      ex('guide/bindings-mut-immut')),
    section('richer', 'Top-level bindings and explicit width types',
      `<p>Variables and wires can live at top level outside any <code>node</code>. Top-level bindings initialize before execution and top-level wires run after <code>node main</code> completes.</p>`
      + ex('guide/bindings-toplevel')
      + `<p>Annotating a narrower integer type like <code>Int8</code> pins the binding&#39;s width so overflow wraps modulo 2<sup>8</sup> rather than widening.</p>`
      + ex('guide/bindings-typed-wrap')),
    section('edge-cases', 'Edge cases',
      `<p>Assigning to an immutable <code>=:</code> variable produces <code>CH2212</code>. Redeclaring a variable in the same scope with <code>:=</code> triggers <code>CH2203</code>, and assigning with <code>=</code> before declaring triggers <code>CH2211</code>.</p>`
      + ex('guide/bindings-rebind-immut')),
    section('interactions', 'Interactions with other features',
      `<p>Mutable bindings can be updated by <code>=</code>, <code>++</code>/<code>--</code>, <code>x -[ cond &lt;- a | true &lt;- b ]</code>, <code>Source &gt;- [a, b]</code>, and <code>xs &lt;~ Producer</code>. Note that <code>In[...]</code> ports and loop variables behave as immutable within their scope.</p>`
      + related([['types', 'Types & Sticky Typing'], ['guards', 'Conditionals & Guards'], ['tokens-operators/op-coloneq', ':= operator']]))
  ]);

  add('types', 'Language Guide', 'Types & sticky typing', 'Fixed-width integers, floats, bool, char, string, promotion rules, and sticky types.', [
    section('concept', 'Concept',
      `<p>Every expression has a static type in Stage 0: signed integers (<code>Int8</code>, <code>Int16</code>, <code>Int32</code>, <code>Int64</code>), unsigned integers (<code>UInt8</code>, <code>UInt16</code>, <code>UInt32</code>, <code>UInt64</code>), floats (<code>Float32</code>, <code>Float64</code>), <code>bool</code>, <code>char</code>, <code>string</code>, structs/records, arrays (<code>T[]</code>), and lists (<code>T List</code>).</p>`
      + compBar()),
    section('minimal', 'Minimal example',
      ex('guide/types-integers')),
    section('richer', 'Floats, text, and numeric promotion',
      `<p>Decimal literals infer <code>Float64</code>; single quotes produce <code>char</code>; double quotes produce <code>string</code>.</p>`
      + ex('guide/types-floats-text')
      + `<p>Mixed numeric arithmetic promotes narrower types up to the wider numeric type (or <code>Float64</code> when combining floats and integers).</p>`
      + ex('guide/types-promotion')),
    section('edge-cases', 'Edge cases',
      `<p>Types are sticky: once <code>slot := 10</code> locks in <code>Int32</code>, assigning a <code>string</code> or <code>Float64</code> later is a compile-time error.</p>`
      + ex('guide/types-sticky-mismatch')
      + `<p>A negative literal is range-checked as one value, so <code>Int8 x := -200</code> and <code>UInt8 x := -1</code> fail with <code>CH2210</code> just like <code>Int8 x := 200</code>, while the exact minimum of every signed width (<code>-128</code>, <code>-32768</code>, <code>-2147483648</code>, <code>-9223372036854775808</code>) fits.</p>`
      + ex('guide/types-signed-minimums')
      + ex('errors/ch2210-negative-literal')
      + note('Parenthesised negatives are expressions', '<code>-(200)</code> and <code>0 - 200</code> are arithmetic on <code>200</code>, not literals: they are not range-checked and wrap at the declared width.', true)),
    section('interactions', 'Interactions with other features',
      `<p>Array literals require uniform element types (<code>CH2250</code>), and typed empty collections (<code>Float64[]</code>, <code>string List[]</code>) lock their element type at creation.</p>`
      + related([['bindings', 'Bindings'], ['collections', 'Arrays & Lists'], ['operators', 'Operators & Precedence']]))
  ]);

  add('operators', 'Language Guide', 'Operators & precedence', 'Exact operator precedence, integer wrapping, division by zero, strings, logic, and bitwise rules.', [
    section('concept', 'Concept',
      `<p>Ouroboros shares familiar arithmetic (<code>+ - * / % **</code>), comparison (<code>== != &lt; &gt; &lt;= &gt;=</code>), logic (<code>and or not</code>), and bitwise (<code>&amp; | ^ &lt;&lt; &gt;&gt;</code>) operators, with three critical precedence differences verified in <code>Parser.cs</code>.</p>`
      + table(['Lowest → Highest', 'Operators', 'Watch out'], [
        ['1', `${C('or')}`, 'Short-circuit boolean OR'],
        ['2', `${C('and')}`, 'Short-circuit boolean AND'],
        ['3', `${C('not')}`, 'Prefix boolean negation'],
        ['4–6', `${C('|')} &lt; ${C('^')} &lt; ${C('&')}`, 'Bitwise OR / XOR / AND sit <em>below</em> comparisons!'],
        ['7', `${C('== != < > <= >=')}`, 'Non-chaining comparisons'],
        ['8', `${C('+ -')}`, 'Addition, subtraction, string concatenation'],
        ['9', `${C('* / % << >>')}`, 'Shifts share precedence with <code>* / %</code> (tighter than <code>+ -</code>)'],
        ['10', `${C('**')}`, 'Exponentiation (right-associative)'],
        ['11', `unary ${C('-')}`, 'Binds tighter than <code>**</code> (<code>-2 ** 2 == 4</code>)'],
        ['12', `${C('.field')} / ${C('[i]')}`, 'Member and index postfix access']
      ])
      + compBar()),
    section('minimal', 'Precedence in practice',
      ex('guide/operators-precedence')),
    section('richer', 'Division by zero, strings, logic, and bitwise',
      `<p>Integer <code>/</code> and <code>%</code> by <code>0</code> return <code>0</code> instead of trapping. Float <code>/</code> and <code>%</code> follow IEEE 754: <code>1.5 / 0.0</code> is <code>Infinity</code>, and both <code>0.0 / 0.0</code> and <code>5.5 % 0.0</code> (or <code>% -0.0</code>) are <code>NaN</code>.</p>`
      + ex('guide/operators-zero-div')
      + `<p>Strings support <code>+</code> concatenation and ordinal comparisons (<code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>==</code>, <code>!=</code>). Logical operators require <code>bool</code>.</p>`
      + ex('guide/operators-strings-logic')
      + `<p>Always wrap bitwise sub-expressions in parentheses before comparing with <code>==</code> or <code>!=</code>.</p>`
      + ex('guide/operators-bitwise')),
    section('edge-cases', 'Edge cases',
      `<p>Negative integer exponents fail compile time with <code>CH2220</code>. Remainder keeps the dividend&#39;s sign (<code>-7 % 3 == -1</code>), matching C/C#/x86 rather than Python.</p>`),
    section('interactions', 'Interactions with other features',
      `<p><code>..</code> is a range expression wired to <code>~&gt;</code> rather than an arithmetic operator, and <code>++</code> / <code>--</code> are standalone statements, not expression operators.</p>`
      + related([['tokens-operators', 'Operator Reference'], ['types', 'Types'], ['guards', 'Guards']]))
  ]);

  add('wiring', 'Language Guide', 'Wiring & arrows', 'Moving values into and out of nodes with ->, -<, <-, and >-.', [
    section('concept', 'Concept',
      `<p>Instead of nested function-call syntax, Ouroboros connects producers and consumers with four dataflow arrows: <code>-&gt;</code> (single feed-in), <code>-&lt;</code> (fork-in), <code>&lt;-</code> (single take-out), and <code>&gt;-</code> (fork-out).</p>`
      + compBar()),
    section('minimal', 'Single feed-in and fork-in',
      ex('guide/wiring-single-fork')),
    section('richer', 'Single take-out, fork-out, and zero-arg node caching',
      `<p><code>&lt;-</code> reads a single output from a zero-input node; <code>&gt;-</code> unpacks multiple outputs into already-declared variables.</p>`
      + ex('guide/wiring-take-forkout')
      + `<p>When you read a zero-argument node multiple times with <code>&lt;-</code> or <code>&gt;-</code>, Chimera runs it lazily once and reuses its cached output ports for subsequent reads (both in the interpreter and in <code>Lowering.cs</code>).</p>`
      + ex('guide/wiring-zeroarg-cache')),
    section('edge-cases', 'Edge cases',
      `<p>Supplying more values than a node&#39;s <code>In[...]</code> ports fails with <code>CH2226</code>; supplying fewer leaves the remaining ports unbound. Feeding outputs from a zero-output node like <code>Print</code> into a variable also fails.</p>`
      + ex('guide/wiring-extra-inputs-err')
      + ex('guide/wiring-arity-err')
      + note('<- and >- need a node without In', '<code>&lt;-</code> and <code>&gt;-</code> run the source node without inputs, so a node that declares <code>In[...]</code> is rejected with <code>CH2255</code> by both the interpreter and native code. Feed such nodes with <code>res := arg -&gt; Node</code> or <code>res := [a, b] -&lt; Node</code>.')
      + ex('guide/wiring-take-out-param-err')),
    section('interactions', 'Interactions with other features',
      `<p>Iteration arrows (<code>~&gt;</code>, <code>~&lt;</code>, <code>&lt;~</code>, <code>&gt;~</code>) extend these four shapes to ranges, while loops, and collections.</p>`
      + related([['nodes', 'Nodes'], ['collections', 'Collections & Iteration Arrows'], ['loops', 'Loops']]))
  ]);

  add('guards', 'Language Guide', 'Conditionals & guards', 'Branch with statement guards (-[ ... ]-) and variable-assignment guards (x -[ ... ]).', [
    section('concept', 'Concept',
      `<p>Ouroboros replaces <code>if / else</code> with two guard forms: <strong>statement guards</strong> (<code>-[ cond -&gt; Target | Default ]-</code>) for routing execution, and <strong>assignment guards</strong> (<code>x -[ cond &lt;- expr | true &lt;- fallback ]</code>) for choosing a value.</p>`
      + compBar()),
    section('minimal', 'Assignment guard',
      ex('guide/guards-inline')),
    section('richer', 'Statement guards, Exit termination, and multi-condition grading',
      `<p>Statement guards evaluate conditions top-to-bottom and run the first matching branch, or the optional bare fallback arm before <code>]-</code>.</p>`
      + ex('guide/guards-statement')
      + `<p>Combining a guard with <code>Exit</code> implements early termination on invalid state.</p>`
      + ex('guide/guards-exit-halt')
      + `<p>Chained assignment guards classify ranges cleanly without nested <code>if / else if</code> pyramids.</p>`
      + ex('guide/guards-multi-assign')),
    section('edge-cases', 'Edge cases',
      `<p>Every condition must have type <code>bool</code> (<code>CH2223</code>). Assignment guards require the target variable to already exist (declare with <code>:=</code> first, or hit <code>CH2211</code>), and there is no <code>_</code> wildcard — write <code>| true &lt;- fallback</code> in assignment guards or <code>| FallbackNode ]-</code> in statement guards.</p>`),
    section('interactions', 'Interactions with other features',
      `<p>Statement guards can run inside helper nodes invoked from <code>~[cond]~&gt;</code> or <code>a..b ~&gt;</code> loops, and can assign values back into <code>Out[...]</code> ports.</p>`
      + related([['tokens-punctuation/punct-guardopen', '-[ punctuation'], ['stdlib-exit', 'Exit'], ['loops', 'Loops']]))
  ]);

  add('loops', 'Language Guide', 'Loops & iterations', 'While loops (~[cond]~>), half-open ranges (a..b ~>), ++/--, and nested helpers.', [
    section('concept', 'Concept',
      `<p>Ouroboros provides two core loop constructs plus collection iteration: condition-controlled while loops (<code>~[cond]~&gt; singleTarget</code>) and half-open integer range loops (<code>start..end ~&gt; target</code>). Neither opens an <code>end</code> block — loops drive a single statement or helper node.</p>`
      + compBar()),
    section('minimal', 'While loop',
      ex('guide/loops-while')),
    section('richer', 'Range loops, ++/--, and nested iteration',
      `<p><code>start..end ~&gt; Node</code> feeds each integer from <code>start</code> through <code>end - 1</code> into <code>Node</code>. When <code>start &gt;= end</code>, the loop runs zero times.</p>`
      + ex('guide/loops-range')
      + `<p><code>++</code> and <code>--</code> mutate a numeric binding by 1 as standalone statements.</p>`
      + ex('guide/loops-incdec')
      + `<p>To run multi-step bodies or nested loops, have the outer range feed a helper <code>node</code> that runs an inner loop.</p>`
      + ex('guide/loops-nested')),
    section('edge-cases', 'Edge cases',
      `<p>The while condition must be <code>bool</code> (<code>CH2223</code>). Attempting to append <code>end</code> after <code>~[cond]~&gt;</code> is a parse error, and <code>++</code>/<code>--</code> cannot be used inside expressions or on <code>=:</code> variables.</p>`),
    section('interactions', 'Interactions with other features',
      `<p>For collection-driven loops (<code>xs ~&gt;</code>, <code>[as, bs] ~&lt;</code>, <code>xs &lt;~</code>, <code>&gt;~</code>), see the Collections guide.</p>`
      + related([['collections', 'Collections & Lists'], ['guards', 'Guards'], ['optimization', 'Optimization: ranges vs arrays']]))
  ]);

  add('structs', 'Language Guide', 'Structs & records', 'Mutable struct node, immutable record node, value-copy semantics, and field access.', [
    section('concept', 'Concept',
      `<p>Custom composite types come in two flavors: <code>struct node Name</code> (mutable fields) and <code>record node Name</code> (immutable fields). Both declare fields inside <code>In[...]</code>, construct via <code>Name(v1, v2)</code>, and read fields with <code>.field</code>.</p>`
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
      `<p>Note that in native codegen (<code>Lowering.cs</code>), every <code>s.field = val</code> copies the struct header/fields to the arena — see the Optimization Guide when updating many fields in a hot loop.</p>`
      + related([['optimization', 'Optimization Guide'], ['tokens-keywords/kw-struct', 'struct'], ['tokens-keywords/kw-record', 'record']]))
  ]);

  add('collections', 'Language Guide', 'Arrays & lists', 'Fixed-literal arrays, growable T List[], zip (~<), append (<~), scatter (>~), and copy rules.', [
    section('concept', 'Concept',
      `<p>Ouroboros provides uniform-type arrays (<code>[10, 20, 30]</code>, <code>Int32[]</code>) and growable lists (<code>Int32 List[]</code>). Elements are zero-indexed with <code>xs[i]</code> and support declarative pipeline wires: <code>xs ~&gt;</code> (for-each), <code>[as, bs] ~&lt;</code> (zip), <code>xs &lt;~</code> (append), and <code>&gt;~</code> (scatter).</p>`
      + compBar()),
    section('minimal', 'Arrays and indexing',
      ex('guide/collections-arrays')),
    section('richer', 'Growable lists, zip (~<), and scatter (>~)',
      `<p>Declare an empty growable list with <code>T List[]</code> and push elements from a producer node with <code>&lt;~</code>.</p>`
      + ex('guide/collections-lists')
      + `<p><code>&gt;~</code> scatters multi-output producer streams into multiple lists, and <code>~&lt;</code> zips multiple collections element-by-element into a multi-input node.</p>`
      + ex('guide/collections-zip-scatter')),
    section('edge-cases', 'Edge cases',
      `<p>Mixing element types in an array literal causes <code>CH2250</code>. Reassigning a collection variable onto an immutable <code>=:</code> binding fails with <code>CH2212</code>. Watch list aliasing: copying <code>b := a</code> shares backing storage until one grows away from the tail.</p>`
      + ex('guide/collections-copy-err')),
    section('interactions', 'Interactions with other features',
      `<p>See <code>Print</code> in the Standard Library Reference for how arrays and lists format automatically when wired to <code>Print</code>.</p>`
      + related([['stdlib-print', 'Print Reference'], ['loops', 'Loops'], ['optimization', 'Optimization: List aliasing']]))
  ]);

  add('comments', 'Language Guide', 'Comments', 'Single-line // comments and why block comments are rejected.', [
    section('concept', 'Concept',
      `<p>Ouroboros supports <code>//</code> single-line comments anywhere whitespace is allowed, from <code>//</code> to the end of the line. Block comments (<code>/* ... */</code>) are intentionally absent in Stage 0 and fail with <code>CH1103</code>.</p>`
      + compBar()),
    section('minimal', 'Line comments',
      ex('guide/comments-line')),
    section('richer', 'Documenting guard and pipeline logic',
      ex('guide/comments-guards')),
    section('edge-cases', 'Edge cases',
      `<p><code>//</code> inside a string literal like <code>"https://example.com"</code> is part of the string, not a comment. Putting <code>/* ... */</code> anywhere outside strings triggers a compile error.</p>`),
    section('interactions', 'Interactions with other features',
      `<p>Comment each guard arm or wiring step with concise intent rather than obvious syntax restatement.</p>`
      + related([['tokens-punctuation/punct-comment', '// token'], ['errors', 'Errors (CH1103)']]))
  ]);
})();
