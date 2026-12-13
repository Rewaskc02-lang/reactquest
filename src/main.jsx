import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, Atom, BookOpen, ChartNoAxesColumnIncreasing, Check, ChevronRight, Code2, Coffee, ExternalLink, Gamepad2, Play, RotateCcw, Trophy, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { AvatarCameo, Home, Progress, rounds } from './Home';
import { Quiz, AnswerReview } from './Quiz';
import { Exercise } from './Lab';
import { drills } from './challenges';
import { project } from './project';
import { questions, topics } from './course';
import { award, createMock, createRun, readProgress, recordAnswer, replayMock, resumeAfterQuestionBreak, saveProgress, startQuestionBreak } from './progress';
import { StudyBreak, useStudyClock } from './StudyBreak';
import { playSound, silenceSounds } from './sounds';
import './style.css';

const syllabusUrl = 'https://groovy-harbor-371.notion.site/FrontEnd-Engineering-3acaad0730f180e0ba23df0565d9966c';
const initialPage = { id: 'home' };
const avatarTabs = ['home', 'study', 'progress'];

function Guide({ close, start }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return <dialog className="guide" ref={ref} onCancel={close} aria-labelledby="guide-title">
    <div className="guide-top"><span className="topic-label">Meet your guide</span><button className="icon-button" autoFocus aria-label="Close guide" onClick={close}><X size={21} /></button></div>
    <div className="guide-intro"><span className="instructor-portrait" aria-hidden="true" /><div><h2 id="guide-title">Hi, I’m Vikas!</h2><p>Pick a round to practice, or take them in exam order. Here’s how we’ll play.</p></div></div>
    <ol>{rounds.map(({ title, icon: Icon }, i) => <li key={title}><Icon size={20} /><div><strong>{title}</strong><p>{[
      'Answer 20 multiple-choice questions. Practice gives instant explanations. Take a short breather between questions.',
      'Write two short snippets in a mock. Run the checks or try your JSX in the preview.',
      'Extend a starter React app and verify each requirement in the live preview.',
    ][i]}</p></div></li>)}</ol>
    <p className="guide-break-note">I’ll remind you to take five after an hour on study screens.</p>
    <button className="button primary" onClick={() => { close(); start(); }}><Play size={16} fill="currentColor" /> Open mock exam</button>
  </dialog>;
}

function Study({ selected, practice, go, avatarTopic }) {
  const topic = topics.find(t => t.id === selected);
  return <section className="workspace landing-workspace">
    <span className="topic-label"><BookOpen size={15} /> Syllabus</span>
    <h1>{topic ? topic.title : 'Study guide'}</h1>
    <p>{topic ? topic.description : 'Open a topic for quick revision cards, focused practice, and Vikas sir’s lesson notes.'}</p>
    {topic ? <>
      <div className="inline-actions"><button className="button primary" onClick={() => practice(topic.id)}>Practice this topic <ArrowRight size={16} /></button><a className="button secondary" href={topic.url} target="_blank" rel="noreferrer">Class notes <ExternalLink size={15} /></a></div>
      <div className="review-list study-notes">{questions.filter(q => q.topic === topic.id).map(q => <details key={q.id}>
        <summary>{q.prompt}</summary><p><strong>{q.answer}</strong></p><p>{q.explanation}</p>
      </details>)}</div>
    </> : <div className="study-menu">{topics.map(t => <button className="list-button" onClick={() => go('study', t.id)} key={t.id}><span><strong>{t.title}</strong><small>{t.description}</small></span>{t.id === avatarTopic && <AvatarCameo />}<ChevronRight size={18} /></button>)}</div>}
  </section>;
}

