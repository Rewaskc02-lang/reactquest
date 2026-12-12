import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Code2, Lightbulb, Play, RotateCcw, X } from 'lucide-react';
import { compileFiles, sandboxDocument } from './sandbox';

export function Exercise({ challenge, draft, onDraft, onFinish, mock, stepLabel, finishLabel, referenceOnly = false }) {
  const { id, kind, title, prompt, hint, rubric, checks, entry } = challenge;
  const initial = challenge.files || { [kind === 'JS' ? id + '.js' : 'App.jsx']: challenge.starter };
  const reference = challenge.reference || { [Object.keys(initial)[0]]: challenge.solution };
  const files = draft?.files || initial;
  const checked = draft?.checked || [];
  const [file, setFile] = useState(Object.keys(initial)[0]);
  const [result, setResult] = useState(null);
  const [frame, setFrame] = useState(null);
  const [running, setRunning] = useState(false);
  const [edited, setEdited] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const runId = useRef(0);
  const checkFrame = useRef(null);
  const submitAfterCheck = useRef(false);

  useEffect(() => {
    if (!frame || !checks || !running) return undefined;
    function receive(event) {
      if (event.source !== checkFrame.current?.contentWindow || event.data?.run !== frame.run) return;
      setResult(event.data);
      setRunning(false);
    }
    window.addEventListener('message', receive);
    const timeout = setTimeout(() => {
      setResult({ error: 'No response from the checker. Try running the checks again.' });
      setRunning(false);
    }, 4500);
    return () => {
      window.removeEventListener('message', receive);
      clearTimeout(timeout);
    };
  }, [frame, checks, running]);

  useEffect(() => {
    if (!result || !submitAfterCheck.current) return;
    submitAfterCheck.current = false;
    onFinish(result.results?.filter(check => check.passed).length || 0, checks.length);
  }, [result, checks, onFinish]);

  function update(nextFiles, nextChecked) {
    onDraft({ files: nextFiles, checked: nextChecked });
  }

  function edit(value) {
    runId.current += 1;
    submitAfterCheck.current = false;
    setRunning(false);
    setResult(null);
    setEdited(true);
    update({ ...files, [file]: value }, []);
  }

  async function run() {
    const current = ++runId.current;
    setRunning(true);
    setResult(null);
    setEdited(false);
    try {
      const data = checks ? { code: files[Object.keys(files)[0]], checks, entry } : { files: await compileFiles(files) };
      const doc = await sandboxDocument({ ...data, run: current });
      if (runId.current !== current) return;
      setFrame({ run: current, doc });
      if (!checks) setRunning(false);
    } catch (error) {
      if (runId.current !== current) return;
      setFrame(null);
      setResult({ error: error.message });
      setRunning(false);
    }
  }

  function reset() {
    runId.current += 1;
    submitAfterCheck.current = false;
    update(initial, []);
    setConfirmReset(false);
    setFrame(null);
    setResult(null);
    setRunning(false);
    setEdited(false);
  }

  const passed = checks ? result?.results?.filter(r => r.passed).length || 0 : checked.length;
  const total = (checks || rubric).length;
  const canFinish = mock || (passed === total && Boolean(frame));
  const testLabel = checks ? 'Run checks' : 'Run preview';

  function handleEditorKey(event) {
    if (!running && (event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      run();
    }
  }

  function finish() {
    if (mock && checks && !result) {
      submitAfterCheck.current = true;
      run();
      return;
    }
    onFinish(passed, total);
  }

  if (referenceOnly) {
    return <details className="reference">
      <summary>{title} · Reference solution</summary>
      {Object.entries(reference).map(([name, code]) => <section key={name}><h3>{name}</h3><pre>{code}</pre></section>)}
    </details>;
  }

  return <section className="workspace exercise">
    <div className="workspace-meta"><span>{mock ? 'Mock exam' : 'Practice'} · {kind === 'PROJECT' ? 'Round 03' : 'Round 02'}</span><span>{stepLabel || kind}</span></div>
    <div className="exercise-intro">
      <span className="topic-label">{kind === 'PROJECT' ? 'Boss Build' : 'Code Lab'}</span>
      <h1>{title}</h1><p>{prompt}</p>
      {kind === 'PROJECT' && <p className="mono route-list">/ · /rooms · /rooms/:id · /my-booking</p>}
      {!mock && <details className="hint"><summary><Lightbulb size={16} /> Ask Vikas for a hint</summary><p>{hint}</p></details>}
    </div>
    <div className="editor-grid">
      <div className="editor">
        <div className="editor-tabs" aria-label="Starter files">{Object.keys(files).map(name => <button className={name === file ? 'active' : ''} aria-pressed={name === file} key={name} onClick={() => setFile(name)}>{name}</button>)}</div>
        <textarea aria-label={'Edit ' + file} value={files[file]} onChange={e => edit(e.target.value)} onKeyDown={handleEditorKey} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
        <div className="editor-actions">
          <button className="button primary" disabled={running} onClick={() => run()}><Play size={15} fill="currentColor" />{running ? 'Running…' : testLabel}</button>
          {confirmReset ? <><button className="text-button" onClick={reset}>Discard draft</button><button className="text-button" onClick={() => setConfirmReset(false)}>Keep it</button></> :
            <button className="text-button" onClick={() => setConfirmReset(true)}><RotateCcw size={15} /> Reset</button>}
          <span className="editor-shortcut"><kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Enter</kbd></span>
        </div>
      </div>
      <div className="output">
        <div className="output-label"><Code2 size={17} />{checks ? 'Check results' : 'Live preview'}{edited && frame && <small>Needs rerun</small>}</div>
        {checks && frame && <iframe hidden key={frame.run} ref={checkFrame} title="Isolated check runner" sandbox="allow-scripts" srcDoc={frame.doc} />}
        {!checks && frame && <iframe key={frame.run} title={title + ' live preview'} sandbox="allow-scripts" srcDoc={frame.doc} />}
        {result?.error && <p className="output-error" role="alert">{result.error}</p>}
        {result?.results && <ul className="check-results" aria-live="polite">{result.results.map(check => <li className={check.passed ? 'passed' : 'failed'} key={check.label}>
          {check.passed ? <Check aria-label="Passed" size={18} /> : <X aria-label="Failed" size={18} />}<div><strong>{check.label}</strong>{check.detail && <small>{check.detail}</small>}</div>
        </li>)}</ul>}
        {(!frame || (checks && !result)) && !result?.error && <p className="output-empty">{running ? 'Running your code…' : checks ? 'Run your code to check it against the examples.' : 'Run your code to try it here.'}</p>}
      </div>
    </div>
    {rubric && <fieldset className="rubric"><legend>Acceptance checklist</legend>
      <p>Check each item after verifying it in your preview and code.</p>
      {rubric.map((item, i) => <label key={item}><input type="checkbox" checked={checked.includes(i)} disabled={!frame || edited} onChange={e => update(files, e.target.checked ? [...checked, i] : checked.filter(index => index !== i))} /><span>{item}</span></label>)}
    </fieldset>}
    {!mock && <details className="reference">
      <summary>Compare with a reference solution</summary>
      {Object.entries(reference).map(([name, code]) => <section key={name}><h3>{name}</h3><pre>{code}</pre></section>)}
    </details>}
    <div className="workspace-actions">
      <span>{passed} / {total} {checks ? 'checks passed' : 'items self-checked'}</span>
      <button className="button primary" disabled={!canFinish || running} onClick={finish}>{finishLabel || 'Finish practice'} <ArrowRight size={17} /></button>
    </div>
  </section>;
}
