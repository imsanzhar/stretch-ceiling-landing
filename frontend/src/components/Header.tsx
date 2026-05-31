import { Button } from '@/components/ui/Button';

const navLinks = [
  { href: '#calculator', label: 'Pricing' },
  { href: '#finishes', label: 'Finishes' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-600 text-sm font-bold text-white shadow-soft transition-transform duration-200 group-hover:scale-105">
            SC
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">SkyLine Ceilings</p>
            <p className="text-xs text-slate-500">Installed in 1 day</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-accent-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          variant="primary"
          className="hidden px-4 py-2 text-xs sm:inline-flex sm:px-5 sm:text-sm"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Free Measurement
        </Button>
      </div>
    </header>
  );
}
