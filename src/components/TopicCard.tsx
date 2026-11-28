import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { TopicId, TopicStats } from '../types';
import { topicById } from '../data/topics';

export function TopicCard({ id, stats, compact = false }: { id: TopicId; stats: TopicStats; compact?: boolean }) {
  const topic = topicById[id];
  const accuracy = stats.solved ? Math.round(stats.correct / stats.solved * 100) : 0;
  return <Link to={`/practice/${id}?level=1`} className={`topic-card color-${topic.color} ${compact ? 'topic-compact' : ''}`}>
    <div className="topic-icon">{topic.icon}</div><div className="topic-card-copy"><strong>{topic.name}</strong><span>{compact ? `${stats.solved} задач · ${accuracy}% верно` : topic.caption}</span></div>
    {compact ? <div className="topic-mini-progress"><div style={{ width: `${accuracy}%` }} /></div> : <ArrowUpRight size={17} className="topic-arrow" />}
  </Link>;
}
