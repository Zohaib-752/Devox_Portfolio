import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PortfolioWork from '@/components/PortfolioWork';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="w-full max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 pt-20 flex-1">
        <Hero />
        <PortfolioWork />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
