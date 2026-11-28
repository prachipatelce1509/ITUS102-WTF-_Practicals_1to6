# Practical 6 – WanderGo Asynchronous Travel Portal

**Aim:** Demonstrate timers, callbacks, Fetch API, JSON, Local Storage and Session Storage.

## Files
- `index.html` – responsive travel portal.
- `style.css` – responsive layout.
- `script.js` – timers, callback, Fetch API and browser storage.
- `packages.json` – local JSON data source.

## Run (important)
Do **not** open the HTML file directly with `file://`, because browsers commonly block Fetch API requests to local files. Open this folder in VS Code and use the **Live Server** extension, or run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Implemented
- `setTimeout()` and `setInterval()` for promotional messages.
- Callback function for delayed refresh.
- `fetch()` reads `packages.json`, checks response status and catches errors.
- JSON package data is rendered dynamically using DOM methods.
- Local Storage remembers the selected destination across reloads.
- Session Storage tracks visits within the current tab session.

## Viva / analysis answers
1. **Synchronous vs asynchronous:** Synchronous statements run one after another and a long operation can block later work. Asynchronous operations allow the browser to continue responding while waiting for a timer, network response or other task.
2. **Callbacks, Fetch and AJAX:** A callback is a function passed to run after another task. Fetch is a modern Promise-based API for HTTP requests. AJAX is the general technique of exchanging data with a server without a full page reload (historically often using XMLHttpRequest). These techniques allow partial page updates and smoother interaction.
3. **Local vs Session Storage:** Local Storage remains after the browser is closed until cleared. Session Storage is scoped to a tab and is cleared when that tab's session ends. Use Local Storage for persistent preferences and Session Storage for temporary session information.
4. **Network failure:** Show a loading state, catch network/HTTP/JSON errors, display a clear message, preserve the rest of the page, and provide a retry option. Do not leave the user with a blank page.
