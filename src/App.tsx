import {useState} from 'react';
import {ContactSection} from './components/ContactSection';
import {FaqSection} from './components/FaqSection';
import {FloatingActions} from './components/FloatingActions';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {LegalModal, type LegalModalTab} from './components/LegalModal';
import {ProcessSection} from './components/ProcessSection';
import {ServicesSection} from './components/ServicesSection';
import {SERVICE_FORM_OPTIONS} from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_FORM_OPTIONS[0]);
  const [legalModalTab, setLegalModalTab] = useState<LegalModalTab>(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <Hero />
        <ServicesSection onSelectService={setSelectedService} />
        <ProcessSection />
        <GallerySection onRequestSimilar={setSelectedService} />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onOpenPrivacy={() => setLegalModalTab('privacy')}
        />
      </main>
      <Footer onOpenLegal={setLegalModalTab} />
      <FloatingActions />
      <LegalModal activeTab={legalModalTab} onClose={() => setLegalModalTab(null)} />
    </div>
  );
}
