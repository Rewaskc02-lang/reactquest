import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, BookOpen, Braces, CalendarDays, ChartNoAxesColumnIncreasing, CircleHelp, ClipboardList, Code2, Crosshair, Flame, FlaskConical, Play, Sparkles, Trophy, Zap } from 'lucide-react';
import { questions, topics } from './course';
import { dueQuestions, streak } from './progress';

export const rounds = [
  { id: 'quiz', title: 'MCQ Sprint', text: 'Recall core concepts and catch the tricky bits.', icon: ClipboardList, detail: '20 questions', label: 'Play sprint' },
  { id: 'lab', title: 'Code Lab', text: 'Write short snippets, run them, and debug your answers.', icon: Code2, detail: '6 drills', label: 'Enter lab' },
  { id: 'project', title: 'Boss Build', text: 'Finish a hostel booking app from starter code.', icon: Crosshair, detail: '1 project', label: 'Face the boss' },
];

const topicIcons = [Atom, Braces, Zap, Crosshair, FlaskConical, Sparkles, BookOpen];

export function AvatarCameo() {
  return <span className="avatar-cameo" role="img" aria-label="Rewas’s curly-haired avatar" title="Rewas was here" />;
}

function PlayerCard({ progress, go, showAvatar }) {
  const days = streak(progress.days);
  return <section className="player-card" aria-labelledby="player-name">
    <div className="player-card-header"><span><ChartNoAxesColumnIncreasing size={14} /> Player profile</span><Zap size={15} /></div>
    <div className="profile-body"><h2 id="player-name">Rewas</h2>{showAvatar && <AvatarCameo />}</div>
    <dl className="profile-stats">
      <div><dt>Total XP</dt><dd>{progress.xp}</dd></div>
      <div><dt>Streak</dt><dd><Flame size={14} /> {days} {days === 1 ? 'day' : 'days'}</dd></div>
      <div><dt>Mocks</dt><dd>{progress.exams}</dd></div>
    </dl>
    <button className="profile-link" onClick={() => go('progress')}>View progress <ArrowUpRight size={16} /></button>
  </section>;
}

export function DailyReview({ progress, practice }) {
  const due = dueQuestions(progress).length;
  return <section className="daily-card" aria-labelledby="daily-title">
    <span className="daily-icon"><CalendarDays size={20} /></span>
    <div><h2 id="daily-title">Daily review</h2><p>{due ? due + (due === 1 ? ' question due' : ' questions due') : 'Five questions for a quick refresh'}</p></div>
    <button className="daily-button" aria-label="Start daily review" title="Start daily review" onClick={() => practice('daily')}><ArrowRight size={20} /></button>
  </section>;
}

export function Progress({ progress, practice, go, showAvatar }) {
  const totalSeen = Object.keys(progress.review).length;
  const accuracy = progress.answered ? Math.round(progress.correct / progress.answered * 100) + '%' : '—';
  return <div className="progress-page">
    <section className="workspace landing-workspace progress-report">
      <span className="topic-label"><Trophy size={15} /> Player progress</span>
      <h1>Your training log</h1>
      <p>Track the concepts you’ve practiced and revisit the ones that need another pass.</p>
      <dl className="report-summary">
        <div><dt>MCQ accuracy</dt><dd>{accuracy}</dd></div>
        <div><dt>Questions seen</dt><dd>{totalSeen} / {questions.length}</dd></div>
        <div><dt>Drills cleared</dt><dd>{progress.cleared.filter(id => id !== 'hostel').length} / 6</dd></div>
      </dl>
      <div className="topic-progress">
        <h2>Topic coverage</h2>
        {topics.map(topic => {
          const items = questions.filter(q => q.topic === topic.id);
          const seen = items.filter(q => progress.review[q.id]).length;
          return <div key={topic.id} className="topic-progress-row">
            <button className="text-button" onClick={() => go('study', topic.id)}>{topic.title}</button>
            <progress aria-label={topic.title + ' questions seen'} value={seen} max={items.length} />
            <span>{seen}/{items.length}</span>
          </div>;
        })}
      </div>
      <div className="inline-actions">
        {progress.missed.length > 0 && <button className="button primary" onClick={() => practice('missed')}>Retry missed ({progress.missed.length}) <ArrowRight size={16} /></button>}
        {progress.lastMock && <button className="button secondary" onClick={() => go('mock-results')}>Open last debrief <ArrowUpRight size={16} /></button>}
      </div>
    </section>
    <aside className="home-side"><PlayerCard progress={progress} go={go} showAvatar={showAvatar} /><DailyReview progress={progress} practice={practice} /></aside>
  </div>;
}

