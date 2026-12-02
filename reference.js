/* Builtin catalog for the bootstrap subset. Updated to match Chimera Stage 0. */
window.OURO_API = (() => {
  const out = [];
  const add = (name, signature, family, guide, description, returns = '', status = '') =>
    out.push({name, signature, family, guide, description, returns, status});

  add(
    'Print',
    'value -> Print  ·  [a, b] -< Print  ·  node -> Print  ·  node -< Print  ·  a..b ~> Print  ·  coll ~> Print  ·  [xs, ys] ~< Print',
    'I/O',
    'stdlib-print',
    'Writes each fed value to stdout with no added newline or separator between scalar items. Arrays and lists format each element as Index i [value] followed by a newline; struct and record values print field values concatenated without separators. There is no Print(...) function-call syntax.',
    'Void (side effect; cannot be wired as a := / = value expression, CH2221)',
    'bootstrap'
  );

  add(
    'Exit',
    'Exit  ·  -[ cond -> Exit ]-',
    'Control',
    'stdlib-exit',
    'Terminates the process immediately with exit code 1. Must appear standalone on its own line or as a guard arm target; wiring an input into Exit (such as 1 -> Exit) is rejected with CH2227.',
    'Does not return (process exit code 1)',
    'bootstrap'
  );

  return out;
})();
