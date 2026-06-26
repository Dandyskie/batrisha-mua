import { PortfolioItem, ServicePackage, Testimonial, FaqItem, BenefitItem } from '../types';

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Aura Natural Glow',
    category: 'natural',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Makeup tipis namun menutup ketidaksempurnaan dengan sempurna. Menampilkan kecantikan alami wajah Anda tanpa terlihat berlebihan.',
    tag: 'Wisuda Natural'
  },
  {
    id: 'p2',
    title: 'Dewy Peach Fresh Look',
    category: 'fresh',
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Tampilan segar dengan nuansa warna peach dan coral yang cerah. Sangat cocok untuk wisuda pagi hari agar wajah tampak bersinar sepanjang hari.',
    tag: 'Wisuda Fresh Look'
  },
  {
    id: 'p3',
    title: 'Bronze Soft Glam Elegant',
    category: 'softglam',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Sentuhan glamor yang lembut dengan dominasi warna cokelat-emas hangat. Sempurna untuk Anda yang ingin tampil berkelas dan fotogenik.',
    tag: 'Soft Glam'
  },
  {
    id: 'p4',
    title: 'K-Beauty Glass Skin',
    category: 'korean',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Terinspirasi tren makeup Korea Selatan. Wajah terlihat super dewy (glass skin) dengan ombre lips merona alami dan puppy eyeliner manis.',
    tag: 'Korean Look'
  },
  {
    id: 'p5',
    title: 'Soft Rose Romance',
    category: 'natural',
    imageUrl: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Nuansa rose lembut pada kelopak mata dan bibir. Hasil yang sangat feminin, sehat, dan memancarkan keanggunan wisudawati.',
    tag: 'Wisuda Natural'
  },
  {
    id: 'p6',
    title: 'Bright & Radiant Sunshine',
    category: 'fresh',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Teknik makeup yang membuat wajah seketika terlihat berenergi, cerah, dan bebas kusam walau harus mengantre wisuda dari subuh.',
    tag: 'Wisuda Fresh Look'
  },
  {
    id: 'p7',
    title: 'Satin Velvet Classic Glam',
    category: 'softglam',
    imageUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Tampilan semi-matte yang mulus dengan dimensi contour yang tegas namun halus. Sangat anggun berpadu dengan kebaya wisuda klasik.',
    tag: 'Soft Glam'
  },
  {
    id: 'p8',
    title: 'Cherry Blossom Ombre',
    category: 'korean',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Aura gemas ala mahasiswi Seoul dengan bibir gradasi ceri yang plump dan kantung mata aegyo-sal yang manis untuk foto tersenyum.',
    tag: 'Korean Look'
  }
];

export const servicePackages: ServicePackage[] = [
  {
    id: 'pkg-basic',
    name: 'Paket Basic (On-Studio)',
    price: 'Rp 250.000',
    duration: '1.5 Jam',
    facilities: [
      'Makeup Flawless Tahan 12 Jam',
      'Bulu Mata Premium (1 Pasang)',
      'Hairdo Simple atau Hijab Do Standar',
      'Free Retouch Kit Kecil (Bedak tabur + Lipstik kuas)',
      'Dilakukan di Home Studio MUA'
    ],
    colorTheme: 'peach'
  },
  {
    id: 'pkg-standard',
    name: 'Paket Standard (Home Service)',
    price: 'Rp 375.000',
    originalPrice: 'Rp 450.000',
    badge: 'Paling Populer ✨',
    duration: '2 Jam',
    facilities: [
      'Makeup Flawless Premium Tahan 16 Jam',
      'Bulu Mata Double Premium & Custom Layer',
      'Hairdo Modern atau Hijab Do Custom',
      'Face Gems & Glitter Halus (Opsional)',
      'Free Retouch Kit Premium (Sponge, Puff, Lip Lip-cream share in jar)',
      'Home Service (MUA datang ke rumah / kos Anda, S&K berlaku)'
    ],
    isPopular: true,
    colorTheme: 'pink'
  },
  {
    id: 'pkg-premium',
    name: 'Paket Premium (VIP Home Service)',
    price: 'Rp 550.000',
    duration: '2.5 Jam',
    facilities: [
      'Luxury Skincare Prep & Sheet Mask Premium sebelum makeup',
      'Makeup High Definition (HD) dengan Produk High-End',
      'Bulu Mata Premium Ultra-Soft & Custom Desain',
      'Hairdo Custom / Modern / Hijab Do include Hair Accessories Rent',
      'Free Transportasi ke lokasi Anda (maksimal 5 km dari Studio)',
      'Retouch Kit Eksklusif (Kaca mini, Blotting paper, full size lip brush, bedak)',
      'Garansi pengerjaan prioritas utama subuh tanpa terburu-buru'
    ],
    colorTheme: 'lavender'
  }
];