function Results({ run, mock, work, progress, go, retry, replay }) {
  const correct = run.items.filter((q, i) => q.answer === run.answers[i]).length;
  return <section className="workspace landing-workspace results">
    <span className="topic-label"><Trophy size={16} /> {mock ? 'Exam debrief' : 'Sprint results'}</span>
    <h1>{mock ? 'Mock exam complete.' : run.topic === 'daily' ? 'Daily review complete.' : 'Sprint complete.'}</h1>
    <p>{correct} / {run.items.length} MCQs correct. {correct * 10} XP earned from your answers.</p>
    {mock && <div className="score-grid">
      <div><small>Round 01 · MCQ Sprint</small><strong>{correct} / {run.items.length}</strong></div>
      <div><small>Round 02 · Code Lab</small>{mock.drills.map(id => <p key={id}>{drills.find(d => d.id === id).title} · {work[id]?.passed || 0} / {work[id]?.total || 0} {drills.find(d => d.id === id).kind === 'JS' ? 'checks passed' : 'self-checked'}</p>)}</div>
      <div><small>Round 03 · Boss Build</small><strong>{work.hostel?.passed || 0} / {project.rubric.length}</strong><p>Items self-checked</p></div>
    </div>}
    <div className="inline-actions">
      <button className="button primary" onClick={retry}>{mock ? 'Start another mock' : run.topic === 'daily' ? 'Back to arcade' : 'Play another sprint'} <ArrowRight size={16} /></button>
      {!!progress.missed.length && <button className="button secondary" onClick={() => go('retry-missed')}>Retry missed questions</button>}
      {mock && !progress.mock && <button className="button secondary" onClick={replay}><RotateCcw size={16} /> Replay this exam</button>}
    </div>
    <h2>Review your answers</h2><AnswerReview run={run} />
    {mock && <><h2>Review your code</h2>{[...mock.drills.map(id => drills.find(d => d.id === id)), project].map(challenge => <div key={challenge.id}>
      {work[challenge.id]?.draft?.files && <details className="reference"><summary>{challenge.title} · Your submission</summary>{Object.entries(work[challenge.id].draft.files).map(([name, code]) => <section key={name}><h3>{name}</h3><pre>{code}</pre></section>)}</details>}
      <Exercise challenge={challenge} referenceOnly />
    </div>)}</>}
  </section>;
}

