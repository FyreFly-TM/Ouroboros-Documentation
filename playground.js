/* Playground page: unlocks the encrypted in-browser interpreter (playground-engine.js) with the reader's access token, then
   shows the IDE (playground-ide.js) over the reader's workspace of .ouro and .nod files. */
(() => {
  const {add, section, esc} = window.OURO_DOC_HELPERS;

  const TOKEN_KEY = 'ouro-playground-token';
  const LEGACY_KEYS = ['ouro-playground-source', 'ouro-playground-files'];

  const session = {
    get(key) { try { return sessionStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { sessionStorage.setItem(key, value); } catch { /* storage unavailable: the token then lives only until the next page change */ } },
    remove(key) { try { sessionStorage.removeItem(key); } catch { /* nothing stored to remove */ } }
  };
  const local = (() => { try { return window.localStorage; } catch { return null; } })();

  function mount(root) {
    const app = root.querySelector('#pg-app');
    if (!app) return;
    let engine = null;
    let token = session.get(TOKEN_KEY);
    let ide = null;
    LEGACY_KEYS.forEach(key => session.remove(key));

    const alive = () => app.isConnected;
    const show = html => {
      if (ide) { ide.dispose(); ide = null; }
      app.innerHTML = html;
    };

    function showChecking() {
      show('<p class="pg-checking" role="status">Loading the Playground…</p>');
    }

    const withCode = outcome => `${outcome.message} (Error code ${outcome.code})`;

    function showOffline(outcome) {
      show(`<div class="callout warning"><strong>Playground unavailable right now</strong>${esc(outcome.message)}<span class="pg-errcode">Error code ${esc(outcome.code)}</span></div><div class="button-row"><button class="button secondary" type="button" data-pg="recheck">Try again</button></div>`);
    }

    function showSignin(message = '') {
      show('<form class="pg-signin" data-pg="signin" autocomplete="off"><label for="pg-token">Access token</label><div class="pg-row"><input id="pg-token" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Paste your access token" aria-describedby="pg-signin-note"><button class="button" type="submit">Unlock</button></div><p class="pg-note" id="pg-signin-note">You need an access token to run code here. Ask the site owner for one.</p><p class="pg-error" id="pg-signin-error" role="alert"></p></form>');
      app.querySelector('#pg-signin-error').textContent = message;
      app.querySelector('#pg-token').focus({preventScroll: true});
    }

    function signOut(message = '') {
      token = null;
      engine.lock();
      session.remove(TOKEN_KEY);
      showSignin(message);
    }

    function showWorkspace() {
      show('');
      ide = window.OURO_PLAYGROUND_IDE.mount(app, {engine, local, onSignOut: signOut});
    }

    async function signIn(candidate) {
      showChecking();
      let outcome;
      try {
        outcome = await engine.unlock(candidate);
      } catch (error) {
        console.error(`Ouroboros Playground PG-ERR: ${(error && error.name) || 'Error'}`);
        outcome = {ok: false, code: 'PG-ERR', message: 'The Playground ran into an unexpected problem. Reload the page and try again.'};
      }
      if (!alive()) return;
      if (outcome.ok) { token = candidate; session.set(TOKEN_KEY, token); return showWorkspace(); }
      if (outcome.code === 'PG-DEC') {
        token = null;
        session.remove(TOKEN_KEY);
        return showSignin(withCode(outcome));
      }
      // The token itself was not refused, so keep it for the retry button.
      token = candidate;
      return showOffline(outcome);
    }

    app.addEventListener('click', event => {
      if (event.target.closest('[data-pg="recheck"]')) start();
    });
    app.addEventListener('submit', event => {
      if (event.target.dataset.pg !== 'signin') return;
      event.preventDefault();
      const input = app.querySelector('#pg-token');
      const candidate = input ? window.OURO_PLAYGROUND_BUNDLE.normalizeToken(input.value) : '';
      if (!candidate) { app.querySelector('#pg-signin-error').textContent = 'Enter your access token.'; return; }
      signIn(candidate);
    });

    async function start() {
      if (engine) engine.lock();
      showChecking();
      const found = await window.OURO_PLAYGROUND_ENGINE.detect();
      if (!alive()) return;
      if (!found.ok) { engine = null; showOffline(found); return; }
      engine = found.engine;
      if (token) await signIn(token); else showSignin();
    }

    const flush = () => { if (ide) ide.flush(); };
    const leave = () => setTimeout(() => {
      if (alive()) return;
      if (ide) { ide.dispose(); ide = null; }
      if (engine) engine.lock();
      window.removeEventListener('hashchange', leave);
      window.removeEventListener('pagehide', flush);
    });
    window.addEventListener('hashchange', leave);
    window.addEventListener('pagehide', flush);
    start();
  }

  const keys = (...parts) => parts.map(part => `<kbd>${part}</kbd>`).join('+');
  const shortcuts = [
    ['Run the program', `${keys('F5')} or ${keys('Ctrl', 'Enter')}`],
    ['Stop the program', keys('Shift', 'F5')],
    ['Save the open file', keys('Ctrl', 'S')],
    ['Show or hide the explorer', keys('Ctrl', 'B')],
    ['Show or hide the panel', keys('Ctrl', 'J')],
    ['Problems, Output, Terminal', `${keys('Ctrl', 'Shift', 'M')}, ${keys('Ctrl', 'Shift', 'U')}, ${keys('Ctrl', '`')}`],
    ['Next or previous problem', `${keys('F8')}, ${keys('Shift', 'F8')}`],
    ['Indent or outdent lines', `${keys('Tab')}, ${keys('Shift', 'Tab')}`],
    ['Comment or uncomment lines', keys('Ctrl', '/')],
    ['Leave the editor with the keyboard', `${keys('Esc')} then ${keys('Tab')}`],
    ['Rename or delete in the explorer', `${keys('F2')}, ${keys('Delete')}`],
    ['File or tab actions menu', `${keys('Shift', 'F10')} or right-click`],
    ['Move the focused tab', `${keys('Shift', '←')}, ${keys('Shift', '→')}`]
  ];

  add('playground', 'Playground', 'Playground', 'Write Ouroboros code and run it in your browser.', [
    section('pg-try', 'Try Ouroboros',
      '<div class="pg-app" id="pg-app"><p class="pg-checking">Loading the Playground…</p></div>'),
    section('pg-workspace', 'Files and imports',
      '<p>The Playground keeps a workspace of <code>.ouro</code> program files, <code>.nod</code> node libraries and <code>.var</code> custom variable types, saved in this browser so they are still there after a reload. The <strong>Explorer</strong> on the left lists them in folders: use its <strong>.ouro</strong>, <strong>.nod</strong> and <strong>.var</strong> buttons to add a file, and right-click a file or folder (or use its <strong>…</strong> button) to add a file inside it, rename it, delete it or choose which file runs. A name can include folders, such as <code>lib/shapes.nod</code>. <code>Import "lib/shapes.nod"</code> or <code>Import "lib/types.var"</code> finds a file relative to the folder of the file that imports it, and <code>../</code> climbs to the parent folder.</p>'
      + '<p>Each open file has a tab; drag a tab to move it. A dot on a tab marks changes made since you last saved that file with <kbd>Ctrl</kbd>+<kbd>S</kbd> or ran the program; the workspace itself is kept as you type, so closing a tab or the page loses nothing, and <strong>Revert unsaved changes</strong> goes back to the saved text. When the workspace has more than one <code>.ouro</code> file, choose the one that runs in the <strong>Entry</strong> list next to <strong>Run</strong>. Loading an example replaces the workspace with the example\'s files, and <strong>Reset</strong> brings back the default program.</p>'
      + '<p>The panel under the editor has three views. <strong>Problems</strong> lists the diagnostics of the last run by file, with their counts; select one, or press <kbd>F8</kbd>, to open its file at the reported line, which is also underlined in the editor. <strong>Output</strong> shows what the program prints while it runs, and <strong>Terminal</strong> keeps a transcript of your recent runs with the compiler\'s messages. Drag the borders between the explorer, the editor and the panel to resize them, and use the button at the right of the toolbar to let the Playground fill the window. On a phone, the menu button opens the explorer, and the arrow at the right of the panel tabs folds the panel away.</p>'),
    section('pg-keys', 'Keyboard shortcuts',
      `<div class="table-wrap"><table><thead><tr><th>Action</th><th>Keys</th></tr></thead><tbody>${shortcuts.map(([action, combo]) => `<tr><td>${action}</td><td>${combo}</td></tr>`).join('')}</tbody></table></div><p>On a Mac, use <kbd>Cmd</kbd> where the table says <kbd>Ctrl</kbd>. The editor also closes brackets and quotes as you type them, indents the line after a <code>node</code> header, and lines up <code>end</code> with its <code>node</code>.</p>`),
    section('pg-limits', 'What runs here',
      '<p>Your program runs in a background worker, so the page stays responsive while it runs. There is no time limit, no output limit and no source size limit: a program runs until it finishes or you press <strong>Stop</strong>, and its output appears while it runs. Very large output is shown from its end, with a link to download all of it.</p>'
      + '<p>Two limits come from the browser rather than the Playground. Memory is whatever the browser gives the page; a program that needs more stops with an out-of-memory notice. The browser\'s call stack is small: recursion about 1,800 node calls deep, or source nested about 600 levels deep, stops with <code>CH3002</code> (out of stack space) instead of crashing. Prefer loops such as <code>~[ n &gt; 0 ]~&gt;</code> or <code>0..n ~&gt;</code> for long repetitions.</p>'),
    section('pg-systems', 'Where it runs',
      '<p>The Playground runs in any current browser, on a computer, a phone or a tablet. Your program compiles and runs inside the page; nothing is installed. New to Ouroboros? Start with <a href="#quickstart">Your first program</a>.</p>')
  ], {nav: 'Run Ouroboros code', wide: true, onRender: mount});
})();
