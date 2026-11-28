import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock3, Lightbulb, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { generateQuestion } from '../generators';
import { useProgress } from '../hooks/ProgressContext';
import { difficultyNames, topicById } from '../data/topics';
import { soundFeedback } from '../utils/telegram';
import type { Difficulty, Question, SessionResult, TopicId } from '../types';

const QUESTIONS_PER_SESSION = 5;
const validTopics: TopicId[] = ['arithmetic', 'fractions', 'percentages', 'equations', 'geometry', 'logic'];
const clockText = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

export function Practice() {
  const { topic: paramTopic } = useParams();
  const topic = (validTopics.includes(paramTopic as TopicId) ? paramTopic : 'arithmetic') as TopicId;
  const [search] = useSearchParams();
  const requestedLevel = Number(search.get('level'));
  const level = ([1, 2, 3].includes(requestedLevel) ? requestedLevel : 1) as Difficulty;
  const navigate = useNavigate();
  const location = useLocation();
  const { data, recordAnswer } = useProgress();
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState<Question>(() => generateQuestion(topic, level));
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [correct, setCorrect] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [startedAt] = useState(Date.now());
  const topicMeta = topicById[topic];
  const answer = selected ?? '';
  const progressPercent = (index / QUESTIONS_PER_SESSION) * 100;

  useEffect(() => { const timer = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 1000); return () => window.clearInterval(timer); }, [startedAt]);
  useEffect(() => {
    const state = location.state as { repeatQuestion?: boolean } | null;
    if (state?.repeatQuestion) navigate(location.pathname + location.search, { replace: true, state: null });
  }, [location.pathname, location.search, location.state, navigate]);

  const submit = () => {
    if (!answer || checked !== null) return;
    const normalized = answer.trim().replace(',', '.').toLocaleLowerCase('ru');
    const expected = question.answer.trim().replace(',', '.').toLocaleLowerCase('ru');
    const isCorrect = normalized === expected;
    setChecked(isCorrect); setCorrect((value) => value + (isCorrect ? 1 : 0)); setAttempts((value) => value + 1);
    recordAnswer(topic, level, isCorrect);
    soundFeedback(isCorrect ? 'success' : 'error', data.settings.sound);
  };

  const continueSession = () => {
    const nextIndex = index + 1;
    if (nextIndex >= QUESTIONS_PER_SESSION) {
      const result: SessionResult = { solved: attempts, correct, seconds: elapsed, xp: correct * 10 + (attempts - correct) * 3 };
      navigate('/result', { state: { result } });
      return;
    }
    setIndex(nextIndex); setQuestion(generateQuestion(topic, level)); setSelected(null); setChecked(null);
  };

  const repeatSimilar = () => { setQuestion(generateQuestion(topic, level)); setSelected(null); setChecked(null); };
  const exit = () => { if (window.confirm('Завершить тренировку? Твои уже записанные ответы сохранятся.')) navigate('/topics'); };

  return <div className="practice-page">
    <header className="practice-header"><button className="icon-button" onClick={exit} aria-label="Назад"><ArrowLeft size={19} /></button><div className="practice-heading"><span>{topicMeta.name}</span><small>{difficultyNames[level]} уровень</small></div><div className="timer-chip"><Clock3 size={14} /> {clockText(elapsed)}</div></header>
    <div className="session-progress"><div className="progress-track"><i style={{ width: `${progressPercent}%` }} /></div><span>{index + 1}<small> / {QUESTIONS_PER_SESSION}</small></span></div>
    <AnimatePresence mode="wait"><motion.main className="question-area" key={`${index}-${question.prompt}`} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: .18 }}>
      <div className="question-label"><span className={`topic-icon color-${topicMeta.color}`}>{topicMeta.icon}</span><span>ЗАДАЧА {String(index + 1).padStart(2, '0')} · {difficultyNames[level].toUpperCase()} УРОВЕНЬ</span></div>
      <h1 className="question-prompt">{question.prompt}</h1>
      <div className="answer-label">ТВОЙ ОТВЕТ <span>Выбери вариант</span></div>
      <div className="answer-options">{question.options.map((option) => <button key={option} className={`answer-option ${selected === option ? 'selected' : ''} ${checked !== null && option === question.answer ? 'is-correct' : ''} ${checked === false && selected === option ? 'is-wrong' : ''}`} onClick={() => { if (checked === null) setSelected(option); }} disabled={checked !== null}>{option}<span className="option-mark">{checked !== null && option === question.answer ? <Check size={16} /> : checked === false && selected === option ? <X size={16} /> : null}</span></button>)}</div>
      {checked !== null && <motion.div className={`answer-feedback ${checked ? 'feedback-good' : 'feedback-bad'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><div className="feedback-title">{checked ? <><Check size={16} /> Верно! Отличная работа</> : <><Lightbulb size={16} /> Разберём вместе</>}</div>{!checked && <p>Правильный ответ: <strong>{question.answer}</strong></p>}<ul>{question.explanation.map((line, i) => <li key={i}>{line}</li>)}</ul></motion.div>}
    </motion.main></AnimatePresence>
    <footer className="practice-footer">{checked === null ? <button className="button-primary" disabled={!answer} onClick={submit}>Проверить <Check size={17} /></button> : <div className="post-answer-actions"><button className="repeat-button" onClick={repeatSimilar}><RotateCcw size={16} /> Похожую</button><button className="button-primary" onClick={continueSession}>{index === QUESTIONS_PER_SESSION - 1 ? 'К результату' : 'Следующая задача'} <ArrowRight size={17} /></button></div>}<div className="no-pressure">Время — просто ориентир, не спеши ✦</div></footer>
  </div>;
}
