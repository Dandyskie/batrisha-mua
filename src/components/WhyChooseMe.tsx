import React from 'react';
import { motion } from 'motion/react';
import { benefits } from '../data/portfolioData';
import { BenefitItem } from '../types';
import { SparkleStar } from './Doodles';
import { Sparkles, Brush, Clock, Smile, Award, Shield } from 'lucide-react';

export const WhyChooseMe: React.FC = () => {
  // Helper to render icons based on name
  const renderIcon = (name: BenefitItem['iconName'], colorClass: string) => {
    const sizeClass = "w-6 h-6 " + colorClass;
    switch (name) {
      case 'sparkles':
        return <Sparkles className={sizeClass} />;
      case 'brush':
        return <Brush className={sizeClass} />;
      case 'clock':
        return <Clock className={sizeClass} />;
      case 'smile':
        return <Smile className={sizeClass} />;
      case 'award':
        return <Award className={sizeClass} />;
      default:
        return <Shield className={sizeClass} />;
    }
  };

  return (
    <section id="why-choose" className="py-20 px-4 md:px-8 bg-brand-cream relative overflow-hidden">
      {/* Decorative stars */}
      <div className="absolute top-24 right-16 animate-float-slow text-brand-pink pointer-events-none opacity-45">
        <SparkleStar size={36} color="#FFB6C1" />
      </div>
      <div className="absolute bottom-16 left-12 animate-float-reverse text-brand-lavender pointer-events-none opacity-45">
        <SparkleStar size={28} color="#DCC6FF" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-brand-peach/35 text-brand-brown px-3.5 py-1.5 rounded-full border-cartoon shadow-cartoon-sm text-xs font-bold mb-4"
          >
            <Smile className="w-3.5 h-3.5 text-brand-brown" />
            <span>KENAPA HARUS DI BATRISHA MAKE UP?</span>
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-brown inline-block relative">
            Alasan Wisudawati Memilih Kami ✨
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-pink fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="#FFB6C1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </h2>
          <p className="text-brand-brown-light text-sm md:text-base mt-4 font-medium">
            Hari wisuda adalah momen sekali seumur hidup. Kami memastikan penampilanmu berada di tangan profesional yang paling menyenangkan!
          </p>
        </div>

        {/* Playful Bento/Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit: BenefitItem, index: number) => {
            // Determine custom styling
            let colSpan = 'md:col-span-2';
            let bgClass = 'bg-white';
            let shadowClass = 'shadow-cartoon';
            let iconColorClass = 'text-brand-brown';
            let iconBgClass = 'bg-brand-pink';

            if (index === 0) {
              colSpan = 'md:col-span-3';
              bgClass = 'bg-[#FFF0F2]'; // Light pink
              shadowClass = 'shadow-cartoon-pink';
              iconColorClass = 'text-[#E07A8A]';
              iconBgClass = 'bg-white';
            } else if (index === 2) {
              colSpan = 'md:col-span-3';
              bgClass = 'bg-[#FFFBF5]'; // Light peach
              shadowClass = 'shadow-cartoon-peach';
              iconColorClass = 'text-[#D98745]';
              iconBgClass = 'bg-white';
            } else if (index === 1) {
              bgClass = 'bg-[#F9F5FF]'; // Light lavender
              shadowClass = 'shadow-cartoon-lavender';
              iconColorClass = 'text-[#9A6EFF]';
              iconBgClass = 'bg-white';
            } else if (index === 3) {
              bgClass = 'bg-white';
              shadowClass = 'shadow-cartoon';
              iconColorClass = 'text-brand-brown';
              iconBgClass = 'bg-brand-peach/40';
            } else if (index === 4) {
              colSpan = 'md:col-span-2';
              bgClass = 'bg-[#F2FCFA]'; // Mint hint
              shadowClass = 'shadow-cartoon';
              iconColorClass = 'text-teal-600';
              iconBgClass = 'bg-white';
            }

            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 md:p-8 rounded-3xl border-cartoon ${bgClass} ${shadowClass} ${colSpan} flex flex-col justify-between items-start hover:translate-y-[-4px] transition-transform duration-200`}
              >
                <div className="space-y-4 w-full">
                  {/* Icon wrap */}
                  <div className={`p-3.5 rounded-2xl border-cartoon inline-flex items-center justify-center shadow-cartoon-sm ${iconBgClass}`}>
                    {renderIcon(benefit.iconName, iconColorClass)}
                  </div>

                  {/* Text */}
                  <div className="space-y-2">
                    <h3 className="font-heading text-lg md:text-xl font-bold text-brand-brown">{benefit.title}</h3>
                    <p className="text-brand-brown-light text-xs md:text-sm font-medium leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
