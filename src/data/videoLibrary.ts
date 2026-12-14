import { CharacterId, PastelTone } from '../types';

export type VideoCategoryId =
  | 'sekolah-ramah-anak'
  | 'stop-perundungan'
  | 'toleransi-perbedaan'
  | 'persahabatan-kepedulian'
  | 'konflik-damai'
  | 'hak-perlindungan-anak';

export interface VideoCategory {
  id: VideoCategoryId;
  order: number;
  label: string;
  shortLabel: string;
  tone: PastelTone;
}

export interface EducationalVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  source?: string;
  categoryId: VideoCategoryId;
  categoryLabel: string;
  description: string;
  takeaway: string;
  youtubeUrl: string;
  embedUrl: string;
  guideId: CharacterId;
  thumbnailSrc: string;
  thumbnailAlt: string;
  isRecommended?: boolean;
  recommendedLabel?: string;
}

export const VIDEO_SPACE_HERO = {
  kicker: 'Media Video Edukasi SMP · Integrasi YouTube Embed',
  title: 'RUANG VIDEO',
  slogan: 'Belajar Lebih Seru Lewat Video!',
  description:
    'Yuk, temukan berbagai pengetahuan dan pesan positif melalui video edukasi yang menarik. Tonton videonya, pahami pesannya, dan terapkan dalam kehidupan sehari-hari!',
  imageSrc: '/src/assets/images/ruang_video_hero_1796773315176.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito mengenakan seragam SMP Indonesia sedang menonton video edukasi bersama di kelas',
  caption:
    'Alya, Raka, Nisa, dan Dito menyimak video edukasi bersama sambil mencatat pesan positifnya.',
};

export const VIDEO_EDUCATIONAL_BANNER = {
  kicker: 'Pesan Edukatif · Dari Tontonan Menjadi Kebiasaan Baik',
  title: 'JANGAN HANYA MENONTON, TAPI JUGA TERAPKAN!',
  message:
    'Setiap video memiliki pelajaran yang bisa kita ambil. Mari jadikan pengetahuan sebagai langkah kecil untuk menciptakan lingkungan sekolah yang lebih baik.',
  imageSrc: '/src/assets/images/ruang_video_diskusi_1796773318780.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito berdiskusi dengan ceria setelah menonton video edukasi',
  caption:
    'Setelah menonton, Alya, Raka, Nisa, dan Dito saling berbagi pelajaran yang bisa langsung dipraktikkan di kelas.',
};

export const VIDEO_CATEGORIES: VideoCategory[] = [
  {
    id: 'sekolah-ramah-anak',
    order: 1,
    label: 'Sekolah Ramah Anak',
    shortLabel: 'Sekolah Ramah Anak',
    tone: 'green',
  },
  {
    id: 'stop-perundungan',
    order: 2,
    label: 'Stop Perundungan (Bullying)',
    shortLabel: 'Stop Perundungan',
    tone: 'pink',
  },
  {
    id: 'toleransi-perbedaan',
    order: 3,
    label: 'Toleransi dan Menghargai Perbedaan',
    shortLabel: 'Toleransi',
    tone: 'blue',
  },
  {
    id: 'persahabatan-kepedulian',
    order: 4,
    label: 'Persahabatan dan Kepedulian',
    shortLabel: 'Persahabatan',
    tone: 'yellow',
  },
  {
    id: 'konflik-damai',
    order: 5,
    label: 'Menyelesaikan Konflik dengan Damai',
    shortLabel: 'Konflik Damai',
    tone: 'purple',
  },
  {
    id: 'hak-perlindungan-anak',
    order: 6,
    label: 'Hak dan Perlindungan Anak',
    shortLabel: 'Hak Anak',
    tone: 'blue',
  },
];

export const VIDEO_CATEGORY_MAP: Record<VideoCategoryId, VideoCategory> =
  VIDEO_CATEGORIES.reduce((acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  }, {} as Record<VideoCategoryId, VideoCategory>);

