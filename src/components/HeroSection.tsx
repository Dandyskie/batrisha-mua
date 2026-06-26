import React from 'react';
import { motion } from 'motion/react';
import { SparkleStar, RibbonDoodle, GraduationCapDoodle, MakeupBrushDoodle } from './Doodles';
import { Calendar, Heart, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onScrollToPortfolio: () => void;
  onScrollToBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToPortfolio,
  onScrollToBooking,
}) => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-4 md:px-8 overflow-hidden bg-brand-cream">
      {/* Background Floating Elements */}
      <div className="absolute top-20 left-10 md:left-24 animate-float-slow text-brand-pink pointer-events-none">
        <SparkleStar size={36} color="#FFB6C1" />
      </div>
      <div className="absolute top-1/4 right-8 md:right-32 animate-float-reverse text-brand-lavender pointer-events-none">
        <SparkleStar size={44} color="#DCC6FF" />
      </div>
      <div className="absolute bottom-1/4 left-6 md:left-20 animate-float-medium text-brand-peach pointer-events-none">
        <RibbonDoodle size={48} />
      </div>
      <div className="absolute bottom-12 right-12 md:right-24 animate-float-slow text-brand-pink pointer-events-none">
        <SparkleStar size={28} color="#FFDAB9" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left text column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-brand-pink/20 text-brand-brown px-4 py-2 rounded-full border-cartoon shadow-cartoon-sm text-sm font-semibold"
          >
            <Sparkles className="w-4 h-4 text-brand-pink fill-brand-pink animate-pulse-soft" />
            <span>MUA Graduation Specialist ✨</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-brand-brown leading-tight tracking-tight"
          >
            Tampil <span className="text-brand-pink relative inline-block">
              Cantik
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-lavender fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" stroke="#DCC6FF" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span> dan Percaya Diri di <span className="bg-brand-peach/40 px-2 rounded-lg">Hari Wisudamu</span> ✨
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-brand-brown-light text-base md:text-lg max-w-xl font-medium leading-relaxed"
          >
            Jasa Make Up Artist profesional khusus wisuda dengan sentuhan personal yang menonjolkan kecantikan alami terbaikmu. Flawless, awet seharian, & anti-ngaret! 🎓💖
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onScrollToBooking}
              id="hero-cta-booking"
              className="px-8 py-4 bg-brand-pink hover:bg-[#FFA4B2] text-brand-brown font-heading font-bold rounded-2xl border-cartoon shadow-cartoon hover:translate-y-[-4px] active:translate-y-[2px] active:shadow-cartoon-sm transition-all duration-200 flex items-center justify-center gap-2 text-lg cursor-pointer group"
            >
              <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Booking Sekarang!
            </button>
            <button
              onClick={onScrollToPortfolio}
              id="hero-cta-portfolio"
              className="px-8 py-4 bg-white hover:bg-brand-pink-light text-brand-brown font-heading font-bold rounded-2xl border-cartoon shadow-cartoon hover:translate-y-[-4px] active:translate-y-[2px] active:shadow-cartoon-sm transition-all duration-200 flex items-center justify-center gap-2 text-lg cursor-pointer"
            >
              <Heart className="w-5 h-5 text-brand-pink fill-brand-pink" />
              Lihat Portfolio
            </button>
          </motion.div>

          {/* Quick stats / trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="pt-6 grid grid-cols-3 gap-6 md:gap-10 border-t-2 border-brand-brown/10 w-full max-w-lg mt-4"
          >
            <div>
              <p className="font-heading text-2xl md:text-3xl font-bold text-brand-brown">300+</p>
              <p className="text-xs md:text-sm font-medium text-brand-brown-light">Wisudawati</p>
            </div>
            <div>
              <p className="font-heading text-2xl md:text-3xl font-bold text-brand-brown">100%</p>
              <p className="text-xs md:text-sm font-medium text-brand-brown-light">Puas & Aman</p>
            </div>
            <div>
              <p className="font-heading text-2xl md:text-3xl font-bold text-brand-brown">BPOM</p>
              <p className="text-xs md:text-sm font-medium text-brand-brown-light">Original Brand</p>
            </div>
          </motion.div>
        </div>

        {/* Right graphic column */}
        <div className="lg:col-span-5 flex justify-center relative mt-6 lg:mt-0">
          {/* Decorative Back circle */}
          <div className="absolute w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] md:w-[380px] md:h-[380px] rounded-full bg-brand-lavender/40 border-cartoon -z-10 animate-pulse-soft" />

          {/* Owner Polaroid Card */}
          <motion.div
            initial={{ opacity: 0, rotate: 6, scale: 0.9 }}
            animate={{ opacity: 1, rotate: -4, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
            className="bg-white p-4 md:p-6 rounded-3xl border-cartoon shadow-cartoon-lg w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] relative hover:rotate-0 transition-all duration-300 group"
          >
            <div className="relative rounded-2xl overflow-hidden border-cartoon aspect-square bg-brand-pink/10">
              <img
                src="/public/kakbrina-hero.jpg"
                alt="Owner MUA Wisuda"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-2 right-2 bg-brand-peach border-cartoon rounded-lg px-2 py-1 text-[10px] font-bold text-brand-brown flex items-center gap-1 shadow-cartoon-sm animate-float-medium">
                <Sparkles className="w-3 h-4 fill-brand-pink text-brand-pink" />
                <span>Hi, I&apos;m Nabila! 👋</span>
              </div>
            </div>

            {/* Polaroid caption area */}
            <div className="pt-4 pb-1 text-center font-heading">
              <h3 className="text-xl font-bold text-brand-brown">Batrisha Make Up</h3>
              <p className="text-brand-pink text-sm font-semibold tracking-wide">Professional Makeup Artist</p>
            </div>

            {/* Cute mini badges floating */}
            <div className="absolute -top-8 -left-8 animate-float-slow hidden md:block">
              <GraduationCapDoodle size={56} />
            </div>
            <div className="absolute -bottom-6 -right-6 animate-float-reverse hidden md:block">
              <MakeupBrushDoodle size={48} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
