import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';

export function AppShell({ children, nav = true }: { children: ReactNode; nav?: boolean }) {
  return <div className="app-shell relative mx-auto"><main className={`screen-content min-h-screen ${nav ? 'with-nav' : ''}`}>{children}</main>{nav && <BottomNav />}</div>;
}
