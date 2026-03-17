export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-6 text-slate-100">
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center ring-2 ring-amber-400/30">
          <svg className="w-7 h-7 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-xl font-semibold text-slate-100">Shutdown Reminder</h1>
        <p className="text-slate-400 text-center text-sm max-w-[260px]">
          A reminder will appear at <span className="text-amber-400 font-medium">5:00 PM</span> to shut down or remind later.
        </p>
        <p className="text-slate-500 text-xs mt-2">Keep this app running in the background.</p>
      </div>
    </div>
  );
}
