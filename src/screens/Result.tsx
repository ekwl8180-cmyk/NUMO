import { ArrowLeft, ArrowRight, Check, Clock3, Sparkles, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import type { SessionResult } from '../types';

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)} мин ${seconds % 60} сек`;

export function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = (location.state as { result?: SessionResult } | null)?.result;
  const safeResult = result ?? { solved: 0, correct: 0, seconds: 0, xp: 0 };
  const accuracy = safeResult.solved ? Math.round(safeResult.correct / safeResult.solved * 100) : 0;
  const message = accuracy >= 80 ? 'Ты здорово справился!' : accuracy >= 50 ? 'Хорошая тренировка!' : 'Каждая попытка — прогресс!';
  return <AppShell nav={false}><div className="result-page page-pad">
    <header className="result-header"><Link to="/home" className="icon-button" aria-label="На главную"><ArrowLeft size={19} /></Link><span>ИТОГ ТРЕНИРОВКИ</span><span className="result-spacer" /></header>
    <motion.div className="result-hero" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}><div className="result-medal"><Sparkles size={27} /></div><div className="eyebrow">ТВОЙ ШАГ СЕГОДНЯ</div><h1>{message}</h1><p>Ты уделил время себе — это уже победа.</p></motion.div>
    <div className="result-score"><div className="score-circle" style={{ '--progress': `${accuracy}%` } as React.CSSProperties}><div><strong>{accuracy}<small>%</small></strong><span>точность</span></div></div></div>
    <div className="result-stats"><div><Target size={18} /><strong>{safeResult.solved}</strong><span>решено</span></div><div><Check size={18} /><strong>{safeResult.correct}</strong><span>верно</span></div><div><Clock3 size={18} /><strong>{formatTime(safeResult.seconds)}</strong><span>время</span></div></div>
    <div className="xp-earned"><div className="xp-glyph">✦</div><span>ЗАРАБОТАНО</span><strong>+{safeResult.xp} XP</strong></div>
    <div className="result-actions"><button className="button-primary" onClick={() => navigate('/topics')}>Продолжить <ArrowRight size={17} /></button><Link className="button-secondary" to="/home">На главную</Link></div>
  </div></AppShell>;
}
