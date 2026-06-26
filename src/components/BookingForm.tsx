import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { servicePackages } from '../data/portfolioData';
import { SparkleStar, FlowerDoodle, LipstickDoodle, RibbonDoodle } from './Doodles';
import { Send, Calendar, Clock, MapPin, User, FileText, CheckCircle } from 'lucide-react';

interface BookingFormProps {
  selectedPackageId: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({ selectedPackageId }) => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '04:00',
    packageId: 'pkg-standard',
    style: 'Korean Look',
    locationType: 'home-service',
    address: '',
    notes: ''
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Sync package selection from services section
  useEffect(() => {
    if (selectedPackageId) {
      setFormData(prev => ({
        ...prev,
        packageId: selectedPackageId
      }));
    }
  }, [selectedPackageId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Find selected package details
    const selectedPkg = servicePackages.find(p => p.id === formData.packageId);
    const packageName = selectedPkg ? selectedPkg.name : formData.packageId;
    const packagePrice = selectedPkg ? selectedPkg.price : '';

    // Create the message template
    const message = `Halo Kak Nabila! ✨🌸\n\n` +
      `Saya ingin booking slot makeup wisuda dengan detail berikut:\n\n` +
      `📝 *Data Diri:*\n` +
      `• *Nama Lengkap:* ${formData.name}\n` +
      `• *Tanggal Wisuda:* ${formData.date}\n` +
      `• *Jam Mulai Rias:* ${formData.time} WIB\n\n` +
      `💄 *Pilihan Layanan:*\n` +
      `• *Paket:* ${packageName} (${packagePrice})\n` +
      `• *Gaya Riasan:* ${formData.style}\n` +
      `• *Layanan:* ${formData.locationType === 'home-service' ? '🚚 Home Service (MUA ke lokasi)' : '🏠 On-Studio (Datang ke studio MUA)'}\n` +
      (formData.locationType === 'home-service' && formData.address ? `• *Alamat Lengkap:* ${formData.address}\n` : '') +
      `• *Catatan Tambahan:* ${formData.notes ? formData.notes : 'Tidak ada'}\n\n` +
      `Apakah slot tersebut masih tersedia kak? Terima kasih! 🥰🎓`;

    // Encode URL for WhatsApp
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;

    // Trigger success state and open link
    setBookingSuccess(true);
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setBookingSuccess(false);
    }, 1500);
  };

  return (
    <section id="booking" className="py-20 px-4 md:px-8 bg-brand-cream relative overflow-hidden">
      {/* Background doodles */}
      <div className="absolute top-20 left-10 md:left-20 animate-float-slow text-brand-pink pointer-events-none opacity-50">
        <LipstickDoodle size={48} />
      </div>
      <div className="absolute top-1/3 right-10 animate-float-reverse text-brand-lavender pointer-events-none opacity-50">
        <SparkleStar size={40} color="#DCC6FF" />
      </div>
      <div className="absolute bottom-20 left-12 animate-float-medium text-brand-peach pointer-events-none opacity-50">
        <RibbonDoodle size={44} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main CTA Banner style Box */}
        <div className="bg-brand-pink/20 rounded-3xl p-6 md:p-10 border-cartoon shadow-cartoon mb-12 text-center relative overflow-hidden">
          {/* Decorative Flowers */}
          <div className="absolute top-4 right-4 animate-spin-slow text-brand-pink/40 pointer-events-none">
            <FlowerDoodle size={48} color="#FFB6C1" />
          </div>
          <div className="absolute bottom-4 left-4 animate-float-slow text-brand-peach/40 pointer-events-none">
            <FlowerDoodle size={40} color="#FFDAB9" />
          </div>

          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-brown leading-tight">
            Siap Tampil Cantik di Hari Wisudamu? ✨
          </h2>
          <p className="text-brand-brown-light text-base md:text-lg font-medium mt-3 max-w-xl mx-auto leading-relaxed">
            Yuk booking slot subuhmu sekarang juga! Isi formulir interaktif di bawah, dan langsung diskusikan tanggal dengan Nabila via WhatsApp.
          </p>
        </div>

        {/* Interactive Booking Card */}
        <div className="bg-white border-cartoon shadow-cartoon-lg rounded-3xl p-6 md:p-10">
          <div className="pb-6 border-b border-brand-brown/10 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="font-heading">
              <h3 className="text-xl md:text-2xl font-bold text-brand-brown">Formulir Booking Slot MUA</h3>
              <p className="text-xs text-brand-brown-light mt-1 font-semibold">Gunakan form ini untuk membuat draf chat pemesanan otomatis</p>
            </div>
            <div className="flex items-center gap-1.5 bg-brand-lavender/30 text-brand-brown border-cartoon px-3.5 py-1.5 rounded-full text-xs font-bold self-start md:self-auto">
              <CheckCircle className="w-4 h-4 text-brand-pink animate-pulse" />
              <span>Response WhatsApp &lt; 15 Menit</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-brand-brown flex items-center gap-2">
                  <User className="w-4 h-4 text-brand-pink" />
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Contoh: Amanda Kirana, S.E."
                  className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all placeholder:text-brand-brown/30"
                />
              </div>

              {/* Graduation Date */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-brand-brown flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-pink" />
                  Tanggal Wisuda
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all cursor-pointer"
                />
              </div>

              {/* Session Time */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-brand-brown flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-pink" />
                  Jam Mulai Rias (Subuh)
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all cursor-pointer"
                >
                  <option value="03:00">03:00 WIB (Sangat direkomendasikan wisuda pagi)</option>
                  <option value="03:30">03:30 WIB</option>
                  <option value="04:00">04:00 WIB</option>
                  <option value="04:30">04:30 WIB</option>
                  <option value="05:00">05:00 WIB</option>
                  <option value="05:30">05:30 WIB</option>
                  <option value="06:00">06:00 WIB</option>
                </select>
              </div>

              {/* Package Select */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-brand-brown flex items-center gap-2">
                  <FileText className="w-4 h-4 text-brand-pink" />
                  Pilihan Paket
                </label>
                <select
                  name="packageId"
                  value={formData.packageId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all cursor-pointer"
                >
                  {servicePackages.map(p => (
                    <option key={p.id} value={p.id}>{p.name} - {p.price}</option>
                  ))}
                </select>
              </div>

              {/* Makeup Style */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-brand-brown flex items-center gap-2">
                  <LipstickDoodle size={18} className="text-brand-pink inline" />
                  Gaya Riasan (Look)
                </label>
                <select
                  name="style"
                  value={formData.style}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all cursor-pointer"
                >
                  <option value="Wisuda Natural">Wisuda Natural 🍃</option>
                  <option value="Wisuda Fresh Look">Wisuda Fresh Look 🍊</option>
                  <option value="Soft Glam">Soft Glam ✨</option>
                  <option value="Korean Look">Korean Look 🍓</option>
                  <option value="Belum Tahu / Diskusi dengan Nabila">Belum Tahu / Diskusi saja 🤔</option>
                </select>
              </div>

              {/* Location Type */}
              <div className="space-y-2">
                <label className="font-heading font-bold text-sm text-brand-brown flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-pink" />
                  Lokasi Riasan
                </label>
                <select
                  name="locationType"
                  value={formData.locationType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all cursor-pointer"
                >
                  <option value="home-service">Home Service (MUA datang ke tempat Anda) 🚚</option>
                  <option value="on-studio">On-Studio (Datang ke studio kami) 🏠</option>
                </select>
              </div>
            </div>

            {/* Address (conditional for home service) */}
            {formData.locationType === 'home-service' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <label className="font-heading font-bold text-sm text-brand-brown flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-pink" />
                  Alamat Lengkap Rumah / Kosan
                </label>
                <textarea
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Masukkan jalan, nomor rumah, nama kos, kecamatan, dan detail lokasi penting..."
                  rows={3}
                  className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all placeholder:text-brand-brown/30 resize-none"
                />
              </motion.div>
            )}

            {/* Special Request Notes */}
            <div className="space-y-2">
              <label className="font-heading font-bold text-sm text-brand-brown">
                Catatan Khusus / Permintaan Riasan (Opsional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Misal: 'Kulit wajah tipe kering acne-prone', 'Minta kerudung model lilit leher', 'Ingin bawa lipstik sendiri', dll."
                rows={3}
                className="w-full px-4 py-3 border-cartoon rounded-xl font-medium text-brand-brown bg-brand-cream/30 focus:bg-white focus:ring-2 focus:ring-brand-pink focus:outline-none transition-all placeholder:text-brand-brown/30 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-brand-pink hover:bg-[#FFA4B2] text-brand-brown font-heading font-bold text-lg rounded-2xl border-cartoon shadow-cartoon hover:translate-y-[-4px] active:translate-y-[2px] active:shadow-cartoon-sm transition-all flex items-center justify-center gap-3 cursor-pointer group"
              >
                {bookingSuccess ? (
                  <>
                    <CheckCircle className="w-6 h-6 text-emerald-700 animate-bounce" />
                    Membuka WhatsApp Nabila... 💖
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Kirim Formulir Pemesanan ke WhatsApp!
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