function App() {
  const [progress, setProgress] = useState(readProgress);
  const [page, setPage] = useState(initialPage);
  const [avatar] = useState(() => ({
    tab: avatarTabs[Math.floor(Math.random() * avatarTabs.length)],
    topic: topics[Math.floor(Math.random() * topics.length)].id,
  }));
  const [guide, setGuide] = useState(false);
  const [notice, setNotice] = useState('');
  const [manualBreak, setManualBreak] = useState(false);
  const main = useRef(null);
  const soundsOn = progress.soundEnabled !== false;
  const practiceRun = progress.practice;
  const quiz = page.id === 'mock' ? progress.mock?.quiz : practiceRun;
  const inQuiz = page.id === 'play' || (page.id === 'mock' && progress.mock?.round === 'quiz');
  const questionBreak = inQuiz && quiz?.breakUntil;
  const studying = ['play', 'mock', 'drill', 'project', 'results', 'mock-results'].includes(page.id) || (page.id === 'study' && Boolean(page.detail));
  const studyClock = useStudyClock(studying, Boolean(manualBreak || questionBreak || guide));
  const activeBreak = studying && studyClock.due && !guide ? 'hourly' : manualBreak ? 'manual' : questionBreak ? 'question' : null;

  useEffect(() => saveProgress(progress), [progress]);

  function playCue(cue) {
    if (soundsOn) playSound(cue);
  }

  function toggleSound() {
    if (soundsOn) silenceSounds();
    else playSound('sproing');
    setProgress(p => ({ ...p, soundEnabled: !soundsOn }));
  }

  function openGuide() {
    playCue('sproing');
    setGuide(true);
  }

  function go(id, detail) {
    setPage({ id, detail });
    setNotice('');
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }

  function startPractice(topic) {
    const run = createRun(topic, progress);
    if (run.items.length) playCue('click');
    if (run.items.length) setProgress(p => ({ ...p, practice: run }));
    go(run.items.length ? 'play' : 'quiz');
  }

  function startMock() {
    playCue('click');
    setProgress(p => ({ ...p, mock: p.mock || createMock() }));
    go('mock');
  }

  function startReplay() {
    playCue('click');
    setProgress(p => ({ ...p, mock: p.mock || replayMock(p.lastMock) }));
    go('mock');
  }

  function updateQuiz(update) {
    if (page.id === 'mock') {
      setProgress(p => ({ ...p, mock: { ...p.mock, quiz: update(p.mock.quiz) } }));
    } else {
      setProgress(p => ({ ...p, practice: update(p.practice) }));
    }
  }

  function answer(choice) {
    const { index, items, answers } = quiz;
    const mock = page.id === 'mock';
    if (quiz.breakUntil || (!mock && answers[index] !== undefined)) return;
    playCue(mock ? 'click' : choice === items[index].answer ? 'correct' : 'miss');
    updateQuiz(run => {
      const next = [...run.answers];
      next[index] = choice;
      return { ...run, answers: next };
    });
    if (!mock) setProgress(p => recordAnswer(p, items[index], choice));
  }

  function nextQuestion() {
    if (quiz.index + 1 < quiz.items.length) {
      const startedAt = Date.now();
      updateQuiz(run => startQuestionBreak(run, startedAt));
    } else if (page.id === 'mock') {
      setProgress(p => ({ ...p, mock: { ...p.mock, round: 'lab-0' } }));
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    } else {
      playCue('finish');
      updateQuiz(run => ({ ...run, complete: true }));
      go('results');
    }
  }

  function resumeStudy() {
    playCue('click');
    if (activeBreak === 'hourly') {
      studyClock.reset();
      return;
    }
    if (activeBreak === 'question') updateQuiz(resumeAfterQuestionBreak);
    else setManualBreak(false);
  }

  function saveDraft(id, draft, isMock) {
    setProgress(p => isMock ?
      { ...p, mock: { ...p.mock, work: { ...p.mock.work, [id]: { ...p.mock.work[id], draft } } } } :
      { ...p, drafts: { ...p.drafts, [id]: draft } });
  }

  function completePractice(challenge) {
    playCue('finish');
    const first = !progress.cleared.includes(challenge.id);
    const points = challenge.kind === 'PROJECT' ? 75 : 35;
    if (first) setProgress(p => ({ ...award(p, points), cleared: [...p.cleared, challenge.id] }));
    go(challenge.kind === 'PROJECT' ? 'home' : 'lab');
    setNotice(challenge.title + (first ? ' cleared. +' + points + ' XP!' : ' cleared again.'));
  }

  function completeMockStep(challenge, passed, total) {
    const mock = progress.mock;
    const work = {
      ...mock.work,
      [challenge.id]: {
        ...mock.work[challenge.id],
        draft: mock.work[challenge.id]?.draft || { files: challenge.files || { [challenge.kind === 'JS' ? challenge.id + '.js' : 'App.jsx']: challenge.starter }, checked: [] },
        passed, total,
      },
    };
    if (challenge.id !== project.id) {
      setProgress(p => ({ ...p, mock: { ...mock, work, round: mock.round === 'lab-0' ? 'lab-1' : 'project' } }));
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
      return;
    }
    setProgress(p => {
      const graded = mock.quiz.items.reduce((state, question, i) => recordAnswer(state, question, mock.quiz.answers[i]), p);
      return { ...graded, exams: p.exams + 1, mock: null, lastMock: { ...mock, work } };
    });
    playCue('finish');
    go('mock-results');
  }

  function renderExercise(challenge, mock, stepLabel, finishLabel) {
    return <Exercise key={(mock ? 'mock-' : '') + challenge.id} challenge={challenge} mock={mock} stepLabel={stepLabel} finishLabel={finishLabel}
      draft={mock ? progress.mock.work[challenge.id]?.draft : progress.drafts[challenge.id]}
      onDraft={draft => saveDraft(challenge.id, draft, mock)}
      onFinish={(passed, total) => mock ? completeMockStep(challenge, passed, total) : completePractice(challenge)} />;
  }

  let content;
  switch (page.id) {
    case 'home': content = <Home progress={progress} go={go} startMock={startMock} openGuide={openGuide} practice={startPractice} avatarTopic={avatar.tab === 'home' ? avatar.topic : undefined} playCue={playCue} soundsOn={soundsOn} />; break;
    case 'progress': content = <Progress progress={progress} go={go} practice={startPractice} showAvatar={avatar.tab === 'progress'} />; break;
    case 'study': content = <Study selected={page.detail} practice={startPractice} go={go} avatarTopic={avatar.tab === 'study' ? avatar.topic : undefined} />; break;
    case 'quiz': content = <section className="workspace landing-workspace">
      <span className="topic-label">Round 01</span><h1>MCQ Sprint</h1><p>Practice 20 questions from across the course. Get the explanation after each answer.</p>
      <div className="inline-actions"><button className="button primary" onClick={() => startPractice()}>Play 20 questions <ArrowRight size={16} /></button>
        <button className="button secondary" onClick={() => startPractice('missed')} disabled={!progress.missed.length}>Retry missed ({progress.missed.length})</button>
        {practiceRun && !practiceRun.complete && <button className="button secondary" onClick={() => go('play')}>Resume practice <ArrowRight size={16} /></button>}</div>
      <div className="study-menu">{topics.map(t => <button className="list-button" onClick={() => startPractice(t.id)} key={t.id}><span><strong>{t.title}</strong><small>{t.description}</small></span><ChevronRight size={18} /></button>)}</div>
    </section>; break;
    case 'play': content = <Quiz run={quiz} onAnswer={answer} onNext={nextQuestion} />; break;
    case 'results': content = <Results run={practiceRun} progress={progress} retry={() => practiceRun.topic === 'daily' ? go('home') : startPractice(practiceRun.topic)} go={() => startPractice('missed')} />; break;
    case 'lab': content = <section className="workspace landing-workspace">
      <span className="topic-label">Round 02</span><h1>Code Lab</h1><p>Choose a snippet, write your solution, and see what happens when it runs.</p>
      <div className="study-menu">{drills.map(drill => <button className="list-button" onClick={() => go('drill', drill.id)} key={drill.id}>
        {progress.cleared.includes(drill.id) ? <Check size={19} /> : <Code2 size={19} />}<span><strong>{drill.title}</strong><small>{topics.find(t => t.id === drill.topic).title} · {drill.kind}</small></span><ChevronRight size={18} />
      </button>)}</div>
    </section>; break;
    case 'drill': content = renderExercise(drills.find(d => d.id === page.detail)); break;
    case 'project': content = renderExercise(project); break;
    case 'mock': {
      const round = progress.mock.round;
      const step = round === 'quiz' ? 0 : round === 'project' ? 2 : 1;
      const labIndex = round === 'lab-1' ? 1 : 0;
      content = <><ol className="mock-steps" aria-label="Mock exam progress">{rounds.map(({ title }, i) => <li key={title} aria-current={i === step ? 'step' : undefined} className={i <= step ? 'reached' : ''}><span>{i < step ? <Check size={14} /> : i + 1}</span>{title}</li>)}</ol>
        {round === 'quiz' ? <Quiz run={quiz} mock onAnswer={answer} onNext={nextQuestion} /> : round === 'project' ? renderExercise(project, true, 'Final round', 'Submit mock exam') :
          renderExercise(drills.find(d => d.id === progress.mock.drills[labIndex]), true, 'Snippet ' + (labIndex + 1) + ' / 2', labIndex === 0 ? 'Submit and continue' : 'Continue to Boss Build')}</>;
      break;
    }
    case 'mock-results': content = <Results run={progress.lastMock.quiz} mock={progress.lastMock} work={progress.lastMock.work} progress={progress} retry={startMock} replay={startReplay} go={() => startPractice('missed')} />; break;
    default: break;
  }

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="masthead"><div className="shell header-inner">
      <button className="brand" onClick={() => go('home')}><span><Atom size={23} strokeWidth={2.2} /></span> React<span className="brand-quest">Quest</span></button>
      <nav aria-label="Main navigation">
        <button className={page.id === 'home' ? 'nav-active' : ''} aria-current={page.id === 'home' ? 'page' : undefined} onClick={() => go('home')}><Gamepad2 size={17} /> Arcade</button>
        <button className={page.id === 'study' ? 'nav-active' : ''} aria-current={page.id === 'study' ? 'page' : undefined} onClick={() => go('study')}><BookOpen size={17} /> Syllabus</button>
        <button className={page.id === 'progress' ? 'nav-active' : ''} aria-current={page.id === 'progress' ? 'page' : undefined} onClick={() => go('progress')}><ChartNoAxesColumnIncreasing size={17} /> Progress</button>
      </nav>
      <div className="header-player">
        <div className="xp"><Zap size={15} fill="currentColor" /> {progress.xp} XP</div>
        <button className="icon-button sound-toggle" aria-label="Sound effects" aria-pressed={soundsOn} title={soundsOn ? 'Mute sound effects' : 'Enable sound effects'} onClick={toggleSound}>
          {soundsOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
        </button>
      </div>
    </div></header>
    <main tabIndex={-1} id="main" className={'shell ' + (page.id === 'home' ? 'main-home' : 'subpage')} ref={main}>
      {page.id !== 'home' && <div className="study-toolbar">
        <button className="text-button back" onClick={() => page.id === 'drill' ? go('lab') : page.id === 'play' ? go('quiz') : go('home')}><ArrowLeft size={17} /> {page.id === 'drill' ? 'Code Lab' : page.id === 'play' ? 'MCQ Sprint' : 'Back to arcade'}</button>
        {studying && <div className="study-tools">
          <button className="text-button break-button" onClick={() => setManualBreak(true)}><Coffee size={17} /> Take a break</button>
          <button className="text-button study-guide-button" onClick={openGuide} aria-label="Open Vikas sir’s guide">
            <span className="instructor-portrait" aria-hidden="true" /> Vikas sir
          </button>
        </div>}
      </div>}
      {notice && <p className="notice" role="status"><Check size={17} /> {notice}</p>}
      {content}
    </main>
    <footer className="shell footer"><span><Atom size={17} /> ReactQuest · WEB 301</span><a href={syllabusUrl} target="_blank" rel="noreferrer">Vikas sir’s class notes <ExternalLink size={14} /></a></footer>
    {guide && <Guide close={() => setGuide(false)} start={startMock} />}
    {activeBreak && <StudyBreak key={activeBreak} kind={activeBreak} deadline={activeBreak === 'question' ? questionBreak : undefined} completed={quiz?.index + 1} total={quiz?.items.length} resume={resumeStudy} />}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
