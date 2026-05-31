export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 text-xs font-bold text-white">
            SC
          </span>
          <div>
            <p className="text-sm font-medium text-white">SkyLine Ceilings</p>
            <p className="text-xs">Stretch ceilings in 1 day</p>
          </div>
        </div>
        <p className="text-xs">&copy; {year} SkyLine Ceilings. All rights reserved.</p>
      </div>
    </footer>
  );
}
