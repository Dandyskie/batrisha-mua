import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseMe } from './components/WhyChooseMe';
import { TestimonialSection } from './components/TestimonialSection';
import { FAQSection } from './components/FAQSection';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';
import { SparkleStar, FlowerDoodle } from './components/Doodles';
import { Menu, X, MessageCircle, Sparkles, Navigation } from 'lucide-react';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>('pkg-standard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollActive, setScrollActive] = useState(false);

  // Monitor scroll for nav styling
  useEffect(() => {
    const handleScroll = () => {
      setScrollActive(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectPackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    // Smooth scroll to booking section
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = [
    { id: 'hero', label: 'Home 🌸' },
    { id: 'about', label: 'Tentang MUA 💅' },
    { id: 'portfolio', label: 'Portfolio 🎨' },
    { id: 'services', label: 'Paket & Harga 💸' },
    { id: 'why-choose', label: 'Kelebihan ✨' },
    { id: 'testimonials', label: 'Testimoni 🥰' },
    { id: 'faq', label: 'FAQ 💬' },
    { id: 'booking', label: 'Booking 🎓' },
  ];

  return (
    <div className="min-h-screen bg-brand-cream font-sans text-brand-brown selection:bg-brand-pink relative">

      {/* Dynamic Header Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 md:px-8 py-4 ${scrollActive ? 'top-2' : 'top-0'
        }`}>
        <div className={`max-w-7xl mx-auto rounded-3xl border-cartoon bg-white/95 transition-all duration-300 flex items-center justify-between px-6 py-3.5 ${scrollActive ? 'shadow-cartoon' : 'shadow-cartoon-sm'
          }`}>
          {/* Logo Brand */}
          <div
            onClick={() => handleScrollToSection('hero')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="p-1.5 bg-brand-pink border-cartoon rounded-lg inline-flex shadow-cartoon-sm group-hover:rotate-12 transition-transform">
              <SparkleStar size={16} color="#FFF8F0" />
            </span>
            <span className="font-heading text-lg md:text-xl font-black text-brand-brown tracking-tight">
              Batrisha <span className="text-brand-pink">Make Up</span>
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-5">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollToSection(item.id)}
                className="font-heading font-bold text-sm text-brand-brown hover:text-brand-pink hover:translate-y-[-1px] active:translate-y-[1px] transition-all cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Booking CTA on Navbar */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleScrollToSection('booking')}
              className="px-5 py-2 bg-brand-pink hover:bg-[#FFA4B2] text-brand-brown font-heading font-bold text-xs rounded-xl border-cartoon shadow-cartoon-sm hover:translate-y-[-2px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
            >
              Booking Slot! 🎓
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 bg-brand-cream border-cartoon rounded-lg text-brand-brown shadow-cartoon-sm active:translate-y-[2px] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden mt-2 bg-white rounded-2xl border-cartoon shadow-cartoon-lg p-5 flex flex-col gap-3 relative z-50 max-h-[calc(100vh-120px)] overflow-y-auto"
            >
              <div className="absolute top-2 right-4 text-brand-pink/20 pointer-events-none">
                <FlowerDoodle size={100} color="#FFB6C1" />
              </div>

              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleScrollToSection(item.id)}
                  className="font-heading font-bold text-left text-brand-brown text-base py-2 border-b border-brand-brown/5 hover:text-brand-pink transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => handleScrollToSection('booking')}
                className="w-full mt-2 py-3 bg-brand-pink hover:bg-[#FFA4B2] text-brand-brown text-center font-heading font-bold text-sm rounded-xl border-cartoon shadow-cartoon cursor-pointer"
              >
                Booking Sekarang! 🎓
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Sections */}
      <main className="space-y-0">

        {/* 1. Hero Section */}
        <HeroSection
          onScrollToPortfolio={() => handleScrollToSection('portfolio')}
          onScrollToBooking={() => handleScrollToSection('booking')}
        />

        {/* 2. About Section */}
        <AboutSection />

        {/* 3. Portfolio Section */}
        <PortfolioSection />

        {/* 4. Services Section */}
        <ServicesSection onSelectPackage={handleSelectPackage} />

        {/* 5. Why Choose Me Section */}
        <WhyChooseMe />

        {/* 6. Testimonial Section */}
        <TestimonialSection />

        {/* 7. FAQ Section */}
        <FAQSection />

        {/* 8. Booking Form (includes CTA section top banner) */}
        <BookingForm selectedPackageId={selectedPackageId} />

      </main>

      {/* 9. Footer Section */}
      <Footer />

      {/* Playful Floating Helper WhatsApp Bubble */}
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', delay: 1 }}
        className="fixed bottom-6 right-6 z-30"
      >
        <a
          href="https://wa.me/6281234567890?text=Halo%20Kak%20Nabila%20Batrisha%20Make%20Up%21%20Saya%20tertarik%20tanya%20booking%20makeup%20wisuda..."
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 bg-brand-pink hover:bg-[#FFA4B2] border-cartoon rounded-2xl flex items-center justify-center shadow-cartoon hover:translate-y-[-4px] hover:rotate-6 transition-all duration-300 group cursor-pointer"
          aria-label="Direct WhatsApp Chat"
        >
          <MessageCircle className="w-7 h-7 text-brand-brown stroke-[2.5] group-hover:scale-110 transition-transform" />

          {/* Sparkles / Notification indicator */}
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DCC6FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#DCC6FF] border border-brand-brown text-[8px] font-bold text-brand-brown justify-center items-center">
              !
            </span>
          </span>
        </a>
      </motion.div>

    </div>
  );
}
