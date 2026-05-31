import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.12),_transparent_50%)]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-accent-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-indigo-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="animate-slide-up space-y-6">
          <span className="inline-flex rounded-full bg-accent-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-700">
            Same-day installation
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Stretch ceilings
            <span className="block text-accent-600">installed in 1 day</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            Transform any room with seamless, modern stretch ceilings. Dust-free installation,
            premium finishes, and a free on-site measurement — all completed within 24 hours.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={() =>
                document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Calculate Price
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Request Free Measurement
            </Button>
          </div>
        </div>

        <div className="animate-fade-in relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="glass relative rounded-3xl p-8 shadow-glass">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Installation preview</p>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                Ready in 1 day
              </span>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200">
              <div className="absolute inset-x-8 top-8 h-3 rounded-full bg-white/80 shadow-sm" />
              <div className="absolute inset-x-12 top-16 h-2 rounded-full bg-white/50" />
              <div className="absolute left-1/2 top-1/3 h-8 w-8 -translate-x-1/2 rounded-full bg-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.6)]" />
              <div className="absolute inset-x-0 bottom-0 top-1/4 bg-gradient-to-b from-accent-300/20 to-accent-500/30 backdrop-blur-sm" />
              <div className="absolute inset-x-6 bottom-6 grid grid-cols-3 gap-3">
                {['Glossy', 'Matte', 'Satin'].map((finish) => (
                  <div
                    key={finish}
                    className="rounded-xl bg-white/80 px-2 py-3 text-center text-xs font-medium text-slate-600 shadow-sm"
                  >
                    {finish}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
