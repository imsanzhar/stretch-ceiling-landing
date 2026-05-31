import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { usePricingCalculator } from '@/hooks/usePricingCalculator';

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-EU', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PricingCalculator() {
  const {
    areaSqm,
    lightFixtures,
    result,
    isCalculating,
    error,
    setAreaSqm,
    setLightFixtures,
  } = usePricingCalculator();

  return (
    <section id="calculator" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent-600">
            Pricing Calculator
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Get an instant estimate
          </h2>
          <p className="mt-4 text-slate-600">
            Enter your room details and see the estimated price update in real time. Final pricing
            is confirmed during your free on-site measurement.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <div className="space-y-6">
              <Input
                label="Room area (m²)"
                type="number"
                min={1}
                max={500}
                step={0.5}
                value={areaSqm}
                onChange={(event) => setAreaSqm(event.target.value)}
                hint="Typical living room: 15–30 m²"
              />
              <Input
                label="Number of light fixtures"
                type="number"
                min={0}
                max={50}
                step={1}
                value={lightFixtures}
                onChange={(event) => setLightFixtures(event.target.value)}
                hint="Spotlights, chandeliers, or recessed lights"
              />
            </div>
          </Card>

          <Card className="flex flex-col justify-between bg-gradient-to-br from-accent-600 to-accent-700 text-white">
            <div>
              <p className="text-sm font-medium text-accent-100">Estimated total</p>
              <div className="mt-4 min-h-[4rem]">
                {isCalculating && (
                  <div className="flex items-center gap-3 text-accent-100">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Calculating...
                  </div>
                )}
                {!isCalculating && error && (
                  <p className="text-sm text-red-200">{error}</p>
                )}
                {!isCalculating && !error && result && (
                  <p className="text-5xl font-bold tracking-tight transition-all duration-300">
                    {formatCurrency(result.total_price, result.currency)}
                  </p>
                )}
                {!isCalculating && !error && !result && (
                  <p className="text-accent-100">Enter valid room details to see your estimate</p>
                )}
              </div>
            </div>

            {result && !error && (
              <div className="mt-8 space-y-3 border-t border-white/20 pt-6 text-sm">
                <div className="flex justify-between text-accent-100">
                  <span>Ceiling area ({result.area_sqm} m²)</span>
                  <span>{formatCurrency(result.area_cost, result.currency)}</span>
                </div>
                <div className="flex justify-between text-accent-100">
                  <span>Light fixtures ({result.light_fixtures})</span>
                  <span>{formatCurrency(result.fixtures_cost, result.currency)}</span>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
