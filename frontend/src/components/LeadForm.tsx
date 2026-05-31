import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useLeadForm } from '@/hooks/useLeadForm';

export function LeadForm() {
  const {
    form,
    fieldErrors,
    isSubmitting,
    submitError,
    successMessage,
    setName,
    setPhone,
    setCallbackTime,
    handleSubmit,
  } = useLeadForm();

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent-600">
              Free Measurement
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Book your on-site visit
            </h2>
            <p className="mt-4 text-slate-600">
              Our specialist will visit your space, take precise measurements, and provide a
              detailed quote — completely free and with no obligation.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Response within 2 hours',
                'Measurement visit at your convenience',
                'Detailed quote on the spot',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Card>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <Input
                label="Your name"
                type="text"
                placeholder="John Smith"
                value={form.name}
                onChange={(event) => setName(event.target.value)}
                error={fieldErrors.name}
                autoComplete="name"
                required
              />
              <Input
                label="Phone number"
                type="tel"
                placeholder="+1 555 123 4567"
                value={form.phone}
                onChange={(event) => setPhone(event.target.value)}
                error={fieldErrors.phone}
                autoComplete="tel"
                required
              />
              <Input
                label="Preferred callback time (optional)"
                type="text"
                placeholder="e.g. Weekdays after 6 PM"
                value={form.callbackTime}
                onChange={(event) => setCallbackTime(event.target.value)}
              />

              {submitError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {submitError}
                </div>
              )}

              {successMessage && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  {successMessage}
                </div>
              )}

              <Button type="submit" className="w-full" isLoading={isSubmitting}>
                Request Free Measurement
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
