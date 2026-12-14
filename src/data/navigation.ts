import { NavigationSection, PastelTone, SectionId } from '../types';

export const TONE_STYLES: Record<
  PastelTone,
  {
    surface: string;
    border: string;
    ink: string;
    iconBg: string;
    button: string;
  }
> = {
  green: {
    surface: 'bg-[#E8F8EF]',
    border: 'border-[#A7F3D0]',
    ink: 'text-[#065F46]',
    iconBg: 'bg-[#D1FAE5] text-[#047857]',
    button: 'bg-[#059669] hover:bg-[#047857] text-white',
  },
  blue: {
    surface: 'bg-[#EBF4FF]',
    border: 'border-[#BFDBFE]',
    ink: 'text-[#1E40AF]',
    iconBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
    button: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white',
  },
  yellow: {
    surface: 'bg-[#FFF8DB]',
    border: 'border-[#FDE68A]',
    ink: 'text-[#92400E]',
    iconBg: 'bg-[#FEF3C7] text-[#B45309]',
    button: 'bg-[#D97706] hover:bg-[#B45309] text-white',
  },
  pink: {
    surface: 'bg-[#FFEBF0]',
    border: 'border-[#FBCFE8]',
    ink: 'text-[#9D174D]',
    iconBg: 'bg-[#FCE7F3] text-[#BE185D]',
    button: 'bg-[#DB2777] hover:bg-[#BE185D] text-white',
  },
  purple: {
    surface: 'bg-[#F3ECFF]',
    border: 'border-[#DDD6FE]',
    ink: 'text-[#5B21B6]',
    iconBg: 'bg-[#EDE9FE] text-[#6D28D9]',
    button: 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white',
  },
};

