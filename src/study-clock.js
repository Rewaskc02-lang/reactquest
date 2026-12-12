export const STUDY_HOUR = 60 * 60 * 1000;
export const SHORT_BREAK_SECONDS = 15;
export const LONG_BREAK_SECONDS = 5 * 60;

export function advanceStudyClock(elapsed, interval) {
  return Math.min(STUDY_HOUR, elapsed + Math.max(0, interval));
}

export function readStudyClock(storage) {
  try {
    const value = Number(storage.getItem('reactquest-study-clock'));
    return Number.isFinite(value) ? advanceStudyClock(0, value) : 0;
  } catch {
    return 0;
  }
}

export function saveStudyClock(storage, elapsed) {
  try { storage.setItem('reactquest-study-clock', String(elapsed)); } catch { /* Timer stays in memory. */ }
}