export const benefits: BenefitItem[] = [
  {
    id: 'b1',
    title: 'Makeup Super Tahan Lama',
    description: 'Menggunakan teknik baking & setting spray premium untuk memastikan makeup tetap flawless & anti-luntur hingga 12+ jam meskipun cuaca panas.',
    iconName: 'sparkles',
    color: 'pink'
  },
  {
    id: 'b2',
    title: 'Produk Premium Terpilih',
    description: 'Hanya menggunakan produk kosmetik original dan hipoalergenik yang aman untuk segala jenis kulit termasuk kulit sensitif/berjerawat.',
    iconName: 'brush',
    color: 'lavender'
  },
  {
    id: 'b3',
    title: 'Datang Tepat Waktu (Anti-Ngaret)',
    description: 'Kami sangat menghargai momen wisuda Anda. Kami menjamin kedatangan MUA tepat waktu sesuai jadwal subuh yang telah disepakati bersama.',
    iconName: 'clock',
    color: 'peach'
  },
  {
    id: 'b4',
    title: 'Ramah & Nyaman',
    description: 'Sesi makeup santai seperti mengobrol dengan sahabat sendiri. Anda bebas berdiskusi mengenai referensi gaya makeup yang diinginkan.',
    iconName: 'smile',
    color: 'cream'
  },
  {
    id: 'b5',
    title: 'Berpengalaman Luas',
    description: 'Telah merias ratusan wisudawati dari berbagai universitas ternama dengan tingkat kepuasan ulasan yang sangat tinggi.',
    iconName: 'award',
    color: 'pink'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Amanda Kirana, S.E.',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    campus: 'Lulusan Universitas Indonesia',
    text: 'Sumpah suka banget sama hasilnya! Aku ambil Paket Standard dan minta Korean Look. Wajahku keliatan dewy tapi anehnya ga berminyak seharian walau pas wisuda panas banget. Kakaknya juga super ramah dan dateng jam 4 subuh on-time!',
    rating: 5,
    date: '2 minggu yang lalu'
  },
  {
    id: 't2',
    name: 'Siti Nurhaliza, S.Hum.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200&h=200',
    campus: 'Lulusan Universitas Padjadjaran',
    text: 'Pertama kali nyoba MUA yang dengerin banget maunya aku. Aku request wisuda natural karena ga biasa makeup tebal, dan hasilnya beneran flawless natural banget tapi pas difoto keliatan pangling. Hijab do-nya juga rapi banget ga pusing kepalanya!',
    rating: 5,
    date: '1 bulan yang lalu'
  },
  {
    id: 't3',
    name: 'Regina Stefany, S.T.',
    avatarUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200&h=200',
    campus: 'Lulusan Institut Teknologi Bandung',
    text: 'Paket Premium worth every penny! Skincare prep-nya juara, muka langsung lembap jadi makeup nempel seharian tanpa crack di smile lines. Bulu matanya ga gatel sama sekali ringan pol. Pokoknya sangat direkomendasikan buat wisudaan kalian!',
    rating: 5,
    date: '3 minggu yang lalu'
  }
];

export const faqs: FaqItem[] = [
  {
    id: 'f1',
    question: 'Apakah bisa layanan Home Service (MUA datang ke rumah)?',
    answer: 'Bisa banget! Kami menyediakan layanan Home Service untuk area Jabodetabek untuk Paket Standard dan Premium. Biaya transportasi gratis untuk radius di bawah 5km dari studio kami, dan biaya ramah kantong untuk di luar radius tersebut.'
  },
  {
    id: 'f2',
    question: 'Berapa hari sebelumnya saya harus melakukan booking?',
    answer: 'Sangat disarankan melakukan booking 1 hingga 2 bulan sebelum hari-H wisuda Anda, karena kuota slot subuh di musim wisuda universitas besar biasanya terisi sangat cepat.'
  },
  {
    id: 'f3',
    question: 'Apakah bisa melakukan booking untuk kelompok / group?',
    answer: 'Tentu saja bisa! Kami menerima paket grup wisuda (misal: Anda bersama 3-5 teman kosan). Booking grup akan mendapatkan potongan harga khusus dan kami akan membawa asisten MUA profesional tambahan agar pengerjaan selesai tepat waktu.'
  },
  {
    id: 'f4',
    question: 'Apakah kosmetik yang digunakan halal dan aman kulit sensitif?',
    answer: 'Semua kosmetik yang kami gunakan dijamin 100% original, memiliki sertifikasi BPOM/Halal, dan kami mengurasi produk yang non-comedogenic serta hypoallergenic agar aman bagi kulit sensitif atau berjerawat.'
  },
  {
    id: 'f5',
    question: 'Bagaimana cara melakukan pembayaran dan booking slot?',
    answer: 'Anda bisa mengunci slot tanggal wisuda Anda dengan membayar DP (Down Payment) sebesar 50% setelah berdiskusi melalui WhatsApp. Pelunasan dapat dilakukan pada hari-H setelah selesai dirias.'
  }
];
