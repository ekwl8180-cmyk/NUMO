import { ArrowUpRight, Sparkles } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageTitle } from '../components/Brand';
import { useProgress } from '../hooks/ProgressContext';
import { topics, difficultyNames } from '../data/topics';
import { Link } from 'react-router-dom';

export function Topics() {
  const { data } = useProgress();
  return <AppShell><div className="page-pad topics-page">
    <PageTitle eyebrow="ТВОЙ МАРШРУТ">Темы</PageTitle>
    <p className="screen-intro">Выбери направление и двигайся в своём темпе.</p>
    <div className="topic-list">{topics.map((topic, index) => {
      const stats = data.topics[topic.id];
      const accuracy = stats.solved ? Math.round(stats.correct / stats.solved * 100) : 0;
      return <article className={`topic-detail-card color-${topic.color}`} key={topic.id}>
        <div className="topic-detail-top"><div className="topic-icon large">{topic.icon}</div><div className="topic-detail-title"><span>0{index + 1} · {topic.caption}</span><h2>{topic.name}</h2></div><Link to={`/practice/${topic.id}?level=1`} className="round-arrow" aria-label={`Начать: ${topic.name}`}><ArrowUpRight size={18} /></Link></div>
        <div className="topic-detail-stats"><span>{stats.solved} задач</span><span>{stats.solved ? `${accuracy}% точность` : 'Пока нет решений'}</span><span><Sparkles size={13} /> {stats.correct * 10 + (stats.solved - stats.correct) * 3} XP</span></div>
        <div className="progress-track topic-track"><i style={{ width: `${Math.max(stats.solved ? 6 : 0, accuracy)}%` }} /></div>
        <div className="difficulty-row">{([1, 2, 3] as const).map((level) => <Link key={level} to={`/practice/${topic.id}?level=${level}`} className="difficulty-link"><span className={`difficulty-dot difficulty-${level}`} />{difficultyNames[level]}<ArrowUpRight size={13} /></Link>)}</div>
      </article>;
    })}</div>
  </div></AppShell>;
}
