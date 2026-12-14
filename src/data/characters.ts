import { CharacterId, CharacterProfile } from '../types';

export const HERO_ILLUSTRATION = {
  src: '/src/assets/images/hero_sahabat_sekolah_1796738209023.jpg',
  alt: 'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito mengenakan seragam SMP putih-biru di halaman sekolah yang asri dan ramah anak',
};

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'alya',
    name: 'Alya',
    tagline: 'Siswi ceria dan ramah',
    role: 'Pemandu Beranda & Ruang Video',
    personality:
      'Selalu menyambut teman baru dengan senyum hangat, aktif menghidupkan suasana kelas, dan percaya bahwa sapaan sederhana bisa membuat hari teman lebih baik.',
    uniformDetail: 'Seragam SMP putih-biru dongker dengan jepit rambut merah muda pastel',
    quote:
      'Menyapa teman di pagi hari itu hal kecil, tapi bisa bikin suasana sekolah terasa jauh lebih hangat!',
    favoriteSections: ['beranda', 'video'],
    tone: 'pink',
    imageSrc: '/src/assets/images/karakter_alya_1796738247747.jpg',
    imageAlt: 'Ilustrasi karakter Alya, siswi SMP ceria dan ramah berseragam putih-biru melambaikan tangan',
    theme: {
      surface: 'bg-[#FFEBF0]',
      surfaceSoft: 'bg-[#FFF5F7]',
      border: 'border-[#FBCFE8]',
      accent: 'text-[#BE185D]',
      accentText: 'text-[#9D174D]',
      buttonBg: 'bg-[#DB2777]',
      buttonHover: 'hover:bg-[#BE185D]',
    },
  },
  {
    id: 'raka',
    name: 'Raka',
    tagline: 'Siswa kritis dan suka bertanya',
    role: 'Pemandu Ruang Belajar & Kuis Ceria',
    personality:
      'Gemar membaca, mencatat hal-hal penting, dan mengajak teman berdiskusi untuk memahami hak anak serta cara menghadapi perundungan dengan bijak.',
    uniformDetail: 'Seragam SMP putih-biru dongker, berkacamata bulat, dan membawa buku catatan',
    quote:
      'Kalau ragu mana perilaku bercanda dan mana perundungan, yuk kita pelajari ciri-cirinya bersama!',
    favoriteSections: ['belajar', 'kuis'],
    tone: 'blue',
    imageSrc: '/src/assets/images/karakter_raka_1796738212030.jpg',
    imageAlt: 'Ilustrasi karakter Raka, siswa SMP berkacamata yang kritis membawa buku catatan',
    theme: {
      surface: 'bg-[#EBF4FF]',
      surfaceSoft: 'bg-[#F5F9FF]',
      border: 'border-[#BFDBFE]',
      accent: 'text-[#1D4ED8]',
      accentText: 'text-[#1E40AF]',
      buttonBg: 'bg-[#2563EB]',
      buttonHover: 'hover:bg-[#1D4ED8]',
    },
  },
  {
    id: 'nisa',
    name: 'Nisa',
    tagline: 'Siswi peduli dan suka menolong',
    role: 'Pemandu Tentang Kami & Aksi Sahabat',
    personality:
      'Peka terhadap perasaan teman di sekitar, siap mendengarkan tanpa menghakimi, dan menjadi penggerak aksi saling menjaga di lingkungan sekolah.',
    uniformDetail: 'Seragam SMP putih-biru dongker berlengan panjang dengan jilbab putih rapi',
    quote:
      'Tidak ada teman yang seharusnya merasa sendirian di sekolah. Satu langkah peduli bisa sangat berarti.',
    favoriteSections: ['tentang', 'aksi', 'profil'],
    tone: 'green',
    imageSrc: '/src/assets/images/karakter_nisa_1796738210806.jpg',
    imageAlt: 'Ilustrasi karakter Nisa, siswi SMP berjilbab putih yang peduli sambil memeluk buku',
    theme: {
      surface: 'bg-[#E8F8EF]',
      surfaceSoft: 'bg-[#F3FCF7]',
      border: 'border-[#A7F3D0]',
      accent: 'text-[#047857]',
      accentText: 'text-[#065F46]',
      buttonBg: 'bg-[#059669]',
      buttonHover: 'hover:bg-[#047857]',
    },
  },
  {
    id: 'dito',
    name: 'Dito',
    tagline: 'Siswa kreatif dan suka bermain',
    role: 'Pemandu Ruang Bermain & Tantangan Seru',
    personality:
      'Penuh ide kreatif, suka menggambar dan merancang permainan edukatif, serta mengajak teman belajar empati lewat aktivitas yang seru dan menyenangkan.',
    uniformDetail: 'Seragam SMP putih-biru dongker dengan buku sketsa dan pensil warna',
    quote:
      'Belajar membangun sekolah ramah anak paling seru kalau dicoba langsung lewat permainan dan karya kreatif!',
    favoriteSections: ['bermain', 'kuis'],
    tone: 'purple',
    imageSrc: '/src/assets/images/karakter_dito_1796738490409.jpg',
    imageAlt: 'Ilustrasi karakter Dito, siswa SMP kreatif membawa buku sketsa dan pensil warna',
    theme: {
      surface: 'bg-[#F3ECFF]',
      surfaceSoft: 'bg-[#F9F6FF]',
      border: 'border-[#DDD6FE]',
      accent: 'text-[#6D28D9]',
      accentText: 'text-[#5B21B6]',
      buttonBg: 'bg-[#7C3AED]',
      buttonHover: 'hover:bg-[#6D28D9]',
    },
  },
];

export const CHARACTER_MAP: Record<CharacterId, CharacterProfile> = {
  alya: CHARACTERS[0],
  raka: CHARACTERS[1],
  nisa: CHARACTERS[2],
  dito: CHARACTERS[3],
};
