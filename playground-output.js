/* Playground run results as HTML for the IDE panel and status bar: the outcome of a run, the Problems list grouped by
   file, the program output and the terminal transcript. Pure functions, so the tests run them without a browser. */
(root => {
  /* Output beyond this many characters stays downloadable in full; the page shows its end so the tab stays responsive. */
  const SHOWN_CHARS = 500000;
  /* Each terminal entry keeps the end of its output; the Output view has the whole of the latest run. */
  const TERMINAL_CHARS = 20000;
  const TERMINAL_ENTRIES = 20;

  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;'}[c]));
  const fmt = n => Number(n).toLocaleString('en-US');
  const seconds = ms => `${(ms / 1000).toFixed(ms < 10000 ? 1 : 0)} s`;
  const shownText = (text, limit = SHOWN_CHARS) => (text.length > limit ? text.slice(text.length - limit) : text);
  const isError = d => d.severity === 'error';

  function counts(diagnostics) {
    const errors = diagnostics.filter(isError).length;
    return {errors, warnings: diagnostics.length - errors};
  }

  /* How a run ended: kind is ok, warn (non-zero exit), bad (error or out of memory) or stopped. */
  function outcomeOf(result) {
    if (result.stopped) return {kind: 'stopped', label: `Stopped after ${seconds(result.durationMs)}`};
    if (result.memoryLimitExceeded) return {kind: 'bad', label: 'Stopped: the browser ran out of memory'};
    if (result.diagnostics.some(isError)) return {kind: 'bad', label: `Error · exit ${result.exitCode}`};
    return {kind: result.exitCode === 0 ? 'ok' : 'warn', label: `Exit code ${result.exitCode}`};
  }

  const where = d => `${d.file ? `${d.file}:` : ''}${d.line ? `${d.line}${d.column ? `:${d.column}` : ''}` : ''}` || 'no location';

  /* Diagnostics grouped by the workspace file they point at (resolve(d) gives its path or null), files by path, then the
     ones without a workspace location; each group lists its diagnostics by line and column. */
  function problemGroups(diagnostics, resolve) {
    const groups = new Map();
    diagnostics.forEach((d, index) => {
      const path = resolve(d);
      if (!groups.has(path)) groups.set(path, []);
      groups.get(path).push({d, path, index});
    });
    const byPlace = (a, b) => (a.d.line || 0) - (b.d.line || 0) || (a.d.column || 0) - (b.d.column || 0) || a.index - b.index;
    return [...groups.keys()]
      .sort((a, b) => (a === null) - (b === null) || (a < b ? -1 : a > b ? 1 : 0))
      .map(path => ({path, items: groups.get(path).sort(byPlace)}));
  }

  const severityIcon = d => (isError(d) ? '<span class="ide-sev error" aria-label="Error">⊗</span>' : '<span class="ide-sev warning" aria-label="Warning">⚠</span>');

  /* The Problems view. `ran` is false before the first run. */
  function problemsHtml(groups, ran) {
    if (!groups.length) return `<p class="ide-panel-empty">${ran ? 'No problems were found in the last run.' : 'Run the program to check it for problems.'}</p>`;
    return `<div class="ide-problems" role="list" aria-label="Problems">${groups.map(group => {
      const head = group.path === null ? 'Without a file in the workspace' : group.path;
      return `<div class="ide-pgroup" role="listitem"><div class="ide-pfile"><span class="ide-pname">${esc(head)}</span><span class="ide-badge">${fmt(group.items.length)}</span></div>${group.items.map(({d, path}) => {
        const target = path && d.line ? ` data-pg="jump" data-path="${esc(path)}" data-line="${d.line}" data-column="${d.column || 1}"` : ' disabled';
        const help = d.help ? ` title="${esc(d.help)}"` : '';
        return `<button type="button" class="ide-problem ${isError(d) ? 'error' : 'warning'}"${target}${help}>${severityIcon(d)}<span class="ide-pmsg">${esc(d.message)}</span><span class="ide-pcode">${esc(d.code)}</span><span class="ide-ploc">${path && d.line ? `[Ln ${d.line}${d.column ? `, Col ${d.column}` : ''}]` : esc(where(d))}</span></button>`;
      }).join('')}</div>`;
    }).join('')}</div>`;
  }

  /* The Output view after a run: outcome pills, stdout, what was printed before an error, and stderr the diagnostics do not cover.
     `download` is a link to the whole stdout when it is longer than the page shows. */
  function outputHtml(result, printed, download = '') {
    const failed = result.diagnostics.some(isError);
    const outcome = outcomeOf(result);
    const pills = [[outcome.kind === 'stopped' ? 'warn' : outcome.kind, outcome.label]];
    if (!result.stopped) pills.push(['', `${fmt(result.durationMs)} ms`]);
    if (result.diagnostics.length) {
      const {errors, warnings} = counts(result.diagnostics);
      pills.push(['bad', `${fmt(errors)} error${errors === 1 ? '' : 's'}, ${fmt(warnings)} warning${warnings === 1 ? '' : 's'} in Problems`]);
    }
    const stdout = result.stdout;
    const note = stdout.length > SHOWN_CHARS && download
      ? `<p class="pg-note">Showing the last ${fmt(SHOWN_CHARS)} of ${fmt(stdout.length)} characters. <a href="${esc(download)}" download="output.txt">Download the whole output</a>.</p>`
      : '';
    const label = result.stopped ? 'Output so far (stdout)' : 'Output (stdout)';
    const block = `<div class="ide-out${!(result.exitCode === 0 && !failed) && !result.stopped ? ' is-err' : ''}"><div class="ide-out-label"><span>${label}</span><span>${result.stopped ? 'stopped' : `exit ${result.exitCode}`}</span></div><pre>${esc(stdout === '' ? '(no stdout)' : shownText(stdout))}</pre></div>`;
    const discarded = !result.stopped && failed && stdout === '' && printed !== ''
      ? `<details class="pg-printed"><summary>Printed before the error (${fmt(printed.length)} characters)</summary><pre>${esc(shownText(printed))}</pre><p class="pg-note">A run that ends in an error reports no stdout; this is what the program printed while it ran.</p></details>`
      : '';
    const extra = result.diagnostics.length ? '' : result.stderr.split('\n').filter(line => line.trim()).join('\n');
    return `<div class="pg-pills">${pills.map(([kind, text]) => `<span class="pg-pill ${kind}">${esc(text)}</span>`).join('')}</div>`
      + block + note + discarded
      + (extra ? `<div class="ide-out is-err"><div class="ide-out-label"><span>Error output (stderr)</span></div><pre>${esc(extra)}</pre></div>` : '');
  }

  /* One terminal entry: the run line, the program output, the compiler's rendered diagnostics and how the run ended.
     `run` is {entry, files} and `ending` is {result} or {problem}. While the program runs, ending is null. */
  function terminalEntryHtml(run, printed, ending) {
    const others = run.files - 1;
    const head = `<div class="ide-term-cmd"><span class="ide-term-prompt" aria-hidden="true">❯</span> run ${esc(run.entry)}${others > 0 ? `<span class="ide-term-dim"> with ${fmt(others)} other file${others === 1 ? '' : 's'}</span>` : ''}</div>`;
    if (!ending) return `${head}<pre class="ide-term-out" data-live="true">${esc(shownText(printed, TERMINAL_CHARS))}</pre><div class="ide-term-exit running">running…</div>`;
    if (ending.problem) return `${head}<div class="ide-term-exit bad">${esc(ending.problem)}</div>`;
    const result = ending.result;
    const outcome = outcomeOf(result);
    const shown = result.stdout || (result.diagnostics.some(isError) ? printed : '');
    return head
      + (shown ? `<pre class="ide-term-out">${esc(shownText(shown, TERMINAL_CHARS))}</pre>` : '')
      + (result.stderr.trim() ? `<pre class="ide-term-out is-err">${esc(shownText(result.stderr, TERMINAL_CHARS))}</pre>` : '')
      + `<div class="ide-term-exit ${outcome.kind}">${esc(outcome.label)}${result.stopped ? '' : ` · ${fmt(result.durationMs)} ms`}</div>`;
  }

  root.OURO_PLAYGROUND_OUTPUT = {
    SHOWN_CHARS, TERMINAL_CHARS, TERMINAL_ENTRIES, esc, fmt, seconds, shownText, counts, outcomeOf, where, problemGroups,
    problemsHtml, outputHtml, terminalEntryHtml
  };
})(typeof window === 'undefined' ? globalThis : window);