export const NAVIGATION_SECTIONS: NavigationSection[] = [
  {
    id: 'beranda',
    order: 1,
    title: 'Beranda',
    navLabel: 'Beranda',
    summary: 'Pintu utama Sahabat Sekolah untuk mengenal tema Sekolah Ramah Anak dan keempat pemandu belajarmu.',
    purpose: 'Menyambut siswa SMP dengan gambaran singkat misi Sekolah Aman, Teman Nyaman! dan akses cepat ke seluruh ruang.',
    guideId: 'alya',
    guideGreeting:
      'Halo teman-teman! Selamat datang di Sahabat Sekolah. Yuk kita jelajahi cara membuat sekolah jadi tempat yang aman dan seru untuk semua!',
    tone: 'pink',
    plannedModules: [
      {
        title: 'Sambutan & Identitas Sahabat Sekolah',
        description: 'Pengenalan singkat slogan Sekolah Aman, Teman Nyaman! beserta keempat karakter pemandu.',
        format: 'Aktif di Fondasi',
      },
      {
        title: 'Empat Pilar Sekolah Ramah Anak',
        description: 'Ringkasan nilai aman, nyaman, inklusif, dan bebas perundungan yang mudah dipahami siswa SMP.',
        format: 'Aktif di Fondasi',
      },
      {
        title: 'Peta Jelajah Delapan Ruang',
        description: 'Navigasi langsung menuju seluruh bagian edukasi, video, permainan, kuis, dan aksi nyata.',
        format: 'Aktif di Fondasi',
      },
    ],
  },
  {
    id: 'tentang',
    order: 2,
    title: 'Tentang Kami',
    navLabel: 'Tentang Kami',
    summary: 'Mengenal visi Sekolah Ramah Anak, tujuan Sahabat Sekolah, dan peran Alya, Raka, Nisa, serta Dito.',
    purpose: 'Menjelaskan mengapa lingkungan sekolah yang aman, inklusif, dan saling menghargai penting bagi setiap siswa SMP kelas VII, VIII, dan IX.',
    guideId: 'nisa',
    guideGreeting:
      'Di halaman ini, kita mengenal lebih dekat apa arti Sekolah Ramah Anak dan bagaimana kita semua bisa ikut menjaganya setiap hari.',
    tone: 'green',
    plannedModules: [
      {
        title: 'Mengenal Konsep Sekolah Ramah Anak',
        description: 'Penjelasan prinsip dasar hak anak di sekolah: bebas kekerasan, diskriminasi, dan merasa dihargai.',
        format: 'Tahap Pengembangan Berikutnya',
      },
      {
        title: 'Profil Lengkap Empat Pemandu',
        description: 'Kisah karakter Alya, Raka, Nisa, dan Dito yang mendampingi perjalanan belajarmu.',
        format: 'Tersedia di Fondasi',
      },
      {
        title: 'Panduan Menggunakan Sahabat Sekolah',
        description: 'Langkah mudah memanfaatkan materi belajar, permainan, dan kuis secara mandiri atau bersama teman kelas.',
        format: 'Tahap Pengembangan Berikutnya',
      },
    ],
    quickCheck: {
      prompt: 'Menurutmu, ciri utama Sekolah Ramah Anak yang paling terasa di kelas adalah...',
      options: [
        {
          label: 'Semua siswa merasa aman berpendapat tanpa takut diejek',
          feedback:
            'Tepat sekali! Rasa aman untuk berpendapat dan saling menghargai adalah inti dari Sekolah Ramah Anak.',
          isRecommended: true,
        },
        {
          label: 'Hanya siswa tertentu yang boleh ikut kegiatan kelas',
          feedback:
            'Kurang tepat. Sekolah Ramah Anak bersifat inklusif, artinya setiap siswa punya kesempatan yang sama untuk berpartisipasi.',
          isRecommended: false,
        },
      ],
    },
  },
  {
    id: 'belajar',
    order: 3,
    title: 'Ruang Belajar',
    navLabel: 'Ruang Belajar',
    summary: 'Materi bacaan interaktif dan ringkas seputar empati, anti-perundungan, etika digital, dan inklusivitas.',
    purpose: 'Menyediakan modul bacaan ramah remaja SMP yang terstruktur dengan contoh situasi nyata di sekolah.',
    guideId: 'raka',
    guideGreeting:
      'Hai! Aku Raka. Di Ruang Belajar nanti kita akan mengupas tuntas topik Sekolah Ramah Anak lewat kartu materi yang ringkas dan jelas.',
    tone: 'blue',
    plannedModules: [
      {
        title: 'Bercanda vs. Perundungan (Bullying)',
        description: 'Mengenali batas jelas antara candaan yang menyenangkan bersama dan tindakan yang melukai teman.',
        format: 'Modul Materi Interaktif',
      },
      {
        title: 'Empati dan Menghargai Perbedaan',
        description: 'Belajar menerima keberagaman latar belakang, hobi, fisik, dan kemampuan di lingkungan SMP.',
        format: 'Modul Materi Interaktif',
      },
      {
        title: 'Etika Berteman di Media Sosial',
        description: 'Cara menjaga jejak digital yang sehat dan mencegah perundungan siber (cyberbullying) di grup kelas.',
        format: 'Modul Materi Interaktif',
      },
    ],
    quickCheck: {
      prompt: 'Kapan sebuah candaan di kelas mulai berubah menjadi perundungan?',
      options: [
        {
          label: 'Saat teman yang dituju merasa sedih, tertekan, atau sudah meminta berhenti tapi tetap diulangi',
          feedback:
            'Benar! Jika hanya satu pihak yang tertawa sementara pihak lain terluka, itu bukan lagi candaan yang sehat.',
          isRecommended: true,
        },
        {
          label: 'Selama semua teman lain ikut tertawa, berarti masih wajar',
          feedback:
            'Hati-hati, jumlah orang yang tertawa tidak membenarkan sikap yang menyakiti perasaan satu orang pun.',
          isRecommended: false,
        },
      ],
    },
  },
  {
    id: 'video',
    order: 4,
    title: 'Ruang Video',
    navLabel: 'Ruang Video',
    summary: 'Kumpulan cerita visual dan video edukatif singkat tentang pertemanan sehat dan keberanian bersikap peduli.',
    purpose: 'Menghadirkan tayangan edukatif singkat yang relevan dengan kehidupan sehari-hari siswa SMP dilengkapi poin diskusi.',
    guideId: 'alya',
    guideGreeting:
      'Yuk bersiap menyimak cerita seru di Ruang Video! Setiap tayangan akan ditemani ringkasan pelajaran dan bahan obrolan bareng teman.',
    tone: 'pink',
    plannedModules: [
      {
        title: 'Seri Cerita: Satu Sapaan Mengubah Hari',
        description: 'Kisah singkat tentang menyambut murid pindahan agar cepat merasa nyaman di kelas barunya.',
        format: 'Video & Poin Diskusi',
      },
      {
        title: 'Seri Cerita: Menjadi Saksi yang Peduli',
        description: 'Langkah aman yang bisa dilakukan saat melihat teman mendapat perlakuan tidak menyenangkan.',
        format: 'Video & Poin Diskusi',
      },
      {
        title: 'Tips Komunikasi Asertif untuk Remaja SMP',
        description: 'Cara menolak ajakan negatif dan menyampaikan perasaan dengan tegas tanpa melukai orang lain.',
        format: 'Video & Poin Diskusi',
      },
    ],
    quickCheck: {
      prompt: 'Jika melihat teman diejek di koridor sekolah, sikap penonton yang peduli (upstander) adalah...',
      options: [
        {
          label: 'Menemani teman tersebut, tidak ikut menertawakan, dan melapor ke guru BK bila perlu',
          feedback:
            'Keren! Menjadi teman yang hadir dan tidak ikut menertawakan sudah sangat membantu menghentikan perundungan.',
          isRecommended: true,
        },
        {
          label: 'Merekam kejadiannya untuk dibagikan ke grup pesan',
          feedback:
            'Jangan dilakukan ya. Merekam dan menyebarkan kejadian justru memperparah luka teman yang sedang dirundung.',
          isRecommended: false,
        },
      ],
    },
  },
  {
    id: 'bermain',
    order: 5,
    title: 'Ruang Bermain',
    navLabel: 'Ruang Bermain',
    summary: 'Permainan edukatif ringan berbasis skenario pertemanan, mencocokkan sikap ramah, dan tantangan tim.',
    purpose: 'Melatih kepekaan empati dan pengambilan keputusan positif lewat permainan interaktif tanpa koneksi server.',
    guideId: 'dito',
    guideGreeting:
      'Halo! Aku Dito! Di Ruang Bermain nanti bakal ada gim mini seru buat melatih refleks empatimu di berbagai situasi sekolah.',
    tone: 'purple',
    plannedModules: [
      {
        title: 'Pilih Langkahmu: Detektif Empati',
        description: 'Permainan simulasi cerita interaktif di kantin, perpustakaan, dan grup kelas.',
        format: 'Gim Skenario Interaktif',
      },
      {
        title: 'Pasangkan Sikap Sahabat',
        description: 'Permainan kartu mencocokkan situasi sulit dengan respons yang ramah dan solutif.',
        format: 'Gim Kartu Memori',
      },
      {
        title: 'Susun Kata Sekolah Ramah',
        description: 'Teka-teki kata bertema persahabatan, inklusi, dan komunikasi sehat.',
        format: 'Teka-teki Ringan',
      },
    ],
    quickCheck: {
      prompt: 'Saat bermain gim kelompok dan ada teman satu tim yang melakukan kesalahan, respons terbaik adalah...',
      options: [
        {
          label: 'Menyemangati dan mencari strategi bareng untuk ronde berikutnya',
          feedback:
            'Mantap! Bermain bersama jauh lebih seru kalau semua anggota tim merasa didukung, bukan disalahkan.',
          isRecommended: true,
        },
        {
          label: 'Menyalahkannya terus-menerus di depan teman lain',
          feedback:
            'Menyalahkan teman di depan umum membuat suasana jadi tegang dan menghilangkan keseruan bermain.',
          isRecommended: false,
        },
      ],
    },
  },
  {
    id: 'kuis',
    order: 6,
    title: 'Kuis Ceria',
    navLabel: 'Kuis Ceria',
    summary: 'Kuis interaktif berjenjang untuk menguji pemahamanmu tentang Sekolah Ramah Anak dan raih lencana lokal.',
    purpose: 'Membantu siswa merefleksikan pemahaman materi secara menyenangkan dengan umpan balik langsung di setiap soal.',
    guideId: 'raka',
    guideGreeting:
      'Siap menguji wawasanmu? Kuis Ceria dirancang tanpa tekanan nilai ujian—tujuannya belajar sambil bersenang-senang!',
    tone: 'yellow',
    plannedModules: [
      {
        title: 'Kuis Dasar: Mengenal Sekolah Ramah Anak',
        description: '10 pertanyaan pilihan ganda ringan dengan penjelasan langsung dari Raka.',
        format: 'Kuis Interaktif Statis',
      },
      {
        title: 'Kuis Situasi: Apa yang Akan Kamu Lakukan?',
        description: 'Soal berbasis studi kasus pertemanan SMP sehari-hari untuk melatih kepekaan.',
        format: 'Kuis Skenario',
      },
      {
        title: 'Ringkasan Skor di Browser (LocalStorage)',
        description: 'Simpan catatan latihanmu secara mandiri di perangkat tanpa perlu akun atau login.',
        format: 'Penyimpanan Lokal',
      },
    ],
    quickCheck: {
      prompt: 'Cek cepat: Apakah semua data kuis di Sahabat Sekolah butuh akun login?',
      options: [
        {
          label: 'Tidak perlu login—progres tersimpan ringan di browser perangkat sendiri',
          feedback:
            'Betul sekali! Sahabat Sekolah bisa langsung kamu pakai kapan saja tanpa login dan tanpa menyimpan data ke server luar.',
          isRecommended: true,
        },
        {
          label: 'Harus mendaftar akun dan memasukkan kata sandi dulu',
          feedback:
            'Tidak perlu kok. Sahabat Sekolah sengaja dibuat ringan, aman, dan langsung bisa diakses tanpa login.',
          isRecommended: false,
        },
      ],
    },
  },
  {
    id: 'aksi',
    order: 7,
    title: 'Aksi Sahabat',
    navLabel: 'Aksi Sahabat',
    summary: 'Daftar tantangan kebaikan harian, panduan melapor aman ke guru, dan ide kegiatan kelas ramah anak.',
    purpose: 'Mendorong perubahan nyata dari hal-hal kecil yang bisa langsung dipraktikkan siswa di kelas maupun lingkungan sekolah.',
    guideId: 'nisa',
    guideGreeting:
      'Ilmu paling hebat adalah yang langsung kita praktikkan! Yuk siapkan aksi kebaikan kecil di sekolah mulai hari ini.',
    tone: 'green',
    plannedModules: [
      {
        title: 'Tantangan 7 Hari Kebaikan Sekolah',
        description: 'Daftar cek aksi sederhana seperti menyapa petugas sekolah, memuji usaha teman, dan mengajak teman makan siang.',
        format: 'Checklist Interaktif Lokal',
      },
      {
        title: 'Peta Langkah Minta Bantuan',
        description: 'Panduan jelas kapan dan bagaimana bercerita kepada Wali Kelas, Guru BK, atau orang dewasa tepercaya.',
        format: 'Panduan Praktis',
      },
      {
        title: 'Poster & Kesepakatan Kelas Ramah',
        description: 'Inspirasi menyusun kesepakatan kelas positif yang disepakati bersama seluruh siswa.',
        format: 'Template Ide Kegiatan',
      },
    ],
    quickCheck: {
      prompt: 'Aksi kecil mana yang bisa langsung kamu lakukan besok pagi di kelas?',
      options: [
        {
          label: 'Menyapa teman sebangku dan mengajak teman yang duduk sendiri ikut mengobrol saat istirahat',
          feedback:
            'Pilihan luar biasa! Sikap inklusif dimulai dari langkah sederhana yang membuat teman merasa diterima.',
          isRecommended: true,
        },
        {
          label: 'Menunggu sampai ada acara besar sekolah baru berbuat baik',
          feedback:
            'Tidak perlu menunggu acara besar—kebiasaan baik harian justru yang paling cepat membuat sekolah terasa nyaman.',
          isRecommended: false,
        },
      ],
    },
  },
  {
    id: 'inspirasi',
    order: 8,
    title: 'Pojok Inspirasi',
    navLabel: 'Pojok Inspirasi',
    summary:
      'Kumpulan kutipan penyemangat, cerita inspiratif siswa SMP, Pesan Hari Ini, dan pertanyaan refleksi positif.',
    purpose:
      'Memberikan motivasi dan mengajak siswa SMP membangun lingkungan sekolah yang aman, nyaman, ramah, dan saling menghargai.',
    guideId: 'alya',
    guideGreeting:
      'Selamat datang di Pojok Inspirasi! Yuk temukan kutipan semangat, cerita pendek kehidupan SMP, dan renungan kebaikan hari ini.',
    tone: 'yellow',
    plannedModules: [
      {
        title: 'Pesan Hari Ini & Kata-Kata Inspiratif',
        description:
          'Pesan positif yang berganti otomatis maupun melalui tombol Inspirasi Lainnya beserta kutipan 6 topik.',
        format: 'Aktif',
      },
      {
        title: 'Cerita Inspiratif Kehidupan SMP',
        description:
          'Empat kisah pendek tentang membantu teman, membela korban perundungan, menghargai perbedaan, dan menjaga persahabatan.',
        format: 'Aktif',
      },
      {
        title: 'Ayo Renungkan',
        description:
          'Pertanyaan reflektif sederhana dengan catatan lokal di browser.',
        format: 'Aktif',
      },
    ],
  },
  {
    id: 'profil',
    order: 9,
    title: 'Profil',
    navLabel: 'Profil',
    summary:
      'Identitas media pembelajaran digital Sahabat Sekolah, ringkasan seluruh fitur, dan Profil Pengembang yang dapat diedit.',
    purpose:
      'Menjelaskan identitas, tujuan, manfaat media Sahabat Sekolah bertema Sekolah Ramah Anak beserta informasi pengembang.',
    guideId: 'raka',
    guideGreeting:
      'Di halaman Profil ini kamu bisa mengenal lebih dekat identitas media pembelajaran Sahabat Sekolah dan profil pengembangnya.',
    tone: 'blue',
    plannedModules: [
      {
        title: 'Identitas & Manfaat Media Sahabat Sekolah',
        description:
          'Penjelasan tema Sekolah Ramah Anak, sasaran siswa SMP, tujuan, serta manfaat pembelajaran interaktif.',
        format: 'Aktif',
      },
      {
        title: 'Ringkasan Delapan Fitur Utama',
        description:
          'Akses cepat dan gambaran singkat seluruh fitur dari Beranda hingga Pojok Inspirasi.',
        format: 'Aktif',
      },
      {
        title: 'Profil Pengembang',
        description:
          'Informasi pengembang akademik yang dapat diperbarui secara lokal di browser.',
        format: 'Aktif',
      },
    ],
  },
];

export const SECTION_MAP: Record<SectionId, NavigationSection> = NAVIGATION_SECTIONS.reduce(
  (acc, section) => {
    acc[section.id] = section;
    return acc;
  },
  {} as Record<SectionId, NavigationSection>
);
