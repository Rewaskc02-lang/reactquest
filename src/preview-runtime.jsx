import React from 'react';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';
import * as Router from 'react-router';

const packages = { react: React, 'react-router': Router, 'react-router-dom': Router, 'react-dom': ReactDOM, 'react-dom/client': ReactDOMClient };
const root = document.getElementById('app');

function report(message) {
  root.textContent = message;
}

function renderPreview(files) {
  const cache = Object.create(null);

  function load(name) {
    if (Object.hasOwn(packages, name)) return packages[name];
    const file = name.replace(/^\.\//, '');
    if (!Object.hasOwn(files, file)) throw Error('Module unavailable: ' + name);
    if (cache[file]) return cache[file].exports;
    const module = { exports: {} };
    cache[file] = module;
    new Function('require', 'module', 'exports', 'React', files[file])(load, module, module.exports, React);
    return module.exports;
  }

  window.addEventListener('error', event => report(event.message));
  window.addEventListener('unhandledrejection', event => report(String(event.reason)));
  const App = load('App.jsx').default;
  if (!App) throw Error('App.jsx needs a default export.');
  ReactDOMClient.createRoot(root, { onUncaughtError: error => report(error.message) }).render(React.createElement(App));
}

function runChecks(data) {
  const workerSource = `
    self.onmessage = ({data}) => {
      try {
        const load = new Function(data.code + '\\n;return typeof ' + data.entry + ' === "function" ? ' + data.entry + ' : null;');
        const fn = load();
        if (!fn) throw Error("Define " + data.entry + " as a function.");
        const results = data.checks.map(([label, call, expected]) => {
          try {
            const actual = new Function("f", "return (" + call + ");")(fn);
            const passed = JSON.stringify(actual) === JSON.stringify(expected);
            return { label, passed, detail: passed ? "" : "Expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual) };
          } catch (error) {
            return { label, passed: false, detail: error.message };
          }
        });
        self.postMessage({results});
      } catch (error) {
        self.postMessage({error: error.message});
      }
    };
  `;
  const url = URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
  const worker = new Worker(url);
  const timer = setTimeout(() => complete({ error: 'The checks timed out. Look for a loop that never ends.' }), 1800);
  function complete(result) {
    clearTimeout(timer);
    worker.terminate();
    URL.revokeObjectURL(url);
    parent.postMessage({ ...result, run: data.run }, '*');
  }
  worker.onmessage = event => complete(event.data);
  worker.onerror = event => complete({ error: event.message || 'The checker could not start.' });
  worker.postMessage(data);
}

try {
  const data = JSON.parse(document.getElementById('input').textContent);
  if (data.files) renderPreview(data.files);
  else runChecks(data);
} catch (error) {
  const data = JSON.parse(document.getElementById('input').textContent);
  if (data.files) report(error.message);
  else parent.postMessage({ run: data.run, error: error.message }, '*');
}