export function Home({ progress, go, startMock, openGuide, practice, avatarTopic, playCue, soundsOn }) {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-art">
        <img src={import.meta.env.BASE_URL + 'art/vikas-classroom.webp'} alt="Vikas sir, with a closely shaved head and a beard, waves from the computer lab." fetchPriority="high" />
        <button className="speech" onClick={openGuide}><span aria-hidden="true">✦</span> I’m Vikas! <ArrowUpRight size={15} /></button>
      </div>
      <div className="hero-copy">
        <div className="hero-kicker"><span /> WEB 301 <b>/</b> REVISION ARCADE</div>
        <h1 id="hero-title">React <em>Quest.</em></h1>
        <p>Train with Vikas sir for the React final. Three rounds, from quick recall to shipping a working feature.</p>
        <div className="hero-actions">
          <button className="button hero-primary" onClick={startMock}><Play size={15} fill="currentColor" />{progress.mock ? 'Resume mock exam' : 'Start mock exam'}</button>
          <button className="button hero-secondary" onClick={openGuide}><CircleHelp size={17} /> How to play</button>
        </div>
      </div>
    </section>
    <div className="home-grid">
      <section id="rounds" className="mission-section">
        <div className="section-header"><div><h2>Practice rounds</h2><p>Jump straight into any part of the exam.</p></div>
          <a href="#syllabus" className="text-button course-jump">Syllabus <ArrowDown size={15} /></a>
        </div>
        <div className="mission-list">
          {rounds.map(({ id, title, text, icon: Icon, detail, label }, i) => <button className={'mission mission-' + id} key={id} onClick={() => go(id)} aria-label={label + ' — ' + title}>
            <div className="mission-icon"><Icon size={23} strokeWidth={1.8} /></div>
            <div className="mission-copy"><span className="mission-number">ROUND 0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
            <span className="mission-detail">{detail}</span><span className="mission-arrow"><ArrowRight size={20} /></span>
          </button>)}
        </div>
      </section>
      <aside className="home-side">
        <PlayerCard progress={progress} go={go} /><DailyReview progress={progress} practice={practice} />
        <section className="soundboard" aria-labelledby="soundboard-title">
          <h2 id="soundboard-title">Desk noises</h2>
          {!soundsOn && <p>Sound effects are muted.</p>}
          <div className="soundboard-buttons">
            <button className="button secondary" disabled={!soundsOn} onClick={() => playCue('duck')}>Quack</button>
            <button className="button secondary" disabled={!soundsOn} onClick={() => playCue('sproing')}>Sproing</button>
            <button className="button secondary" disabled={!soundsOn} onClick={() => playCue('trombone')}>Womp womp</button>
          </div>
        </section>
      </aside>
    </div>
    <section className="syllabus" id="syllabus">
      <div className="section-header"><div><h2>Study map</h2><p>Practice a topic or open Vikas sir’s class notes.</p></div></div>
      <div className="topic-grid">
        {topics.map((topic, i) => {
          const Icon = topicIcons[i];
          return <button className="topic-card" key={topic.id} onClick={() => go('study', topic.id)}>
            {topic.id === avatarTopic
              ? <AvatarCameo />
              : <span className="stat-icon"><Icon size={19} /></span>}
            <span><strong>{topic.title}</strong><small>{topic.description}</small></span><ArrowUpRight size={17} />
          </button>;
        })}
      </div>
    </section>
  </>;
}
