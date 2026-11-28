import { Home, ChartNoAxesColumn, UserRound, Layers3 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/home', label: 'Главная', Icon: Home },
  { to: '/topics', label: 'Темы', Icon: Layers3 },
  { to: '/progress', label: 'Прогресс', Icon: ChartNoAxesColumn },
  { to: '/profile', label: 'Профиль', Icon: UserRound },
];

export function BottomNav() {
  return <nav className="bottom-nav" aria-label="Основная навигация">{items.map(({ to, label, Icon }) => <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
    <Icon size={19} strokeWidth={1.8} /><span>{label}</span>
  </NavLink>)}</nav>;
}
