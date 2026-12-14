import { CharacterId, PastelTone } from '../types';

export type AboutGoalIconName =
  | 'shield-check'
  | 'shield-ban'
  | 'heart-handshake'
  | 'users'
  | 'sparkles';

export type AboutPrincipleIconName =
  | 'scale'
  | 'compass'
  | 'sprout'
  | 'message-square-heart'
  | 'umbrella'
  | 'hand-helping';

export interface AboutGoalItem {
  id: string;
  order: number;
  title: string;
  description: string;
  tone: PastelTone;
  iconName: AboutGoalIconName;
}

export interface AboutPrincipleItem {
  id: string;
  order: number;
  title: string;
  description: string;
  example: string;
  tone: PastelTone;
  iconName: AboutPrincipleIconName;
}

export interface StudentRoleAction {
  characterId: CharacterId;
  action: string;
  example: string;
  encouragement: string;
}

export const ABOUT_HERO = {
  kicker: 'Tentang Kami · Sahabat Sekolah',
  title: 'MENGENAL SEKOLAH RAMAH ANAK',
  description:
    'Sekolah bukan hanya tempat untuk belajar, tetapi juga tempat untuk tumbuh, berteman, berkarya, dan merasa aman. Yuk, kenali bagaimana kita bisa menciptakan sekolah yang ramah untuk semua!',
  imageSrc: '/src/assets/images/tentang_hero_interaksi_1796744213661.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito berseragam SMP Indonesia berinteraksi bahagia di lingkungan sekolah',
  caption:
    'Alya, Raka, Nisa, dan Dito berbagi cerita, catatan, dan karya bersama di lingkungan sekolah yang ramah.',
};

export const ABOUT_DEFINITION = {
  kicker: 'Pengertian Dasar · Hak & Perlindungan Siswa',
  title: 'Apa Itu Sekolah Ramah Anak?',
  explanation:
    'Sekolah Ramah Anak merupakan satuan pendidikan yang mengutamakan pemenuhan hak dan perlindungan anak selama berada di lingkungan sekolah. Sekolah menciptakan suasana belajar yang aman, nyaman, inklusif, sehat, dan bebas dari kekerasan serta diskriminasi.',
  highlights: [
    'Aman dan bebas kekerasan',
    'Inklusif bagi semua siswa',
    'Menghargai suara dan hak anak',
  ],
  imageSrc: '/src/assets/images/tentang_suasana_sekolah_1796744221405.jpg',
  imageAlt:
    'Ilustrasi suasana sekolah SMP Indonesia yang menyenangkan, siswa dan guru saling menyapa hangat serta merawat taman sekolah bersama',
};

export const ABOUT_GOALS: AboutGoalItem[] = [
  {
    id: 'aman-nyaman',
    order: 1,
    title: 'Menciptakan lingkungan sekolah yang aman dan nyaman',
    description:
      'Menghadirkan ruang kelas, halaman, dan fasilitas sekolah yang bersih, terawat, serta membuat setiap siswa betah belajar.',
    tone: 'green',
    iconName: 'shield-check',
  },
  {
    id: 'melindungi-siswa',
    order: 2,
    title: 'Melindungi siswa dari kekerasan, perundungan, dan diskriminasi',
    description:
      'Memastikan tidak ada ejekan yang melukai, pengucilan, maupun kekerasan fisik, verbal, dan digital di sekolah.',
    tone: 'pink',
    iconName: 'shield-ban',
  },
  {
    id: 'menghargai-hak',
    order: 3,
    title: 'Menghargai hak, pendapat, serta perbedaan setiap siswa',
    description:
      'Memberi ruang yang setara agar setiap siswa berani menyuarakan ide dan merasa diterima apa adanya.',
    tone: 'blue',
    iconName: 'heart-handshake',
  },
  {
    id: 'hubungan-positif',
    order: 4,
    title: 'Membangun hubungan yang positif antara siswa, guru, dan warga sekolah',
    description:
      'Menumbuhkan komunikasi yang hangat, saling percaya, dan kerja sama yang baik di seluruh lingkungan sekolah.',
    tone: 'yellow',
    iconName: 'users',
  },
  {
    id: 'potensi-karakter',
    order: 5,
    title: 'Mendukung perkembangan potensi, kreativitas, dan karakter siswa',
    description:
      'Mendorong siswa SMP berani mencoba hal baru, mengasah bakat, dan tumbuh menjadi pribadi yang berempati.',
    tone: 'purple',
    iconName: 'sparkles',
  },
];

