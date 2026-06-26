import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioItems } from '../data/portfolioData';
import { PortfolioCategory, PortfolioItem } from '../types';
import { SparkleStar, FlowerDoodle } from './Doodles';
import { Eye, Heart, X, Sparkles, Filter } from 'lucide-react';

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const filteredItems = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  const categories: { value: PortfolioCategory; label: string }[] = [
    { value: 'all', label: 'Semua Look 🌸' },
    { value: 'natural', label: 'Wisuda Natural 🍃' },
    { value: 'fresh', label: 'Wisuda Fresh Look 🍊' },
    { value: 'softglam', label: 'Soft Glam ✨' },
    { value: 'korean', label: 'Korean Look 🍓' },
  ];

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent modal trigger
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="portfolio" className="py-20 px-4 md:px-8 bg-brand-cream relative overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 animate-float-slow text-brand-pink pointer-events-none opacity-40">
        <SparkleStar size={40} color="#FFB6C1" />
      </div>
      <div className="absolute bottom-10 right-10 animate-float-reverse pointer-events-none opacity-50">
        <FlowerDoodle size={32} color="#DCC6FF" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-brand-lavender/30 text-brand-brown px-3.5 py-1.5 rounded-full border-cartoon shadow-cartoon-sm text-xs font-bold mb-4"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>GALERI PORTFOLIO</span>
          </motion.div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-brown inline-block relative">
            Inspirasi Cantik Wisudamu ✨
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-pink fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="#FFB6C1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </h2>
          <p className="text-brand-brown-light text-sm md:text-base mt-4 font-medium">
            Ketuk foto untuk melihat detail teknik makeup, deskripsi look, dan inspirasi gaya kebaya yang pas!
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-3 rounded-2xl font-heading font-bold text-sm md:text-base border-cartoon shadow-cartoon-sm transition-all duration-200 cursor-pointer ${
                activeCategory === cat.value
                  ? 'bg-brand-pink text-brand-brown shadow-cartoon -translate-y-0.5'
                  : 'bg-white text-brand-brown hover:bg-brand-pink-light hover:translate-y-[-2px]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedItem(item)}
                className="bg-white p-3 rounded-2xl border-cartoon shadow-cartoon hover:shadow-cartoon-lg hover:translate-y-[-6px] transition-all duration-200 cursor-pointer group relative"
              >
                {/* Image Container with 3:4 Aspect Ratio */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-cartoon bg-brand-cream-light">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category Badge on Top-Left */}
                  <span className="absolute top-2.5 left-2.5 bg-brand-peach text-brand-brown border-cartoon text-xs font-heading font-bold px-2.5 py-1 rounded-lg shadow-cartoon-sm">
                    {item.tag}
                  </span>

                  {/* Like Button on Top-Right */}
                  <button
                    onClick={(e) => handleLike(item.id, e)}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white border-cartoon flex items-center justify-center shadow-cartoon-sm hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        likedItems[item.id]
                          ? 'fill-brand-pink text-brand-pink'
                          : 'text-brand-brown hover:text-brand-pink'
                      }`}
                    />
                  </button>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-brand-brown/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                    <div className="bg-white/95 border-cartoon p-3 rounded-xl text-brand-brown shadow-cartoon-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-heading font-bold text-sm">{item.title}</span>
                        <Eye className="w-4 h-4 text-brand-pink" />
                      </div>
                      <p className="text-[10px] text-brand-brown-light font-medium line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Polaroid Label Area */}
                <div className="pt-3 pb-1 text-center font-heading">
                  <h4 className="font-bold text-brand-brown text-base truncate">{item.title}</h4>
                  <span className="text-xs text-brand-pink-dark font-semibold">
                    {item.category === 'natural' && '🍃 Soft Natural Gloss'}
                    {item.category === 'fresh' && '🍊 Dewy Fresh Glow'}
                    {item.category === 'softglam' && '✨ Luxurious Soft Glam'}
                    {item.category === 'korean' && '🍓 Adorable Korean Pop'}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Portfolio Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-brown/70 backdrop-blur-sm">
            {/* Modal backdrop closer */}
            <div className="absolute inset-0" onClick={() => setSelectedItem(null)} />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-3xl rounded-3xl border-cartoon shadow-cartoon-lg overflow-y-auto max-h-[90vh] relative z-10 grid grid-cols-1 md:grid-cols-2"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white hover:bg-brand-pink-light border-cartoon rounded-full flex items-center justify-center shadow-cartoon-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                <X className="w-5 h-5 text-brand-brown" />
              </button>

              {/* Left: Image Box */}
              <div className="aspect-[3/4] md:aspect-auto md:h-full relative border-b-3 md:border-b-0 border-r-0 md:border-r-3 border-brand-brown bg-brand-cream">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 left-4 bg-brand-peach text-brand-brown border-cartoon text-xs font-heading font-bold px-3 py-1 rounded-lg shadow-cartoon-sm">
                  {selectedItem.tag}
                </span>
              </div>

              {/* Right: Detailed Content */}
              <div className="p-6 md:p-8 flex flex-col justify-center bg-brand-cream">
                <div className="space-y-4">
                  {/* Category Indicator */}
                  <span className="text-xs uppercase tracking-wider font-heading font-bold text-brand-pink flex items-center gap-1">
                    <Sparkles className="w-4 h-4 fill-brand-pink text-brand-pink" />
                    <span>Inspirasi Riasan</span>
                  </span>

                  {/* Title */}
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-brand-brown leading-tight">
                    {selectedItem.title}
                  </h3>

                  {/* Description text */}
                  <p className="text-brand-brown-light text-sm leading-relaxed">
                    {selectedItem.description}
                  </p>

                  {/* Makeup Specs / Features bullet points */}
                  <div className="bg-white border-cartoon p-4 rounded-2xl shadow-cartoon-sm space-y-2 text-xs font-medium text-brand-brown">
                    <p className="font-bold font-heading text-brand-pink text-xs border-b border-brand-brown/10 pb-1">Spesifikasi Teknik:</p>
                    <div className="flex justify-between">
                      <span className="text-brand-brown-light">Ketahanan:</span>
                      <span className="font-semibold">Up to 12 - 16 Jam ⏳</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-brown-light">Skin Finish:</span>
                      <span className="font-semibold">
                        {selectedItem.category === 'natural' && 'Satin Dewy Soft'}
                        {selectedItem.category === 'fresh' && 'Glowy Fresh Hydrated'}
                        {selectedItem.category === 'softglam' && 'Semi-Matte Velvet Contour'}
                        {selectedItem.category === 'korean' && 'Chok-Chok Glass Skin'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-brown-light">Jenis Eyelash:</span>
                      <span className="font-semibold">Premium Soft Silk (Custom)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-brown-light">Tipe Kebaya Cocok:</span>
                      <span className="font-semibold">
                        {selectedItem.category === 'natural' && 'Kebaya Pastel / Brokat Modern'}
                        {selectedItem.category === 'fresh' && 'Kebaya Kutubaru Terang / Floral'}
                        {selectedItem.category === 'softglam' && 'Kebaya Satin Klasik / Bordir Mewah'}
                        {selectedItem.category === 'korean' && 'Kebaya Payet Ringan / Organza'}
                      </span>
                    </div>
                  </div>

                  {/* CTA inside Modal */}
                  <a
                    href={`#booking-form`}
                    onClick={() => {
                      setSelectedItem(null);
                      // Scroll to booking form
                      setTimeout(() => {
                        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="w-full mt-4 py-3 bg-brand-pink hover:bg-[#FFA4B2] text-brand-brown text-center font-heading font-bold rounded-xl border-cartoon shadow-cartoon hover:translate-y-[-2px] active:translate-y-[1px] transition-transform block"
                  >
                    Ingin Look Seperti Ini? Booking!
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
