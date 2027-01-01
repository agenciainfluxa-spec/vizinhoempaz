import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IdentificationSection } from './components/IdentificationSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BonusesSection } from './components/BonusesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqAndFooter } from './components/FaqAndFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main>
        <HeroSection />
        <IdentificationSection />
        <HowItWorksSection />
        <BonusesSection />
        <TestimonialsSection />
        <PricingSection />
      </main>
      <FaqAndFooter />
    </div>
  );
}
