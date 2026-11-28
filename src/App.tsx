import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import WebApp from '@twa-dev/sdk';
import { ProgressProvider, useProgress } from './hooks/ProgressContext';
import { initTelegram } from './utils/telegram';
import { Onboarding } from './screens/Onboarding';
import { Home } from './screens/Home';
import { Topics } from './screens/Topics';
import { Progress } from './screens/Progress';
import { Profile } from './screens/Profile';
import { Practice } from './screens/Practice';
import { Result } from './screens/Result';

function StartRoute() {
  const { data } = useProgress();
  return <Navigate to={data.profile ? '/home' : '/welcome'} replace />;
}

function WelcomeRoute() {
  const { data } = useProgress();
  return data.profile ? <Navigate to="/home" replace /> : <Onboarding />;
}

function TelegramBackButton() {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    try {
      const onBack = () => {
        if (location.pathname === '/home' || location.pathname === '/welcome') navigate('/home', { replace: true });
        else navigate(-1);
      };
      if (location.pathname !== '/home' && location.pathname !== '/welcome') {
        WebApp.BackButton.show(); WebApp.BackButton.onClick(onBack);
      } else WebApp.BackButton.hide();
      return () => { try { WebApp.BackButton.offClick(onBack); } catch { /* Browser mode */ } };
    } catch { return undefined; }
  }, [location.pathname, navigate]);
  return null;
}

function AppRoutes() {
  useEffect(() => initTelegram(), []);
  return <><TelegramBackButton /><Routes>
    <Route path="/" element={<StartRoute />} /><Route path="/welcome" element={<WelcomeRoute />} />
    <Route path="/home" element={<Home />} /><Route path="/topics" element={<Topics />} />
    <Route path="/progress" element={<Progress />} /><Route path="/profile" element={<Profile />} />
    <Route path="/practice/:topic" element={<Practice />} /><Route path="/result" element={<Result />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></>;
}

export function App() {
  return <ProgressProvider><HashRouter><AppRoutes /></HashRouter></ProgressProvider>;
}
