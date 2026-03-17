import { useMemo } from 'react';
import ShutdownReminderDialog from './ShutdownReminderDialog';
import Home from './Home';

export default function App() {
  const isReminderWindow = useMemo(() => {
    if (typeof window.electronAPI?.isReminderWindow === 'function') {
      return window.electronAPI.isReminderWindow();
    }
    try {
      return new URL(window.location.href).searchParams.get('reminder') === '1';
    } catch {
      return false;
    }
  }, []);

  if (isReminderWindow) {
    return <ShutdownReminderDialog />;
  }
  return <Home />;
}
