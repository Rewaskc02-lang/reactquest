import { drills } from './challenges.js';
import { makeQuiz, questions, shuffle } from './course.js';
import { SHORT_BREAK_SECONDS } from './study-clock.js';

const storageKey = 'react-quest-v1';
const initial = { xp: 0, days: [], correct: 0, answered: 0, missed: [], cleared: [], exams: 0, drafts: {}, mock: null, lastMock: null, review: {}, practice: null };
const reviewIntervals = [1, 3, 7, 14, 30];

export function readProgress(storage) {
  try {
    const saved = JSON.parse((storage ?? globalThis.window?.localStorage)?.getItem(storageKey) ?? 'null');
    const progress = { ...initial, ...saved };
    if (!saved?.review) {
      progress.review = Object.fromEntries(progress.missed.map(id => [id, { wins: 0, due: 0 }]));
    }
    return progress;
  } catch {
    return initial;
  }
}

export function saveProgress(progress) {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch { /* Play continues in memory. */ }
}

function dayKey(day) {
  return [day.getFullYear(), day.getMonth() + 1, day.getDate()].join('-');
}

export function streak(days) {
  const day = new Date();
  if (!days.includes(dayKey(day))) day.setDate(day.getDate() - 1);
  let count = 0;
  while (days.includes(dayKey(day))) {
    count += 1;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

export function award(progress, xp, now = new Date()) {
  const today = dayKey(now);
  return { ...progress, xp: progress.xp + xp, days: [...new Set([...progress.days, today])] };
}

export function recordAnswer(progress, question, answer, now = new Date()) {
  const correct = question.answer === answer;
  const missed = new Set(progress.missed);
  if (correct) missed.delete(question.id);
  else missed.add(question.id);
  const previous = progress.review[question.id];
  const advance = !previous?.wins || previous.due <= now.getTime();
  const nextWins = advance ? (previous?.wins || 0) + 1 : previous.wins;
  const wins = correct ? nextWins : 0;
  const due = new Date(now);
  due.setHours(0, 0, 0, 0);
  due.setDate(due.getDate() + reviewIntervals[Math.min(Math.max(0, wins - 1), reviewIntervals.length - 1)]);
  return {
    ...award(progress, correct ? 10 : 0, now),
    answered: progress.answered + 1,
    correct: progress.correct + Number(correct),
    missed: [...missed],
    review: {
      ...progress.review,
      [question.id]: { wins, due: correct && !advance ? previous.due : due.getTime() },
    },
  };
}

export function dueQuestions(progress, now = Date.now()) {
  return questions.filter(q => progress.review[q.id]?.due <= now)
    .sort((a, b) => progress.review[a.id].due - progress.review[b.id].due);
}

export function createRun(topic, progress = initial) {
  const due = topic === 'daily' ? dueQuestions(progress) : [];
  const items = topic === 'daily'
    ? [...due, ...shuffle(questions.filter(q => !progress.review[q.id])), ...shuffle(questions.filter(q => progress.review[q.id] && !due.includes(q)))].slice(0, 5)
    : makeQuiz(topic, progress.missed);
  return { items: items.map(q => ({ ...q, choices: shuffle(q.choices) })), answers: [], index: 0, topic };
}

export function createMock() {
  const js = shuffle(drills.filter(drill => drill.kind === 'JS'))[0];
  const jsx = shuffle(drills.filter(drill => drill.kind === 'JSX'))[0];
  return { round: 'quiz', quiz: createRun(), drills: [js.id, jsx.id], work: {} };
}

export function startQuestionBreak(run, now = Date.now()) {
  if (run.breakUntil || run.answers[run.index] == null || run.index >= run.items.length - 1) return run;
  return { ...run, breakUntil: now + SHORT_BREAK_SECONDS * 1000 };
}

export function resumeAfterQuestionBreak(run) {
  if (!run.breakUntil) return run;
  return { ...run, breakUntil: null, index: run.index + 1 };
}

export function replayMock(previous) {
  return { round: 'quiz', quiz: { ...previous.quiz, answers: [], index: 0, breakUntil: null }, drills: previous.drills, work: {} };
}
