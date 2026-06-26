import React from 'react';
import { motion } from 'motion/react';
import { servicePackages } from '../data/portfolioData';
import { ServicePackage } from '../types';
import { SparkleStar } from './Doodles';
import { Check, ShieldCheck, Zap, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onSelectPackage: (packageId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="services" className="py-20 px-4 md:px-8 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-12 left-10 animate-float-slow text-brand-peach opacity-60 pointer-events-none">
        <SparkleStar size={32} color="#FFDAB9" />
      </div>
      <div className="absolute bottom-20 right-10 animate-float-reverse text-brand-pink opacity-60 pointer-events-none">
        <SparkleStar size={40} color="#FFB6C1" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-brand-pink/20 text-brand-brown px-3.5 py-1.5 rounded-full border-cartoon shadow-cartoon-sm text-xs font-bold mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 fill-brand-pink text-brand-pink animate-spin-slow" />
            <span>PILIHAN PAKET LAYANAN</span>
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-brown inline-block relative">
            Investasi Cantik Terbaikmu 🎓💖
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-lavender fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="#DCC6FF" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </h2>
          <p className="text-brand-brown-light text-sm md:text-base mt-4 font-medium">
            Pilihlah paket riasan wisuda yang paling pas untuk kebutuhanmu. Semua harga transparan dengan kualitas pengerjaan bintang 5!
          </p>
        </div>

        {/* Pricing/Package Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {servicePackages.map((pkg: ServicePackage) => {
            // Determine colors based on package theme
            let themeBg = 'bg-brand-cream';
            let buttonBg = 'bg-brand-pink hover:bg-[#FFA4B2]';
            let shadowClass = 'shadow-cartoon';
            let badgeBg = 'bg-brand-peach';

            if (pkg.colorTheme === 'pink') {
              themeBg = 'bg-[#FFF0F2] border-[#FFB6C1]';
              buttonBg = 'bg-brand-pink hover:bg-[#FFA4B2]';
              shadowClass = 'shadow-cartoon-pink';
              badgeBg = 'bg-brand-peach';
            } else if (pkg.colorTheme === 'lavender') {
              themeBg = 'bg-[#F9F5FF] border-[#DCC6FF]';
              buttonBg = 'bg-brand-lavender hover:bg-[#C9A9FF]';
              shadowClass = 'shadow-cartoon-lavender';
              badgeBg = 'bg-brand-pink';
            } else if (pkg.colorTheme === 'peach') {
              themeBg = 'bg-[#FFFBF5] border-[#FFDAB9]';
              buttonBg = 'bg-brand-peach hover:bg-[#FFC99E]';
              shadowClass = 'shadow-cartoon-peach';
              badgeBg = 'bg-brand-lavender';
            }

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: pkg.id === 'pkg-standard' ? 0.1 : 0 }}
                className={`rounded-3xl border-cartoon p-6 md:p-8 flex flex-col justify-between relative transition-all duration-300 ${themeBg} ${shadowClass} ${
                  pkg.isPopular ? 'lg:-translate-y-4 lg:scale-[1.03] z-10' : ''
                } group hover:translate-y-[-8px]`}
              >
                {/* Popular Badge */}
                {pkg.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <span className={`px-4 py-1.5 rounded-full border-cartoon text-xs font-heading font-bold shadow-cartoon-sm flex items-center gap-1.5 ${badgeBg} animate-bounce`}>
                      <Zap className="w-3 h-3 text-brand-brown fill-current" />
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Package Name & Tag */}
                  <div className="text-center pb-6 border-b border-brand-brown/10">
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-brand-brown mb-2">{pkg.name}</h3>
                    <div className="flex items-center justify-center gap-2 mt-3">
                      {pkg.originalPrice && (
                        <span className="text-sm line-through text-brand-brown-light/60 font-semibold">{pkg.originalPrice}</span>
                      )}
                      <span className="font-heading text-3xl font-extrabold text-brand-brown">{pkg.price}</span>
                    </div>
                    <div className="inline-block mt-3 px-3 py-1 bg-white/70 border-cartoon rounded-lg text-xs font-semibold">
                      Durasi Rias: <span className="text-brand-pink font-bold">{pkg.duration}</span>
                    </div>
                  </div>

                  {/* Feature Facilities List */}
                  <div className="space-y-4">
                    <p className="text-xs font-bold text-brand-brown-light uppercase tracking-wider font-heading">FASILITAS LAYANAN:</p>
                    <ul className="space-y-3.5">
                      {pkg.facilities.map((fac, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm">
                          <span className="p-0.5 bg-white border-cartoon rounded-full shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-brand-pink stroke-[3]" />
                          </span>
                          <span className="text-brand-brown font-medium leading-tight">{fac}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Select Package Button */}
                <div className="pt-8">
                  <button
                    onClick={() => onSelectPackage(pkg.id)}
                    className={`w-full py-4 text-center font-heading font-bold rounded-2xl border-cartoon text-brand-brown transition-all duration-200 cursor-pointer shadow-cartoon hover:translate-y-[-3px] active:translate-y-[1px] active:shadow-cartoon-sm ${buttonBg}`}
                  >
                    {pkg.isPopular ? 'Pilih Paket Terpopuler 💖' : 'Pilih Paket Ini ✨'}
                  </button>
                  <p className="text-[10px] text-center text-brand-brown-light font-semibold mt-2.5 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600 inline" />
                    Slot subuh aman & tersertifikasi BPOM
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
