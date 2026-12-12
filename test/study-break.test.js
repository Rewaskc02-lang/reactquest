import assert from 'node:assert/strict';
import test from 'node:test';
import { advanceStudyClock, readStudyClock, saveStudyClock, STUDY_HOUR } from '../src/study-clock.js';
import { createMock, createRun, replayMock, resumeAfterQuestionBreak, startQuestionBreak } from '../src/progress.js';

test('study clock counts active intervals, caps at one hour, and can reset', () => {
  const data = new Map();
  const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
  assert.equal(readStudyClock(storage), 0);
  const partial = advanceStudyClock(0, 45 * 60 * 1000);
  saveStudyClock(storage, partial);
  assert.equal(readStudyClock(storage), partial);
  assert.equal(advanceStudyClock(partial, 0), partial);
  assert.equal(advanceStudyClock(partial, 16 * 60 * 1000), STUDY_HOUR);
  saveStudyClock(storage, 0);
  assert.equal(readStudyClock(storage), 0);
});

test('replaying an exam preserves question and choice order but starts with no answers or code', () => {
  const original = createMock();
  original.quiz.index = 19;
  original.quiz.answers.push('prior answer');
  original.round = 'project';
  original.work.hostel = { passed: 1 };
  const replay = replayMock(original);
  assert.deepEqual(replay.quiz.items, original.quiz.items);
  assert.deepEqual(replay.drills, original.drills);
  assert.equal(replay.quiz.index, 0);
  assert.deepEqual(replay.quiz.answers, []);
  assert.equal(replay.round, 'quiz');
  assert.deepEqual(replay.work, {});
  assert.deepEqual(original.quiz.answers, ['prior answer']);
});

test('a pending breather survives saving and resumes exactly one question ahead', () => {
  const run = createRun();
  assert.equal(startQuestionBreak(run, 1000), run);
  const answered = { ...run, answers: [run.items[0].answer] };
  const paused = startQuestionBreak(answered, 1000);
  assert.equal(paused.index, 0);
  assert.equal(paused.breakUntil, 16000);
  assert.equal(startQuestionBreak(paused, 2000), paused);
  const resumed = resumeAfterQuestionBreak(JSON.parse(JSON.stringify(paused)));
  assert.deepEqual(resumed.answers, answered.answers);
  assert.equal(resumed.index, 1);
  assert.equal(resumeAfterQuestionBreak(resumed), resumed);
});
