import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs } from '../data/portfolioData';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { SparkleStar } from './Doodles';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('f1'); // Keep first one open by default

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 px-4 md:px-8 bg-brand-cream relative overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-1/4 left-10 animate-float-slow text-brand-pink pointer-events-none opacity-40">
        <SparkleStar size={36} color="#FFDAB9" />
      </div>
      <div className="absolute bottom-1/4 right-10 animate-float-reverse text-brand-lavender pointer-events-none opacity-40">
        <SparkleStar size={28} color="#DCC6FF" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-brand-pink/20 text-brand-brown px-3.5 py-1.5 rounded-full border-cartoon shadow-cartoon-sm text-xs font-bold mb-4"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>TANYA JAWAB (FAQ)</span>
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-brown inline-block relative">
            Sering Ditanyakan ✨
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-pink fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="#FFB6C1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </h2>
          <p className="text-brand-brown-light text-sm md:text-base mt-4 font-medium">
            Punya pertanyaan seputar layanan kami? Temukan jawaban cepat dan lengkapnya di bawah ini!
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`bg-white rounded-2xl border-cartoon transition-all duration-300 ${
                  isOpen ? 'shadow-cartoon-pink' : 'shadow-cartoon-sm hover:translate-y-[-2px]'
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 md:p-6 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-heading font-bold text-brand-brown text-base md:text-lg">
                    {faq.question}
                  </span>
                  <span className={`w-8 h-8 rounded-full border-cartoon bg-brand-cream flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-brand-pink' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4 text-brand-brown" strokeWidth={2.5} />
                  </span>
                </button>

                {/* Body Content with simple React transition */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 md:p-6 pt-0 border-t-2 border-brand-brown/5 text-sm md:text-base text-brand-brown-light leading-relaxed font-medium">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions prompt */}
        <div className="text-center mt-12 bg-white/75 border-cartoon p-6 rounded-2xl max-w-lg mx-auto shadow-cartoon-sm flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="text-left font-medium">
            <p className="font-heading font-bold text-brand-brown">Punya pertanyaan lain? 🤔</p>
            <p className="text-xs text-brand-brown-light">Hubungi langsung Nabila via WhatsApp, ramah dan cepat respon!</p>
          </div>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Kak%20Nabila%2C%20saya%20mau%20tanya-tanya%20seputar%20makeup%20wisuda%20dong..."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-brand-peach hover:bg-[#FFC99E] text-brand-brown font-heading font-bold rounded-xl border-cartoon shadow-cartoon-sm hover:translate-y-[-2px] transition-transform text-xs"
          >
            Tanya Nabila 💬
          </a>
        </div>
      </div>
    </section>
  );
};
