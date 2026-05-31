import type { FC, SVGProps } from 'react';

import { Card } from '@/components/ui/Card';
import type { FinishOption } from '@/types';

const finishes: FinishOption[] = [
  {
    id: 'glossy',
    name: 'Glossy',
    description: 'High-reflective mirror-like surface that amplifies light and adds depth.',
  },
  {
    id: 'matte',
    name: 'Matte',
    description: 'Soft, non-reflective finish for a calm, contemporary atmosphere.',
  },
  {
    id: 'satin',
    name: 'Satin',
    description: 'Subtle sheen balancing elegance and practicality — our most popular choice.',
  },
];

function GlossyIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="h-20 w-20" aria-hidden="true">
      <rect x="8" y="20" width="64" height="40" rx="4" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2" />
      <ellipse cx="40" cy="32" rx="20" ry="8" fill="white" opacity="0.7" />
      <path d="M16 28h48" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
      <circle cx="56" cy="28" r="6" fill="white" opacity="0.9" />
    </svg>
  );
}

function MatteIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="h-20 w-20" aria-hidden="true">
      <rect x="8" y="20" width="64" height="40" rx="4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
      <rect x="16" y="28" width="48" height="4" rx="2" fill="#cbd5e1" />
      <rect x="16" y="38" width="32" height="4" rx="2" fill="#cbd5e1" />
      <rect x="16" y="48" width="40" height="4" rx="2" fill="#cbd5e1" />
    </svg>
  );
}

function SatinIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="h-20 w-20" aria-hidden="true">
      <rect x="8" y="20" width="64" height="40" rx="4" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2" />
      <path d="M16 40 Q40 32 64 40" stroke="#a78bfa" strokeWidth="2" fill="none" opacity="0.6" />
      <ellipse cx="40" cy="36" rx="16" ry="6" fill="white" opacity="0.4" />
      <circle cx="28" cy="34" r="3" fill="white" opacity="0.5" />
    </svg>
  );
}

const finishIcons: Record<string, FC<SVGProps<SVGSVGElement>>> = {
  glossy: GlossyIcon,
  matte: MatteIcon,
  satin: SatinIcon,
};

export function FinishesSection() {
  return (
    <section id="finishes" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent-600">
            Finish Options
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Choose your perfect finish
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Three premium PVC membrane finishes — each installed with the same precision and
            same-day turnaround.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {finishes.map((finish, index) => {
            const Icon = finishIcons[finish.id];
            return (
              <Card
                key={finish.id}
                className="group text-center transition-transform duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-2xl bg-slate-50 transition-colors duration-300 group-hover:bg-accent-50">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{finish.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{finish.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
