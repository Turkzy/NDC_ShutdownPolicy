import { useState, useEffect } from 'react';
import Logo from './assets/ndc_logo.jpg';

const AUTO_SHUTDOWN_SECONDS = 60;

function formatTime(date) {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12;
  return `It's ${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
}

export default function ShutdownReminderDialog() {
  const [countdown, setCountdown] = useState(AUTO_SHUTDOWN_SECONDS);
  const [timeText, setTimeText] = useState(() => formatTime(new Date()));

  useEffect(() => {
    setTimeText(formatTime(new Date()));
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const handleShutdownNow = () => {
    window.electronAPI?.shutdownNow();
  };

  const handleRemindLater = () => {
    window.electronAPI?.remindLater();
  };

  return (
    <div
      className="h-screen min-h-0 flex flex-col p-5 animate-fade-in select-none bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: `url(${Logo})` }}
    >
      <div className="absolute inset-0 bg-black/80" aria-hidden />
      <div className="relative z-10 flex flex-col min-h-screen">
      {/* Title bar - not draggable so user cannot move window */}
      <div className="flex items-center justify-between mb-4 -m-5 px-5 py-3 bg-black/50 border-b border-black/50" style={{ WebkitAppRegion: 'no-drag' }}>
        <span className="text-slate-100 text-sm font-medium">Shutdown Reminder</span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="flex flex-col items-center gap-6 animate-slide-up">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 flex items-center justify-center ring-2 ring-amber-400/30 shadow-lg">
            <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-semibold text-amber-400">{timeText}</h2>
            <p className="text-slate-100 text-md max-w-[280px]">
              Time to wrap up. Shut down now or get reminded again at the next scheduled time. Auto-shutdown in <span className="text-amber-400">{countdown}s</span> if you do nothing.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-[300px]">
            <button
              onClick={handleShutdownNow}
              style={{ WebkitAppRegion: 'no-drag' }}
              className="w-full py-3.5 px-4 rounded-xl font-medium text-slate-900 bg-amber-400 hover:bg-amber-300 focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 focus:ring-offset-slate-800 transition-all shadow-lg shadow-amber-500/20"
            >
              Shutdown now ({countdown}s)
            </button>
          </div>
        </div>
      </div>

      {/* Admin-only: invisible "Remind later" hotspot - lower right corner */}
      <button
        onClick={handleRemindLater}
        style={{ WebkitAppRegion: 'no-drag' }}
        className="absolute bottom-4 right-4 w-12 h-12 opacity-0 cursor-pointer"
        aria-hidden="true"
      />
      </div>
    </div>
  );
}
