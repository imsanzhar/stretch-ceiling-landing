import { FinishesSection } from '@/components/FinishesSection';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { LeadForm } from '@/components/LeadForm';
import { PricingCalculator } from '@/components/PricingCalculator';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PricingCalculator />
        <FinishesSection />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
