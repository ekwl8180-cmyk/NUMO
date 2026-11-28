import { BellRing, RotateCcw, ShieldCheck, Volume2, VolumeX, Vibrate } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageTitle } from '../components/Brand';
import { useProgress } from '../hooks/ProgressContext';
import { telegramUser } from '../utils/telegram';
import { useNavigate } from 'react-router-dom';

const levelLabels = { beginner: 'Начинаю', confident: 'Уверенно решаю', challenge: 'Люблю сложные задачи' };
const goalLabels = { daily: '5 минут в день', topic: 'Подтянуть тему', challenge: 'Бросить себе вызов' };

export function Profile() {
  const { data, updateSettings, reset } = useProgress();
  const navigate = useNavigate();
  const user = telegramUser();
  const name = user?.name || 'Алекс';
  const resetProgress = () => {
    if (window.confirm('Сбросить весь прогресс NUMO на этом устройстве? Это действие нельзя отменить.')) {
      reset(); navigate('/welcome', { replace: true });
    }
  };
  return <AppShell><div className="page-pad profile-page">
    <PageTitle eyebrow="ТВОЙ NUMO">Профиль</PageTitle>
    <section className="profile-hero"><div className="profile-avatar">{user?.photo ? <img src={user.photo} alt="Фото профиля" /> : name.slice(0, 1).toUpperCase()}</div><div className="profile-name"><h2>{name}</h2><span><BellRing size={13} /> {data.xp} XP накоплено</span></div><div className="profile-spark">✦</div></section>
    <section className="profile-info-panel"><div className="eyebrow">ТВОИ НАСТРОЙКИ</div><div className="info-row"><span>Уровень</span><strong>{data.profile ? levelLabels[data.profile.levelChoice] : 'Начинаю'}</strong></div><div className="info-row"><span>Цель</span><strong>{data.profile ? goalLabels[data.profile.goal] : '5 минут в день'}</strong></div></section>
    <section className="settings-panel"><div className="eyebrow">ПРЕДПОЧТЕНИЯ</div>
      <button className="setting-row" onClick={() => updateSettings('vibration', !data.settings.vibration)}><span className="setting-icon"><Vibrate size={17} /></span><span className="setting-copy"><strong>Вибрация</strong><small>Отклик при ответе</small></span><span className={`toggle ${data.settings.vibration ? 'on' : ''}`}><i /></span></button>
      <button className="setting-row" onClick={() => updateSettings('sound', !data.settings.sound)}><span className="setting-icon">{data.settings.sound ? <Volume2 size={17} /> : <VolumeX size={17} />}</span><span className="setting-copy"><strong>Звук</strong><small>Звуковой отклик</small></span><span className={`toggle ${data.settings.sound ? 'on' : ''}`}><i /></span></button>
    </section>
    <section className="privacy-note"><ShieldCheck size={18} /><p><strong>Твои данные — твои.</strong><br />Ваш прогресс хранится только на этом устройстве.</p></section>
    <button className="reset-button" onClick={resetProgress}><RotateCcw size={16} /> Сбросить мой прогресс</button>
    <div className="profile-version">NUMO · версия 1.0</div>
  </div></AppShell>;
}
