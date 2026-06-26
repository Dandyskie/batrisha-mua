import React from 'react';
import { SparkleStar, FlowerDoodle } from './Doodles';
import { Instagram, MessageCircle, MapPin, Phone, Clock, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t-3 border-brand-brown pt-16 pb-8 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative floral */}
      <div className="absolute top-10 left-10 animate-spin-slow text-brand-pink/20 pointer-events-none">
        <FlowerDoodle size={64} color="#FFB6C1" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b-2 border-brand-brown/10 relative z-10">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-brand-pink border-cartoon rounded-xl inline-flex shadow-cartoon-sm">
              <SparkleStar size={20} color="#FFF8F0" />
            </span>
            <span className="font-heading text-2xl font-black text-brand-brown tracking-tight">
              Batrisha <span className="text-brand-pink">Make Up</span>
            </span>
          </div>
          <p className="text-brand-brown-light text-sm font-medium leading-relaxed max-w-sm">
            Partner makeup wisuda terpercaya yang siap membantumu tampil paling anggun, cerah, dan fotogenik di salah satu hari terpenting hidupmu. 🎓💖
          </p>
          {/* Social icons */}
          <div className="flex gap-4 pt-2">
            <a
              href="https://instagram.com/batrisha.makeup"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-brand-pink border-cartoon rounded-xl flex items-center justify-center shadow-cartoon-sm hover:translate-y-[-3px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer text-brand-brown"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 stroke-[2.5]" />
            </a>
            <a
              href="https://tiktok.com/@batrisha.makeup"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-brand-lavender border-cartoon rounded-xl flex items-center justify-center shadow-cartoon-sm hover:translate-y-[-3px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer text-brand-brown"
              aria-label="TikTok"
            >
              {/* Custom SVG TikTok or simple icon */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.18 1.13 1.21 2.73 1.92 4.41 2.06v3.81c-1.88-.04-3.71-.62-5.23-1.74-.17-.13-.33-.27-.49-.41v7.62c0 1.93-.61 3.8-1.76 5.3-1.61 2.06-4.22 3.23-6.85 3.14-2.85-.1-5.46-1.83-6.66-4.41C.31 16.92-.12 13.79.52 10.96c.72-3.1 3.11-5.63 6.18-6.42 1.25-.32 2.56-.34 3.84-.1V8.3c-.98-.19-2.02-.1-2.95.27-1.39.55-2.48 1.83-2.8 3.32-.4 1.87.5 3.86 2.19 4.67 1.45.71 3.28.47 4.47-.59.62-.57.97-1.38.97-2.22V.02z" />
              </svg>
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-brand-peach border-cartoon rounded-xl flex items-center justify-center shadow-cartoon-sm hover:translate-y-[-3px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer text-brand-brown"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Studio Address Column */}
        <div className="md:col-span-4 space-y-4 font-medium">
          <h4 className="font-heading font-bold text-lg text-brand-brown">Home Studio Nabila</h4>
          <ul className="space-y-3.5 text-sm text-brand-brown-light">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
              <span>Jl. Cantik Molek No. 12, Senayan, Jakarta Selatan, 12190</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-pink shrink-0" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-brand-pink shrink-0" />
              <span>Sesi Rias: Setiap Hari, Mulai 03.00 Subuh</span>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-3 space-y-4 font-heading">
          <h4 className="text-lg font-bold text-brand-brown">Navigasi Cepat</h4>
          <ul className="space-y-2.5 text-sm font-semibold text-brand-brown-light">
            <li>
              <a href="#hero" className="hover:text-brand-pink transition-colors">Utama</a>
            </li>
            <li>
              <a href="#about" className="hover:text-brand-pink transition-colors">Tentang Nabila</a>
            </li>
            <li>
              <a href="#portfolio" className="hover:text-brand-pink transition-colors">Galeri Portfolio</a>
            </li>
            <li>
              <a href="#services" className="hover:text-brand-pink transition-colors">Paket &amp; Harga</a>
            </li>
            <li>
              <a href="#booking" className="hover:text-brand-pink transition-colors">Booking WhatsApp</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright area */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 font-medium text-xs md:text-sm text-brand-brown-light">
        <p>© 2026 Batrisha Make Up. All rights reserved.</p>
        {/* <p className="flex items-center gap-1">
          Made with <Heart className="w-4 h-4 text-brand-pink fill-brand-pink animate-pulse" /> for all gorgeous graduates.
        </p> */}
      </div>
    </footer>
  );
};