export const ABOUT_PRINCIPLES: AboutPrincipleItem[] = [
  {
    id: 'nondiskriminasi',
    order: 1,
    title: 'Nondiskriminasi',
    description:
      'Semua siswa diperlakukan secara adil tanpa membedakan latar belakang.',
    example: 'Setiap siswa punya kesempatan sama untuk menjadi ketua kelompok atau ikut ekstrakurikuler.',
    tone: 'pink',
    iconName: 'scale',
  },
  {
    id: 'kepentingan-terbaik',
    order: 2,
    title: 'Kepentingan Terbaik bagi Anak',
    description:
      'Setiap keputusan memperhatikan keselamatan dan kebutuhan siswa.',
    example: 'Aturan kelas dan kegiatan sekolah dirancang untuk menjaga keamanan serta kenyamanan belajar.',
    tone: 'blue',
    iconName: 'compass',
  },
  {
    id: 'hak-hidup-perkembangan',
    order: 3,
    title: 'Hak Hidup, Kelangsungan Hidup, dan Perkembangan',
    description:
      'Setiap siswa memperoleh kesempatan untuk tumbuh dan berkembang.',
    example: 'Sekolah menyediakan waktu istirahat yang sehat, ruang berkarya, serta dukungan belajar yang ramah.',
    tone: 'green',
    iconName: 'sprout',
  },
  {
    id: 'penghargaan-pendapat',
    order: 4,
    title: 'Penghargaan terhadap Pendapat Anak',
    description:
      'Siswa diberi kesempatan menyampaikan pendapat dan berpartisipasi.',
    example: 'Usulan siswa didengarkan saat menyusun kesepakatan kelas atau merencanakan kegiatan sekolah.',
    tone: 'yellow',
    iconName: 'message-square-heart',
  },
  {
    id: 'perlindungan',
    order: 5,
    title: 'Perlindungan',
    description:
      'Siswa mendapatkan perlindungan dari kekerasan, perundungan, dan perlakuan yang merugikan.',
    example: 'Ada guru BK dan wali kelas yang siap mendengarkan serta membantu secara aman ketika ada masalah.',
    tone: 'purple',
    iconName: 'umbrella',
  },
  {
    id: 'partisipasi',
    order: 6,
    title: 'Partisipasi',
    description:
      'Siswa dilibatkan dalam menciptakan lingkungan sekolah yang positif.',
    example: 'Siswa aktif menjaga kebersihan kelas, menyambut murid baru, dan mengampanyekan sikap anti-perundungan.',
    tone: 'green',
    iconName: 'hand-helping',
  },
];

export const ABOUT_STUDENT_ROLES: StudentRoleAction[] = [
  {
    characterId: 'alya',
    action: 'Menghargai teman dan tidak membeda-bedakan.',
    example: 'Menyapa semua teman dengan ramah dan mengajak teman yang berbeda hobi ikut berdiskusi.',
    encouragement: 'Keren! Alya senang kamu mau berteman tanpa membeda-bedakan siapa pun.',
  },
  {
    characterId: 'raka',
    action: 'Berani menyampaikan pendapat dengan sopan.',
    example: 'Mengangkat tangan saat diskusi dan menyampaikan saran dengan bahasa yang santun.',
    encouragement: 'Mantap! Raka setuju—suara yang jujur dan sopan bikin kelas makin terbuka.',
  },
  {
    characterId: 'nisa',
    action: 'Peduli dan membantu teman yang membutuhkan.',
    example: 'Menemani teman yang sedang sedih, meminjamkan catatan, atau membantu membawa barang.',
    encouragement: 'Hangat sekali! Nisa percaya kepedulian kecilmu bisa menguatkan hari teman.',
  },
  {
    characterId: 'dito',
    action: 'Menjaga kebersihan dan kenyamanan lingkungan sekolah.',
    example: 'Membuang sampah pada tempatnya, merapikan kursi, dan merawat tanaman kelas bersama.',
    encouragement: 'Asyik! Dito makin semangat berkarya di kelas yang bersih dan nyaman.',
  },
];

export const ABOUT_CLOSING_CTA = {
  title: 'SEKOLAH RAMAH ANAK DIMULAI DARI KITA!',
  description:
    'Setiap siswa memiliki peran untuk menciptakan lingkungan sekolah yang aman, nyaman, dan menyenangkan. Mari saling menghargai, peduli, dan menjadi sahabat bagi semua!',
  primaryButtonLabel: 'Jelajahi Materi',
};
