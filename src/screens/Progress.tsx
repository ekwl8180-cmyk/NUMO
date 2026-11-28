import { Award, Check, Flame, Target, Trophy } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageTitle } from '../components/Brand';
import { StatCard } from '../components/StatCard';
import { useProgress } from '../hooks/ProgressContext';
import { topics } from '../data/topics';
import { achievements } from '../data/achievements';
import { localDateKey } from '../utils/date';

function sevenDays(data: ReturnType<typeof useProgress>['data']) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(); date.setDate(date.getDate() - (6 - i));
    const key = localDateKey(date);
    return { key, label: new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(date), solved: data.days[key]?.solved ?? 0 };
  });
}

export function Progress() {
  const { data } = useProgress();
  const days = sevenDays(data);
  const max = Math.max(5, ...days.map((day) => day.solved));
  const accuracy = data.solved ? Math.round(data.correct / data.solved * 100) : 0;
  const percentSolved = data.topics.percentages.solved;
  return <AppShell><div className="page-pad progress-page">
    <PageTitle eyebrow="ТВОЯ ДИНАМИКА">Прогресс</PageTitle>
    <p className="screen-intro">Каждый маленький шаг складывается в результат.</p>
    <div className="progress-stats-grid">
      <StatCard label="Всего задач" value={data.solved} icon={<Target size={17} />} accent="accent-blue" />
      <StatCard label="Точность" value={`${accuracy}%`} icon={<Check size={17} />} accent="accent-lime" />
      <StatCard label="Серия дней" value={data.streak} icon={<Flame size={17} />} accent="accent-orange" />
      <StatCard label="Опыт" value={`${data.xp} XP`} icon={<Award size={17} />} accent="accent-purple" />
    </div>
    <section className="chart-panel"><div className="section-title-row"><div><div className="eyebrow">ПОСЛЕДНИЕ 7 ДНЕЙ</div><h2>Активность</h2></div><span className="chart-total">{days.reduce((s, d) => s + d.solved, 0)} задач</span></div>
      <div className="activity-chart">{days.map((day) => <div className="chart-column" key={day.key}><div className="chart-bar-wrap"><i className={day.solved ? 'has-data' : ''} style={{ height: `${day.solved ? Math.max(12, day.solved / max * 100) : 4}%` }} /><span>{day.solved || ''}</span></div><small>{day.label}</small></div>)}</div>
    </section>
    <section className="topic-progress-section"><div className="section-title-row"><div><div className="eyebrow">НАВЫКИ</div><h2>По темам</h2></div></div>
      <div className="skill-list">{topics.map((topic) => { const stats = data.topics[topic.id]; const value = stats.solved ? Math.round(stats.correct / stats.solved * 100) : 0; return <div className="skill-row" key={topic.id}><span className={`skill-icon color-${topic.color}`}>{topic.icon}</span><div className="skill-main"><div className="skill-label"><strong>{topic.name}</strong><span>{stats.solved ? `${value}% · ${stats.solved} задач` : 'Ещё не начато'}</span></div><div className="progress-track"><i style={{ width: `${value}%` }} /></div></div></div>; })}</div>
    </section>
    <section className="achievement-section"><div className="section-title-row"><div><div className="eyebrow">МАЛЕНЬКИЕ ПОБЕДЫ</div><h2>Достижения</h2></div><Trophy size={19} className="purple-icon" /></div>
      <div className="achievement-list">{achievements.map((achievement) => { const unlocked = achievement.check(data.solved, data.correctRun, data.streak, percentSolved >= 10); return <div className={`achievement-card ${unlocked ? 'unlocked' : ''}`} key={achievement.id}><div className="achievement-icon">{achievement.icon}</div><div><strong>{achievement.title}</strong><span>{achievement.description}</span></div><div className="achievement-mark">{unlocked ? <Check size={15} /> : <span>· · ·</span>}</div></div>; })}</div>
    </section>
  </div></AppShell>;
}
