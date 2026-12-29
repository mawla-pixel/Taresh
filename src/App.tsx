import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsAndContact } from './components/TestimonialsAndContact';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <Header />

      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <TestimonialsAndContact />
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
