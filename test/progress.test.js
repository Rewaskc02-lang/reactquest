import assert from 'node:assert/strict';
import test from 'node:test';
import { questions, topics } from '../src/course.js';
import { createMock, createRun, dueQuestions, readProgress, recordAnswer } from '../src/progress.js';

const question = questions[0];
const date = day => new Date(2026, 11, day, 12);
const midnight = day => new Date(2026, 11, day).getTime();

test('mock has twenty unique questions covering every syllabus topic', () => {
  const mock = createMock();
  assert.equal(mock.quiz.items.length, 20);
  assert.equal(new Set(mock.quiz.items.map(item => item.id)).size, 20);
  assert.equal(new Set(mock.quiz.items.map(item => item.topic)).size, topics.length);
  assert.equal(mock.drills.length, 2);
});

test('a due success advances review without rewarding immediate repetition with a longer interval', () => {
  const first = recordAnswer(readProgress(), question, question.answer, date(12));
  assert.deepEqual(first.review[question.id], { wins: 1, due: midnight(13) });
  const repeat = recordAnswer(first, question, question.answer, date(12));
  assert.deepEqual(repeat.review[question.id], first.review[question.id]);
  assert.deepEqual(dueQuestions(repeat, date(13).getTime()).map(item => item.id), [question.id]);
  const next = recordAnswer(repeat, question, question.answer, date(13));
  assert.deepEqual(next.review[question.id], { wins: 2, due: midnight(16) });
});

test('missed questions return to the next day and are prioritized in the daily deck once due', () => {
  const started = recordAnswer(readProgress(), question, question.answer, date(12));
  const missed = recordAnswer(started, question, 'incorrect', date(13));
  assert.deepEqual(missed.review[question.id], { wins: 0, due: midnight(14) });
  assert.deepEqual(missed.missed, [question.id]);
  const due = { ...missed, review: { [question.id]: { wins: 0, due: 0 } } };
  const daily = createRun('daily', due);
  assert.equal(daily.items.length, 5);
  assert.equal(daily.items[0].id, question.id);
  assert.equal(new Set(daily.items.map(item => item.id)).size, 5);
  assert.equal(createRun('missed', missed).items[0].id, question.id);
});

test('legacy progress keeps XP and puts missed items in the review queue', () => {
  const legacy = readProgress({ getItem: () => JSON.stringify({ xp: 120, missed: [question.id] }) });
  assert.equal(legacy.xp, 120);
  assert.deepEqual(legacy.review[question.id], { wins: 0, due: 0 });
  assert.equal(createRun('daily', legacy).items[0].id, question.id);
});
