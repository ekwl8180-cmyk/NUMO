import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brand } from '../components/Brand';
import { useProgress } from '../hooks/ProgressContext';
import type { Profile } from '../types';

const levels: { id: Profile['levelChoice']; title: string; hint: string }[] = [
  { id: 'beginner', title: 'Начинаю', hint: 'Освежить основы' },
  { id: 'confident', title: 'Уверенно решаю', hint: 'Хочу больше практики' },
  { id: 'challenge', title: 'Люблю сложные задачи', hint: 'Готов к вызову' },
];
export function Onboarding() {
  const { setProfile } = useProgress();
  const navigate = useNavigate();
  const [level, setLevel] = useState<Profile['levelChoice']>('beginner');
  const start = () => { setProfile({ levelChoice: level, goal: 'daily' }); navigate('/home', { replace: true }); };
  return <div className="onboarding page-pad">
    <Brand />
    <motion.div className="welcome-copy" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}>
      <div className="welcome-kicker"><span className="pulse-dot" /> ТВОЙ ЛИЧНЫЙ ТРЕНАЖЁР</div>
      <h1>Математика,<br /><em>которая становится</em><br />понятнее каждый день</h1>
      <p>Короткие задачи. Ясные объяснения. Твой темп.</p>
    </motion.div>
    <div className="onboard-section"><div className="section-heading"><span>01</span><strong>Твой уровень</strong></div>
      <div className="choice-list">{levels.map((item) => <button key={item.id} onClick={() => setLevel(item.id)} className={`choice-card ${level === item.id ? 'selected' : ''}`}><span><b>{item.title}</b><small>{item.hint}</small></span><span className="choice-check">{level === item.id && <Check size={14} />}</span></button>)}</div>
    </div>
    <button className="button-primary onboarding-start" onClick={start}>Начать путь <ArrowRight size={18} /></button>
    <div className="onboard-footnote">Без спешки. Каждый день — маленький шаг.</div>
  </div>;
}
