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
    section('wn-errors', 'New errors',
      `<p>The new features come with their own diagnostics. A run-time code stops the program with exit status 2 and names the list or the bound involved; a compile code points at the line.</p>`
      + table(['Code', 'When it appears', 'Guide'], [
        [C('CH2269'), 'A range with a negative literal bound counts as an unsigned type, such as <code>-1..limit</code> with a <code>UInt64</code> bound', '<a href="#loops/range-sign">Ranges with a negative bound</a>'],
        [C('CH3005'), 'The same range, when the negative bound is not a literal: found before the first pass', '<a href="#loops/range-sign">Ranges with a negative bound</a>'],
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
      + related([['errors/err-catalog', 'Every diagnostic code'], ['errors', 'Errors & diagnostics']]), true)
  ], {first: true, pinned: true, badge: 'NEW', nav: "What's New"});
})();
