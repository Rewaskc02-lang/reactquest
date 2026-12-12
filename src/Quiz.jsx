import React, { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { topics } from './course';

export function Quiz({ run, mock, onAnswer, onNext }) {
  const question = run.items[run.index];
  const answer = run.answers[run.index];
  const topic = topics.find(t => t.id === question.topic);
  const answered = answer !== undefined;
  const heading = useRef(null);

  useEffect(() => heading.current?.focus({ preventScroll: true }), [question.id]);

  function handleKey(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    const index = '1234'.indexOf(event.key);
    if (event.key.length === 1 && index >= 0 && (mock || !answered)) {
      event.preventDefault();
      onAnswer(question.choices[index]);
    }
    if (event.key === 'Enter' && event.target === heading.current && answered) {
      event.preventDefault();
      onNext();
    }
  }

  return <section className="workspace quiz-workspace" aria-labelledby="question" onKeyDown={handleKey}>
    <div className="workspace-meta"><span>{mock ? 'Mock exam · Round 01' : run.topic === 'daily' ? 'Practice · Daily review' : 'Practice · MCQ Sprint'}</span><span>{run.index + 1} / {run.items.length}</span></div>
    <progress value={run.index + Number(answered)} max={run.items.length} aria-label="Question progress" />
    <div className="quiz-body">
      <span className="topic-label">{topic.title}</span>
      <h1 id="question" ref={heading} tabIndex={-1}>{question.prompt}</h1>
      <div className="choices">
        {question.choices.map((choice, i) => {
          const selected = answer === choice;
          const correct = choice === question.answer;
          const tone = answered && !mock ? correct ? 'correct' : selected ? 'incorrect' : '' : selected ? 'selected' : '';
          return <button key={choice} className={'choice ' + tone} aria-pressed={selected} aria-keyshortcuts={String(i + 1)} onClick={() => onAnswer(choice)} disabled={answered && !mock}>
            <span className="choice-letter" aria-hidden="true">{i + 1}</span><span>{choice}</span>
            {answered && !mock && correct && <Check aria-label="Correct answer" size={18} />}
            {answered && !mock && !correct && selected && <X aria-label="Incorrect answer" size={18} />}
          </button>;
        })}
      </div>
      {answered && !mock && <div className={'feedback ' + (answer === question.answer ? 'good' : 'warn')} role="status">
        <strong>{answer === question.answer ? 'Correct! +10 XP' : 'A good one to revisit.'}</strong><p>{question.explanation}</p>
      </div>}
      <div className="workspace-actions"><span className="quiz-shortcuts">Keys <kbd>1</kbd>–<kbd>4</kbd> choose an answer</span><button className="button primary" disabled={!answered} onClick={onNext}>
        {run.index < run.items.length - 1 ? 'Next question' : mock ? 'Continue to Code Lab' : 'See results'} <ArrowRight size={17} />
      </button></div>
    </div>
  </section>;
}

export function AnswerReview({ run, onlyMissed = false }) {
  return <div className="review-list">
    {run.items.map((q, i) => ({ q, answer: run.answers[i] })).filter(({ q, answer }) => !onlyMissed || answer !== q.answer).map(({ q, answer }) => (
      <details key={q.id}>
        <summary><span className={'review-mark ' + (answer === q.answer ? 'right' : '')}>{answer === q.answer ? <Check size={16} /> : <X size={16} />}</span>{q.prompt}</summary>
        <p><strong>Your answer</strong> {answer || 'Unanswered'}</p><p><strong>Correct answer</strong> {q.answer}</p><p>{q.explanation}</p>
      </details>
    ))}
  </div>;
}
