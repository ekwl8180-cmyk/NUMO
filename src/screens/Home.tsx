import { ArrowRight, Flame, Sparkles, Target, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Brand } from '../components/Brand';
import { TopicCard } from '../components/TopicCard';
import { useProgress } from '../hooks/ProgressContext';
import { topics } from '../data/topics';
import { telegramUser } from '../utils/telegram';
import { daysAgo } from '../utils/date';
import type { TopicId } from '../types';

const goalLabels = { daily: 'по 5 минут в день', topic: 'подтянуть любимую тему', challenge: 'бросить себе вызов' };
const bestTopic: TopicId = 'arithmetic';

export function Home() {
  const { data } = useProgress();
  const tg = telegramUser();
  const name = tg?.name?.split(' ')[0] || 'Алекс';
  const weakest = topics.filter((topic) => data.topics[topic.id].solved > 0).sort((a, b) => {
    const sa = data.topics[a.id], sb = data.topics[b.id];
    return (sa.correct / sa.solved) - (sb.correct / sb.solved);
  })[0]?.id ?? bestTopic;
  const weekTotal = Object.entries(data.days).filter(([date]) => {
    const age = daysAgo(date);
    return age >= 0 && age < 7;
  }).reduce((sum, [, day]) => sum + day.solved, 0);
  const target = data.profile?.goal === 'daily' ? 25 : 15;
  const percent = Math.min(100, Math.round(weekTotal / target * 100));
  const accuracy = data.solved ? Math.round(data.correct / data.solved * 100) : 0;

  return <AppShell><div className="page-pad home-page">
    <header className="home-header"><Brand compact /><div className="header-profile"><span className="header-xp"><Sparkles size={14} /> {data.xp} XP</span><div className="avatar-small">{name[0]?.toUpperCase()}</div></div></header>
    <motion.section className="greeting-block" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="eyebrow">{new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}</div>
      <h1>Привет, {name}<span className="wave">✦</span></h1><p>Продолжим тренироваться? Это {data.profile ? goalLabels[data.profile.goal] : 'твой математический ритм'}.</p>
    </motion.section>
    <section className="daily-card">
      <div className="daily-orb orb-one" /><div className="daily-orb orb-two" />
      <div className="daily-topline"><span className="daily-label"><Sparkles size={14} /> ЗАДАЧА ДНЯ</span><span className="daily-tag">01 / 01</span></div>
      <div className="daily-question"><span className="equation-faint">(a + b)²</span><h2>20% от 150 — это…</h2><p>Небольшой шаг делает большую разницу.</p></div>
      <Link className="daily-cta" to="/practice/percentages?level=1">Решить задачу <ArrowRight size={17} /></Link>
    </section>
    <div className="stats-grid">
      <div className="mini-stat"><div className="mini-stat-top"><Flame size={16} className="lime-icon" /><span>СЕРИЯ</span></div><strong>{data.streak} <small>дн.</small></strong><div className="tiny-note">{data.streak ? 'Так держать!' : 'Начни сегодня'}</div></div>
      <div className="mini-stat"><div className="mini-stat-top"><Target size={16} className="blue-icon" /><span>РЕШЕНО</span></div><strong>{data.solved}</strong><div className="tiny-note">{data.solved ? `${accuracy}% точность` : 'Всё впереди'}</div></div>
      <div className="week-progress"><div className="week-progress-head"><div><div className="mini-stat-top"><Trophy size={15} className="purple-icon" /><span>НЕДЕЛЬНАЯ ЦЕЛЬ</span></div><strong>{weekTotal}<small> / {target}</small></strong></div><div className="week-ring" style={{ '--progress': `${percent}%` } as React.CSSProperties}><span>{percent}%</span></div></div><div className="progress-track"><i style={{ width: `${percent}%` }} /></div><div className="tiny-note">{percent === 100 ? 'Цель выполнена — ты молодец!' : 'Каждая задача приближает к цели'}</div></div>
    </div>
    <Link to={`/practice/${weakest}?level=1`} className="button-primary continue-button">Продолжить тренировку <ArrowRight size={18} /></Link>
    <section className="home-topics"><div className="section-title-row"><div><div className="eyebrow">ТВОЙ МАРШРУТ</div><h2>Выбери тему</h2></div><Link to="/topics" className="text-link">Все темы <ArrowRight size={15} /></Link></div>
      <div className="topic-grid-home">{topics.slice(0, 4).map((topic) => <TopicCard key={topic.id} id={topic.id} stats={data.topics[topic.id]} />)}</div>
    </section>
    <div className="weak-topic-hint"><span className="hint-spark">✳</span><div><strong>{data.topics[weakest].solved ? 'Здесь можно стать увереннее' : 'Хорошее место для старта'}</strong><small>Попробуй тему «{topics.find((item) => item.id === weakest)?.name}»</small></div><Link to={`/practice/${weakest}?level=1`} aria-label="Перейти к теме"><ArrowRight size={17} /></Link></div>
  </div></AppShell>;
}
