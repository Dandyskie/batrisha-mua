import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data/portfolioData';
import { SparkleStar } from './Doodles';
import { ChevronLeft, ChevronRight, Star, Heart, Quote } from 'lucide-react';

export const TestimonialSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-20 px-4 md:px-8 bg-white relative overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-10 left-10 animate-float-slow text-brand-pink pointer-events-none opacity-40">
        <SparkleStar size={32} color="#FFB6C1" />
      </div>
      <div className="absolute bottom-10 right-10 animate-float-reverse text-brand-lavender pointer-events-none opacity-40">
        <SparkleStar size={40} color="#DCC6FF" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-brand-lavender/30 text-brand-brown px-3.5 py-1.5 rounded-full border-cartoon shadow-cartoon-sm text-xs font-bold mb-4"
          >
            <Heart className="w-3.5 h-3.5 fill-brand-pink text-brand-pink animate-pulse" />
            <span>KATA MEREKA</span>
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-brown inline-block relative">
            Testimoni Jujur Wisudawati 💕
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-pink fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="#FFB6C1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </h2>
          <p className="text-brand-brown-light text-sm md:text-base mt-4 font-medium">
            Kepuasan dan senyum bahagia para wisudawati adalah pencapaian terbesar kami. Baca langsung pengalaman mereka!
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="relative max-w-4xl mx-auto">
          {/* Big Cartoon Style Card container */}
          <div className="bg-brand-cream border-cartoon shadow-cartoon p-6 md:p-10 rounded-3xl relative min-h-[340px] flex flex-col justify-between overflow-hidden">
            {/* Quote decoration */}
            <div className="absolute top-4 right-6 text-brand-pink/20 pointer-events-none">
              <Quote size={120} className="fill-current" />
            </div>

            {/* Slide content with sliding animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10 w-full h-full"
              >
                {/* Photo Polaroid */}
                <div className="md:col-span-4 flex justify-center">
                  <div className="bg-white p-3 pb-6 rounded-2xl border-cartoon shadow-cartoon rotate-[-3deg] hover:rotate-0 transition-transform duration-300 max-w-[200px]">
                    <div className="aspect-square w-40 h-40 rounded-xl overflow-hidden border-cartoon bg-brand-cream-light">
                      <img
                        src={current.avatarUrl}
                        alt={current.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="pt-3 text-center">
                      <p className="font-heading text-xs font-bold text-brand-brown-light truncate">{current.date}</p>
                    </div>
                  </div>
                </div>

                {/* Review Text Area */}
                <div className="md:col-span-8 flex flex-col justify-center space-y-4 text-center md:text-left">
                  {/* Rating Stars */}
                  <div className="flex justify-center md:justify-start gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 fill-amber-400 stroke-brand-brown ${
                          i < current.rating ? 'text-amber-400' : 'text-transparent'
                        }`}
                        style={{ strokeWidth: '1.5px' }}
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-brand-brown font-medium text-sm md:text-base leading-relaxed italic">
                    &ldquo;{current.text}&rdquo;
                  </p>

                  {/* Author Meta */}
                  <div className="space-y-1">
                    <h4 className="font-heading font-bold text-lg text-brand-brown">{current.name}</h4>
                    <span className="inline-block px-3 py-1 bg-brand-pink/20 border-cartoon rounded-lg text-xs font-semibold text-brand-brown">
                      🎓 {current.campus}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Controls inside the card at bottom */}
            <div className="flex justify-between items-center pt-8 border-t border-brand-brown/10 relative z-20 mt-4">
              {/* Pagination indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                      i === activeIndex
                        ? 'w-8 bg-brand-pink border-cartoon'
                        : 'w-3 bg-white hover:bg-brand-pink-light border-cartoon shadow-cartoon-sm'
                    }`}
                  />
                ))}
              </div>

              {/* Navigation arrows */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 bg-white hover:bg-brand-pink-light border-cartoon rounded-full flex items-center justify-center shadow-cartoon-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5 text-brand-brown" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 bg-white hover:bg-brand-pink-light border-cartoon rounded-full flex items-center justify-center shadow-cartoon-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5 text-brand-brown" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
