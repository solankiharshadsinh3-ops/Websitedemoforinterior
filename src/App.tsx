import React, { Suspense, lazy, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { LoadingSequence } from './components/LoadingSequence';
import { Header } from './components/Header';
import { ScrollProgressIndicator } from './components/ScrollProgressIndicator';
import { InteractiveEffects } from './components/InteractiveEffects';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';

const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const BeforeAfterSection = lazy(() =>
  import('./components/BeforeAfterSection').then((m) => ({ default: m.BeforeAfterSection }))
);
const PhilosophyAndWhySection = lazy(() =>
  import('./components/PhilosophyAndWhySection').then((m) => ({
    default: m.PhilosophyAndWhySection,
  }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const TrustReviewsInstagramSection = lazy(() =>
  import('./components/TrustReviewsInstagramSection').then((m) => ({
    default: m.TrustReviewsInstagramSection,
  }))
);
const ContactAndLocationSection = lazy(() =>
  import('./components/ContactAndLocationSection').then((m) => ({
    default: m.ContactAndLocationSection,
  }))
);

const SectionFallback: React.FC = () => (
  <div className="py-24 bg-[#FAF9F6]" aria-hidden="true" />
);

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string | undefined>(undefined);

  return (
    <LanguageProvider>
      <div className="min-h-screen w-full overflow-x-clip bg-[#FAF9F6] text-[#292720]">
        <LoadingSequence />
        <Header />
        <ScrollProgressIndicator />
        <InteractiveEffects />

        <main>
          <Hero />
          <AboutSection />

          <Suspense fallback={<SectionFallback />}>
            <ServicesSection onSelectProjectType={setSelectedProjectType} />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <PortfolioSection onDiscussProject={setSelectedProjectType} />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <BeforeAfterSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <PhilosophyAndWhySection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ProcessSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <TrustReviewsInstagramSection />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ContactAndLocationSection preselectedProjectType={selectedProjectType} />
          </Suspense>
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </LanguageProvider>
  );
}
