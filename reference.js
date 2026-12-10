/* Builtin catalog for Stage 0. */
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
    'in Stage 0'
  );

  add(
    'PrintError',
    'value -> PrintError  ·  [a, b] -< PrintError  ·  -[ expr ]-> PrintError  ·  coll ~> PrintError',
    'I/O',
    'stdlib-printerror',
    'Writes each fed value to standard error exactly as Print writes it to standard output: same text for every value, UTF-8, no added newline. Standard output and standard error are separate streams.',
    'Void (side effect; cannot be wired as a := / = value expression, CH2221)',
    'in Stage 0'
  );

  add(
    'Exit',
    'Exit  ·  code -> Exit  ·  -[ cond -> Exit ]-',
    'Control',
    'stdlib-exit',
    'Ends the program immediately. Alone on its own line, or as a guard arm target, it exits with status 1; code -> Exit exits with the integer code (its low eight bits, so 256 is 0 and -1 is 255). A code that is not an integer, or any arrow other than a single ->, is rejected with CH2227.',
    'Does not return (exit status 1 or the given code)',
    'in Stage 0'
  );

  add(
    'Text',
    '[a, b] -< Text  ·  x -> Text',
    'Conversion',
    'types/conversions',
    'Joins numbers, bool, char, string, enum members and optionals into one string, written as Print writes them. It produces a value, so it feeds a binding.',
    'string',
    'in Stage 0'
  );

  add(
    'Format',
    '[x, "D5"] -< Format  ·  [x, "X"] -< Format  ·  [x, "F2"] -< Format',
    'Conversion',
    'types/conversions',
    'Shapes a number as text. The specification is a string literal: D pads decimal digits, X and x write hexadecimal, F fixes the digits after the point, each with an optional count up to 30.',
    'string',
    'in Stage 0'
  );

  add(
    'Cast',
    'x -> Int64  ·  x -> UInt8  ·  x -> Float64  ·  n -> char',
    'Conversion',
    'types/conversions',
    'Converts between the number types and char. An integer wraps to the target width, a float truncates toward zero and clamps at the Int64 limits, and char takes the low 16 bits. A bool or string is not castable (CH2277).',
    'the target type',
    'in Stage 0'
  );

  add(
    'Int64.Parse',
    'text -> Int64.Parse  ·  text -> Int64.TryParse >- [ok, value]',
    'Conversion',
    'types/conversions',
    'Reads an optional sign and digits. Parse stops the program with CH3006 for anything else; TryParse never stops and gives ok and a value that is 0 when the text was not a number.',
    'Int64, or bool and Int64',
    'in Stage 0'
  );

  add(
    'String members',
    's.Length  ·  s.Trim  ·  s.ToUpper  ·  s.ToLower  ·  s[i]  ·  "," -> s.Split  ·  x -> s.Contains  ·  x -> s.IndexOf  ·  [i, n] -< s.Substring  ·  [a, b] -< s.Replace  ·  w -> s.PadLeft',
    'Strings',
    'types/strings',
    'A string knows its length, can be trimmed, case-changed, indexed, split, searched, cut, replaced and padded. A position outside the string is CH3007, an empty separator or pattern is CH3008.',
    'int, string, bool or string List by member',
    'in Stage 0'
  );

  add(
    'Join',
    '[", ", items] -< Join',
    'Strings',
    'types/strings',
    'Glues the elements of a list into one string with a separator between them.',
    'string',
    'in Stage 0'
  );

  add(
    'IsDigit / IsLetter',
    'c -> IsDigit  ·  c -> IsLetter',
    'Strings',
    'types/strings',
    'Tests whether one char is a decimal digit or a letter.',
    'bool',
    'in Stage 0'
  );

  add(
    'Args',
    'argv <- Args',
    'Console and files',
    'types/io',
    'Fills a string List with the arguments the program was started with, not counting the program itself.',
    'string List',
    'in Stage 0'
  );

  add(
    'ReadLine / NextLine',
    'answer <- ReadLine  ·  prompt -> NextLine',
    'Console and files',
    'types/io',
    'Reads one line of standard input without its line ending, or an empty string when the input has ended. NextLine prints a prompt first and reads the next line.',
    'string',
    'in Stage 0'
  );

  add(
    'ReadLines / WriteLines',
    'path -> ReadLines  ·  [path, lines] -< WriteLines',
    'Console and files',
    'types/io',
    'Reads a UTF-8 text file as a list of lines, or replaces a file with the lines, each followed by a line feed. A file that cannot be read or written is CH3009 or CH3010.',
    'string List, or nothing',
    'in Stage 0'
  );

  add(
    'DeleteFile / TempDir / PathJoin',
    'path -> DeleteFile  ·  TempDir  ·  [folder, name] -< PathJoin',
    'Console and files',
    'types/io',
    'Removes a file (one that is not there is fine; failure is CH3011), names the folder for temporary files, and joins a folder and a file name with the right separator.',
    'string, or nothing',
    'in Stage 0'
  );

  add(
    'Abs / Min / Max / Clamp',
    'x -> Abs  ·  [a, b] -< Min  ·  [a, b] -< Max  ·  [x, low, high] -< Clamp',
    'Math',
    'types/math',
    'Work on numbers of one type and give that type. Values of two types or a value that is not a number is CH2284; too few values is CH2286.',
    'the input type',
    'in Stage 0'
  );

  add(
    'Sqrt / Floor / Ceil / Round',
    'x -> Sqrt  ·  x -> Floor  ·  x -> Ceil  ·  x -> Round',
    'Math',
    'types/math',
    'Take a Float64 and give a Float64. Sqrt of a negative number is NaN; Round sends a half away from zero.',
    'Float64',
    'in Stage 0'
  );

  add(
    'Pi',
    'area := Pi * r * r',
    'Math',
    'types/math',
    'The Float64 constant 3.141592653589793. It is read as a value, and the name is reserved (CH2285).',
    'Float64',
    'in Stage 0'
  );

  add(
    'Ok / Err',
    'Int64 Result r := x -> Ok  ·  Int64 Result r := "message" -> Err',
    'Results',
    'types/results',
    'Make a result that holds a value or an error message. IsOk, Error and Value read it and r.ValueOr supplies a fallback; Value of an error stops the program with CH3012.',
    'T Result',
    'in Stage 0'
  );

  add(
    'List members',
    'xs.Count  ·  [i, v] -< xs.Insert  ·  i -> xs.RemoveAt  ·  v -> xs.Contains  ·  xs[i]  ·  xs[i] = v',
    'Collections',
    'collections/indexing',
    'Count, edit and test a list or array. A position outside the collection stops the program with CH3003.',
    'by member',
    'in Stage 0'
  );

  add(
    'List queries',
    'f -> xs.Where  ·  f -> xs.Select  ·  xs.Sum  ·  xs.Max  ·  xs.Min  ·  xs.Average  ·  xs.Sort  ·  xs.Reverse',
    'Collections',
    'collections/queries',
    'Filter, map, test, total and sort a list with node values. Sort and Reverse change the list in place.',
    'by member',
    'in Stage 0'
  );

  add(
    'Map and Set members',
    'm[k]  ·  k -> m.TryGet  ·  k -> m.ContainsKey  ·  m.Keys  ·  m.Values  ·  x -> s.Add  ·  x -> s.Remove  ·  x -> s.Contains',
    'Collections',
    'collections/maps',
    'Read, test and change a map or set. Reading a missing key stops the program with CH3014; TryGet gives an optional instead.',
    'by member',
    'in Stage 0'
  );

  add(
    'Raise',
    '"message" -> Raise',
    'Control',
    'types/try-catch',
    'Raises a string message. A guard arm -> Raise uses the message raised. Rethrow in catch with msg -> Raise. Uncaught Raise is CH3015.',
    'does not return',
    'in Stage 0'
  );

  add(
    'try / catch / finally',
    'r := try T … catch msg … finally … end',
    'Control',
    'types/try-catch',
    'Typed try yields a T Result via -> Ok / -> Err. Bare try is a statement. Finally runs before Raise, return and Exit leave.',
    'T Result (typed) or none (bare)',
    'in Stage 0'
  );

  add(
    'ImportNative',
    'ImportNative "lib" As Alias  ·  Alias.symbol',
    'Interop',
    'types/import-native',
    'Loads a shared library. Empty-body stubs in the same file become C exports called as Alias.name. Ports may be numbers, bool, char, Ptr, or fixed-layout structs. The Playground reports CH3016.',
    'Ordinary Out values',
    'in Stage 0'
  );

  add(
    'Alloc / Pin / Buffer',
    'n -> Alloc  ·  buf -> Pin  ·  [buf, off, v] -< StoreF32  ·  SimdLoadF32',
    'Memory',
    'types/raw-memory',
    'Off-heap Buffer with byte-offset Float32 store/load, Pin for FFI, and SimdF32x4 lane ops. Wrong shapes are CH2354; out of range or free while pinned is CH3017.',
    'Buffer / Ptr / Float32 / SimdF32x4',
    'in Stage 0'
  );

  add(
    'Spawn / Join / Mutex / atomics',
    'entry -> Spawn  ·  t -> Join  ·  m -> Lock  ·  [hits, 1] -< AtomicAdd',
    'Concurrency',
    'types/threads',
    'OS threads with shared file-scope bindings, Mutex Lock/Unlock, and AtomicInt64 / AtomicPtr load/store/add/cas. Task arrows stay as they are. Codes CH2355 and CH3018.',
    'Thread / Mutex / AtomicInt64 / AtomicPtr',
    'in Stage 0'
  );

  add(
    'variable / .var math',
    'Import "types.var"  ·  v := Vector3  ·  other -> v.Add  ·  m.TransformPoint',
    'Types',
    'types/var-files',
    'Custom value types in .var files with nested fields and methods. Standard vectors, quaternions and matrices expose Add/Dot/Cross/Normalize, Multiply, Mul and TransformPoint — not operators.',
    'Variable values',
    'in Stage 0'
  );

  return out;
})();
