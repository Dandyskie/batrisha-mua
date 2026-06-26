import React from 'react';
import { motion } from 'motion/react';
import { ChibiMascot, FlowerDoodle, SparkleStar } from './Doodles';
import { CheckCircle, Heart, Star, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 md:px-8 bg-white relative overflow-hidden">
      {/* Decorative Doodles */}
      <div className="absolute top-10 right-10 animate-float-slow text-brand-pink pointer-events-none opacity-60">
        <FlowerDoodle size={40} color="#FFDAB9" />
      </div>
      <div className="absolute bottom-10 left-10 animate-float-reverse text-brand-lavender pointer-events-none opacity-60">
        <FlowerDoodle size={36} color="#DCC6FF" />
      </div>
      <div className="absolute top-1/2 left-4 animate-float-medium pointer-events-none opacity-40">
        <SparkleStar size={24} color="#FFB6C1" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-brown inline-block relative">
            Kenalan Sama Owner Yuk! 💕
            <svg className="absolute -bottom-2 left-0 w-full h-2 text-brand-pink fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="#FFB6C1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </h2>
          <p className="text-brand-brown-light text-sm md:text-base mt-4 font-medium">
            Cerita di balik lahirnya Batrisha Make Up & dedikasi penuh kami untuk hari bahagia kelulusanmu!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Mascot/Graphic Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
              className="bg-brand-cream border-cartoon shadow-cartoon p-6 sm:p-8 rounded-3xl relative flex flex-col items-center justify-center w-full max-w-[300px] sm:max-w-[340px]"
            >
              {/* Floating elements */}
              <div className="absolute -top-6 -left-6 rotate-[-12deg] bg-brand-peach border-cartoon px-4 py-1.5 rounded-full text-xs font-bold shadow-cartoon-sm flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-brand-pink text-brand-pink animate-pulse" />
                <span>Founder Batrisha Make Up</span>
              </div>

              {/* SVG Chibi Mascot */}
              <div className="bg-white rounded-2xl border-cartoon p-2 shadow-inner mb-4">
                <ChibiMascot size={150} />
              </div>

              {/* Caption */}
              <div className="text-center font-heading space-y-1">
                <p className="text-lg font-bold text-brand-brown">Mascot Chibi Batrisha🌸</p>
                <p className="text-xs text-brand-brown-light">Friendly, Cute & Professional</p>
              </div>

              {/* Absolute Star decoration */}
              <div className="absolute -bottom-4 -right-4 animate-float-slow">
                <SparkleStar size={32} color="#DCC6FF" />
              </div>
            </motion.div>
          </div>

          {/* About Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <span className="font-heading font-bold text-brand-pink text-lg tracking-wider block">BATRISHA MAKE UP STORY</span>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-brand-brown leading-tight">
                Berawal dari Hobi Menggambar & Rias Teman Kosan Pas Kuliah 🎨
              </h3>
              <p className="text-brand-brown-light text-sm md:text-base leading-relaxed">
                Halo cantikk! Aku <strong>Nabila</strong>, founder sekaligus Lead MUA di Batrisha Make Up. Perjalananku dimulai di tahun 2022 saat iseng merias teman-teman seangkatanku yang mau wisuda di kosan. Berawal dari rasa senang melihat senyum percaya diri mereka saat bercermin, aku memutuskan mendalami sertifikasi MUA profesional secara formal.
              </p>
              <p className="text-brand-brown-light text-sm md:text-base leading-relaxed">
                Bagiku, makeup wisuda bukan tentang mengubah wajahmu menjadi orang lain atau menjadikannya tebal seperti topeng. Sebaliknya, tujuan utamaku adalah <strong>menonjolkan kecantikan alami terbaikmu</strong> dengan sentuhan segar, awet, dan nyaman di kulit, sehingga kamu bisa melangkah ke podium dengan penuh kebanggaan!
              </p>
            </motion.div>

            {/* Core Advantages List */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-brand-brown/10"
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-brand-brown text-sm md:text-base">Customized Skin Prep</h4>
                  <p className="text-xs text-brand-brown-light">Skincare disesuaikan jenis kulitmu agar makeup menempel maksimal.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-brand-brown text-sm md:text-base">Higienitas Terjamin</h4>
                  <p className="text-xs text-brand-brown-light">Sponge, brush, dan tools dibersihkan & disteril setiap setelah klien.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-brand-brown text-sm md:text-base">Color Correcting Expert</h4>
                  <p className="text-xs text-brand-brown-light">Meredakan kemerahan / dark spot tanpa membuat wajah terlihat abu-abu.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading font-bold text-brand-brown text-sm md:text-base">Mendengarkan Request</h4>
                  <p className="text-xs text-brand-brown-light">Kamu berhak minta revisi alis/eyeliner sebelum disemprot setting spray!</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
