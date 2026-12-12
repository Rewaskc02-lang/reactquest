import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Coffee } from 'lucide-react';
import { advanceStudyClock, LONG_BREAK_SECONDS, readStudyClock, saveStudyClock, SHORT_BREAK_SECONDS, STUDY_HOUR } from './study-clock.js';

export function useStudyClock(active, paused) {
  const [elapsed, setElapsed] = useState(readStudyClockForTab);
  const clock = useRef(elapsed);
  const due = elapsed >= STUDY_HOUR;

  useEffect(() => {
    if (!active || paused || due) return undefined;
    if (clock.current >= STUDY_HOUR) {
      setElapsed(STUDY_HOUR);
      return undefined;
    }
    let started = document.hidden ? null : performance.now();

    function update() {
      if (started !== null) {
        const now = performance.now();
        clock.current = advanceStudyClock(clock.current, now - started);
        if (clock.current >= STUDY_HOUR) setElapsed(STUDY_HOUR);
        try { saveStudyClock(window.sessionStorage, clock.current); } catch { /* Storage can be disabled. */ }
      }
      started = document.hidden ? null : performance.now();
    }

    const interval = window.setInterval(update, 1000);
    document.addEventListener('visibilitychange', update);
    window.addEventListener('pagehide', update);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', update);
      window.removeEventListener('pagehide', update);
      if (started !== null) {
        clock.current = advanceStudyClock(clock.current, performance.now() - started);
        try { saveStudyClock(window.sessionStorage, clock.current); } catch { /* Storage can be disabled. */ }
      }
    };
  }, [active, paused, due]);

  function reset() {
    clock.current = 0;
    setElapsed(0);
    try { saveStudyClock(window.sessionStorage, 0); } catch { /* Storage can be disabled. */ }
  }

  return { due, reset };
}

function readStudyClockForTab() {
  try { return readStudyClock(window.sessionStorage); } catch { return 0; }
}

const copy = {
  question: { label: 'Between questions', title: 'Take a breather.', message: 'Look away from the screen for a moment. The next question will be here when you’re ready.', duration: SHORT_BREAK_SECONDS },
  hourly: { label: 'One hour of study', title: 'Time for a break.', message: 'Step away, stretch, and grab some water. I’ll keep your place while you take five.', duration: LONG_BREAK_SECONDS },
  manual: { label: 'Study paused', title: 'Take five.', message: 'Stretch or step away. We’ll pick up right where you left off.', duration: LONG_BREAK_SECONDS },
};

export function StudyBreak({ kind, deadline, completed, total, resume }) {
  const dialog = useRef(null);
  const { label, title, message, duration } = copy[kind];
  const [endsAt] = useState(() => deadline ?? Date.now() + duration * 1000);
  const [seconds, setSeconds] = useState(() => Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) window.clearInterval(interval);
    }, 250);
    return () => window.clearInterval(interval);
  }, [endsAt]);

  return <dialog ref={dialog} className="guide study-break" aria-labelledby="break-title"
    onCancel={event => { event.preventDefault(); resume(); }}>
    <div className="break-content">
      <div className="break-intro"><span className="instructor-portrait" aria-hidden="true" /><div>
        <span className="topic-label"><Coffee size={15} /> {label}</span>
        <h2 id="break-title">{title}</h2>
      </div></div>
      <p><strong>Vikas sir</strong> {message}</p>
      <div className="break-timer">
        <span role="timer" aria-label="Suggested break time remaining">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</span>
        <span role="status">{seconds ? 'Suggested break' : 'Ready when you are'}</span>
      </div>
      {kind === 'question' && <p className="break-progress">{completed} of {total} questions answered</p>}
      <button className="button primary" autoFocus onClick={resume}>{kind === 'question' ? 'Next question' : 'Resume study'} <ArrowRight size={16} /></button>
    </div>
  </dialog>;
}