/**
 * Daftar statis permanen 6 video edukasi YouTube Sahabat Sekolah.
 * Setiap kartu terhubung langsung ke ID video, URL YouTube, dan URL Embed masing-masing.
 */
export const VIDEO_CATALOG: EducationalVideoItem[] = [
  {
    id: 'vid-sekolah-ramah-anak',
    youtubeId: 'qDvVYd51qyM',
    title: 'Wujudkan Sekolah Ramah Anak Dimulai dari Kelas Kita',
    categoryId: 'sekolah-ramah-anak',
    categoryLabel: 'Sekolah Ramah Anak',
    description:
      'Mengenalkan kebiasaan sederhana untuk menjaga kenyamanan, kebersihan, dan rasa aman di ruang belajar SMP bersama seluruh warga sekolah.',
    takeaway:
      'Lingkungan sekolah yang aman, bersih, dan nyaman selalu berawal dari kebiasaan baik yang kita jaga bersama di kelas.',
    youtubeUrl: 'https://www.youtube.com/watch?v=qDvVYd51qyM',
    embedUrl: 'https://www.youtube.com/embed/qDvVYd51qyM',
    guideId: 'alya',
    thumbnailSrc: '/src/assets/images/ilustrasi_sekolah_ramah_anak_1796741201358.jpg',
    thumbnailAlt:
      'Ilustrasi suasana sekolah SMP yang bersih, hijau, aman, dan ramah anak',
    isRecommended: true,
    recommendedLabel: 'Menjaga lingkungan sekolah',
  },
  {
    id: 'vid-stop-perundungan',
    youtubeId: 'a5uucUirD8c',
    title: 'Bersama Atasi Perundungan: Reda yang Meredakan',
    categoryId: 'stop-perundungan',
    categoryLabel: 'Stop Perundungan (Bullying)',
    description:
      'Mengajak siswa memahami pentingnya mencegah perundungan, menunjukkan kepedulian terhadap teman, dan menciptakan lingkungan sekolah yang bebas dari tindakan perundungan.',
    takeaway:
      'Berani peduli, menemani teman yang terluka, dan melapor ke guru BK adalah langkah nyata menghentikan perundungan.',
    youtubeUrl: 'https://www.youtube.com/watch?v=a5uucUirD8c',
    embedUrl: 'https://www.youtube.com/embed/a5uucUirD8c',
    guideId: 'raka',
    thumbnailSrc: '/src/assets/images/materi_stop_perundungan_1796772251962.jpg',
    thumbnailAlt:
      'Ilustrasi siswa SMP saling mendukung dan mencegah perundungan di koridor sekolah',
    isRecommended: true,
    recommendedLabel: 'Mencegah perundungan',
  },
  {
    id: 'vid-toleransi',
    youtubeId: 'rJlFeAgXyX4',
    title: 'Kisah Toleransi di Sekolah',
    categoryId: 'toleransi-perbedaan',
    categoryLabel: 'Toleransi',
    description:
      'Mengikuti kisah seorang siswa yang mengalami perlakuan tidak menyenangkan karena perbedaan agama. Siswa diajak memahami pentingnya menghargai keyakinan, menerima perbedaan, dan menjaga kerukunan di lingkungan sekolah.',
    takeaway:
      'Menghargai keyakinan dan perbedaan teman membuat sekolah menjadi rumah yang damai bagi semua siswa.',
    youtubeUrl: 'https://www.youtube.com/watch?v=rJlFeAgXyX4',
    embedUrl: 'https://www.youtube.com/embed/rJlFeAgXyX4',
    guideId: 'nisa',
    thumbnailSrc: '/src/assets/images/materi_toleransi_1796772249939.jpg',
    thumbnailAlt:
      'Ilustrasi siswa SMP Indonesia saling menghargai perbedaan dan menjaga kerukunan di sekolah',
    isRecommended: true,
    recommendedLabel: 'Menghargai perbedaan',
  },
  {
    id: 'vid-persahabatan',
    youtubeId: '9FnYwciRPxE',
    title: 'Relasi Sehat Remaja',
    source: 'Plan Indonesia Official Channel',
    categoryId: 'persahabatan-kepedulian',
    categoryLabel: 'Persahabatan',
    description:
      'Mengajak siswa memahami pentingnya membangun hubungan yang sehat dengan teman sebaya melalui komunikasi yang baik, saling menghargai, rasa percaya, dan kepedulian.',
    takeaway:
      'Persahabatan yang sehat dibangun dengan komunikasi jujur, rasa saling menghormati, dan dukungan yang tulus.',
    youtubeUrl: 'https://www.youtube.com/watch?v=9FnYwciRPxE',
    embedUrl: 'https://www.youtube.com/embed/9FnYwciRPxE',
    guideId: 'alya',
    thumbnailSrc: '/src/assets/images/materi_gotong_royong_1796772251077.jpg',
    thumbnailAlt:
      'Ilustrasi siswa SMP menjalin persahabatan sehat dan saling peduli di sekolah',
    isRecommended: true,
    recommendedLabel: 'Menjadi teman yang baik',
  },
  {
    id: 'vid-konflik-damai',
    youtubeId: 'OOUKztk34Os',
    title: 'Film Pendek - Festival Pelajar Pancasila 2023 - KONFLIK - SMA Negeri 2 Semarang',
    source: 'Nasywa Maharani',
    categoryId: 'konflik-damai',
    categoryLabel: 'Konflik Damai',
    description:
      'Film pendek yang mengangkat tema konflik dalam kehidupan pelajar. Video ini menjadi bahan refleksi bagi siswa untuk memahami permasalahan antarteman serta pentingnya menyikapi perbedaan dan menyelesaikan perselisihan secara bijaksana.',
    takeaway:
      'Setiap perbedaan pendapat bisa diselesaikan dengan kepala dingin, dialog terbuka, dan sikap saling memaafkan.',
    youtubeUrl: 'https://www.youtube.com/watch?v=OOUKztk34Os',
    embedUrl: 'https://www.youtube.com/embed/OOUKztk34Os',
    guideId: 'dito',
    thumbnailSrc: '/src/assets/images/materi_konflik_damai_1796772251940.jpg',
    thumbnailAlt:
      'Ilustrasi siswa SMP menyelesaikan perselisihan dengan dialog damai dan berjabat tangan',
  },
  {
    id: 'vid-hak-anak',
    youtubeId: 'gwRH6lds_ps',
    title: 'Mengenal Konvensi Hak Anak',
    source: 'UNICEF Indonesia',
    categoryId: 'hak-perlindungan-anak',
    categoryLabel: 'Hak Anak',
    description:
      'Mengenalkan hak-hak anak dan pentingnya perlindungan bagi setiap anak, termasuk hak memperoleh pendidikan, kesehatan, perlindungan, kesempatan bermain, serta lingkungan yang aman dan nyaman.',
    takeaway:
      'Setiap anak berhak memperoleh pendidikan, perlindungan, waktu bermain, dan rasa aman di sekolah maupun di rumah.',
    youtubeUrl: 'https://www.youtube.com/watch?v=gwRH6lds_ps',
    embedUrl: 'https://www.youtube.com/embed/gwRH6lds_ps',
    guideId: 'nisa',
    thumbnailSrc: '/src/assets/images/materi_hak_kewajiban_1796772253886.jpg',
    thumbnailAlt:
      'Ilustrasi siswa SMP belajar tentang hak dan perlindungan anak di lingkungan sekolah yang tertib',
  },
];

const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function isValidYouTubeId(id: string | null | undefined): id is string {
  return typeof id === 'string' && YOUTUBE_ID_PATTERN.test(id.trim());
}

export function getYouTubeThumbnailUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}
