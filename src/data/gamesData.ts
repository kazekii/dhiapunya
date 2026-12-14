import { CharacterId, PastelTone } from '../types';

export type GameId =
  | 'tebak-perilaku'
  | 'pasangkan-sikap'
  | 'pilih-sikapmu'
  | 'puzzle-sahabat'
  | 'roda-tantangan';

export interface GameCatalogItem {
  id: GameId;
  order: number;
  title: string;
  description: string;
  difficulty: string;
  guideId: CharacterId;
  tone: PastelTone;
  imageSrc: string;
  imageAlt: string;
  modeLabel: string;
}

export interface TebakPerilakuQuestion {
  id: string;
  statement: string;
  category: 'baik' | 'tidak-baik';
  explanation: string;
}

export interface PasangkanSikapPair {
  id: string;
  action: string;
  valueLabel: string;
  explanation: string;
}

export interface PilihSikapmuOption {
  letter: 'A' | 'B' | 'C' | 'D';
  text: string;
  isBest: boolean;
  explanation: string;
}

export interface PilihSikapmuScenario {
  id: string;
  topic: string;
  story: string;
  options: PilihSikapmuOption[];
}

export interface PuzzleImageOption {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
}

export interface RodaTantanganItem {
  id: string;
  shortLabel: string;
  topic: string;
  prompt: string;
  sampleAnswer: string;
  guideId: CharacterId;
  wheelFill: string;
  wheelText: string;
}

export interface LocalGameRecord {
  bestScore?: number;
  completed?: boolean;
  completedCount?: number;
}

export type LocalGamesProgress = Partial<Record<GameId, LocalGameRecord>>;

export const PLAY_SPACE_HERO = {
  kicker: 'Permainan Edukasi Interaktif SMP · Sekolah Ramah Anak',
  title: 'RUANG BERMAIN',
  slogan: 'Belajar Sambil Bermain, Yuk!',
  description:
    'Belajar tidak harus selalu membaca buku. Di sini kamu bisa bermain, menjawab tantangan, dan mengasah pengetahuan sambil belajar menjadi teman yang baik!',
  imageSrc: '/src/assets/images/ruang_bermain_hero_1796774353740.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito berseragam SMP sedang bermain permainan edukasi papan, kartu, dan roda tantangan dengan ceria',
  caption:
    'Alya, Raka, Nisa, dan Dito mengajakmu mencoba lima permainan edukasi seru langsung di browser!',
};

export const GAME_CATALOG: GameCatalogItem[] = [
  {
    id: 'tebak-perilaku',
    order: 1,
    title: 'Tebak Perilaku',
    description:
      'Kelompokkan delapan situasi keseharian di sekolah ke dalam "Perilaku Baik" atau "Perilaku Tidak Baik" dan raih skor terbaikmu.',
    difficulty: 'Mudah',
    guideId: 'alya',
    tone: 'green',
    imageSrc: '/src/assets/images/game_tebak_perilaku_1796774353935.jpg',
    imageAlt: 'Ilustrasi siswa SMP memegang papan centang hijau dan silang merah muda',
    modeLabel: '8 pernyataan · Skor otomatis',
  },
  {
    id: 'pasangkan-sikap',
    order: 2,
    title: 'Pasangkan Sikap',
    description:
      'Cocokkan kartu tindakan positif di sekolah dengan nilai karakter yang tepat melalui klik kartu atau seret (drag and drop).',
    difficulty: 'Mudah – Menengah',
    guideId: 'nisa',
    tone: 'blue',
    imageSrc: '/src/assets/images/game_pasangkan_sikap_1796774355316.jpg',
    imageAlt: 'Ilustrasi siswa SMP mencocokkan kartu karakter warna pastel di meja kelas',
    modeLabel: '6 pasangan · Klik atau geser',
  },
  {
    id: 'pilih-sikapmu',
    order: 3,
    title: 'Pilih Sikapmu!',
    description:
      'Hadapi enam cerita nyata tentang perundungan, toleransi, persahabatan, konflik, dan tanggung jawab, lalu pilih respons paling bijak.',
    difficulty: 'Menengah',
    guideId: 'raka',
    tone: 'purple',
    imageSrc: '/src/assets/images/game_pilih_sikapmu_1796774355934.jpg',
    imageAlt: 'Ilustrasi siswa SMP berpikir positif memilih sikap terbaik di sekolah',
    modeLabel: '6 skenario · Pilihan A–D',
  },
  {
    id: 'puzzle-sahabat',
    order: 4,
    title: 'Puzzle Sahabat',
    description:
      'Susun potongan ilustrasi lingkungan Sekolah Ramah Anak dengan memindahkan petak puzzle. Tersedia level Sederhana (2×2) dan Menengah (3×3).',
    difficulty: 'Sederhana & Menengah',
    guideId: 'dito',
    tone: 'pink',
    imageSrc: '/src/assets/images/puzzle_sahabat_sekolah_1796774354373.jpg',
    imageAlt: 'Ilustrasi puzzle gambar lingkungan Sekolah Ramah Anak SMP Indonesia',
    modeLabel: '2 tingkat · Tukar potongan',
  },
  {
    id: 'roda-tantangan',
    order: 5,
    title: 'Roda Tantangan',
    description:
      'Putar roda warna-warni untuk mendapatkan pertanyaan atau tantangan acak seputar Sekolah Ramah Anak lengkap dengan contoh jawaban.',
    difficulty: 'Santai & Seru',
    guideId: 'dito',
    tone: 'yellow',
    imageSrc: '/src/assets/images/game_roda_tantangan_1796774356328.jpg',
    imageAlt: 'Ilustrasi siswa SMP memutar roda tantangan warna pastel dengan gembira',
    modeLabel: '8 tantangan · Putar acak',
  },
];

// =========================================================================
// PERMAINAN 1 — TEBAK PERILAKU
// =========================================================================
export const TEBAK_PERILAKU_ITEMS: TebakPerilakuQuestion[] = [
  {
    id: 'tp-1',
    statement: 'Membantu teman yang kesulitan memahami materi pelajaran atau membawa buku.',
    category: 'baik',
    explanation:
      'Tepat! Membantu teman yang kesulitan adalah wujud nyata kepedulian dan membuat suasana belajar terasa hangat.',
  },
  {
    id: 'tp-2',
    statement: 'Mengejek teman karena penampilannya, logat bicara, atau kondisi fisiknya.',
    category: 'tidak-baik',
    explanation:
      'Mengejek penampilan termasuk perundungan verbal yang dapat melukai perasaan dan menurunkan rasa percaya diri teman.',
  },
  {
    id: 'tp-3',
    statement: 'Menghargai pendapat teman saat berdiskusi kelompok meskipun idenya berbeda.',
    category: 'baik',
    explanation:
      'Mendengarkan dan menghargai pendapat berbeda menunjukkan sikap toleran dan demokratis di dalam kelas.',
  },
  {
    id: 'tp-4',
    statement: 'Mengajak teman lain mengucilkan seseorang dan melarang mereka berbicara dengannya.',
    category: 'tidak-baik',
    explanation:
      'Mengucilkan teman secara sengaja merupakan bentuk perundungan sosial yang bertentangan dengan semangat Sekolah Ramah Anak.',
  },
  {
    id: 'tp-5',
    statement: 'Menjaga kebersihan kelas dengan membuang sampah pada tempatnya dan ikut piket.',
    category: 'baik',
    explanation:
      'Menjaga kebersihan bersama adalah kewajiban siswa agar seluruh warga kelas bisa belajar dengan sehat dan nyaman.',
  },
  {
    id: 'tp-6',
    statement: 'Menolong teman yang mengalami perundungan dan melaporkannya kepada guru BK.',
    category: 'baik',
    explanation:
      'Menjadi saksi yang peduli (upstander) membantu menghentikan perundungan dan membuat korban merasa terlindungi.',
  },
  {
    id: 'tp-7',
    statement: 'Membuat stiker atau meme ejekan dari foto teman tanpa izin lalu mengirimnya ke grup chat.',
    category: 'tidak-baik',
    explanation:
      'Menyebarkan foto atau stiker ejekan tanpa izin termasuk perundungan siber (cyberbullying) yang dapat mempermalukan teman.',
  },
  {
    id: 'tp-8',
    statement: 'Menyelesaikan salah paham dengan teman melalui obrolan tenang dan saling memaafkan.',
    category: 'baik',
    explanation:
      'Berdialog dengan sopan dan saling memaafkan adalah cara dewasa untuk menjaga persahabatan tetap rukun.',
  },
];

// =========================================================================
// PERMAINAN 2 — PASANGKAN SIKAP
// =========================================================================
export const PASANGKAN_SIKAP_PAIRS: PasangkanSikapPair[] = [
  {
    id: 'ps-1',
    action: 'Membantu teman yang sedang kesulitan',
    valueLabel: 'Kepedulian',
    explanation: 'Peka dan siap menolong teman merupakan cerminan nilai kepedulian.',
  },
  {
    id: 'ps-2',
    action: 'Menghormati perbedaan suku, agama, dan hobi',
    valueLabel: 'Toleransi',
    explanation: 'Menerima dan menghormati keberagaman adalah inti dari sikap toleransi.',
  },
  {
    id: 'ps-3',
    action: 'Membersihkan dan merapikan kelas bersama',
    valueLabel: 'Gotong Royong',
    explanation: 'Bekerja sama secara sukarela untuk kenyamanan bersama disebut gotong royong.',
  },
  {
    id: 'ps-4',
    action: 'Mendengarkan pendapat teman tanpa memotong',
    valueLabel: 'Menghargai Sesama',
    explanation: 'Memberi perhatian saat teman berbicara menunjukkan sikap menghargai sesama.',
  },
  {
    id: 'ps-5',
    action: 'Menyelesaikan masalah kelas melalui musyawarah',
    valueLabel: 'Demokratis',
    explanation: 'Mengambil keputusan bersama secara adil lewat musyawarah mencerminkan nilai demokratis.',
  },
  {
    id: 'ps-6',
    action: 'Mengembalikan buku perpustakaan tepat waktu',
    valueLabel: 'Tanggung Jawab',
    explanation: 'Menjalankan kewajiban menjaga fasilitas sekolah dengan disiplin adalah wujud tanggung jawab.',
  },
];

// =========================================================================
// PERMAINAN 3 — PILIH SIKAPMU!
// =========================================================================
export const PILIH_SIKAPMU_SCENARIOS: PilihSikapmuScenario[] = [
  {
    id: 'sk-1',
    topic: 'Stop Perundungan',
    story:
      'Ketika sedang istirahat, kamu melihat seorang teman diejek oleh beberapa siswa lain di koridor sekolah. Apa yang akan kamu lakukan?',
    options: [
      {
        letter: 'A',
        text: 'Ikut mengejek agar dianggap lucu oleh teman-teman lain.',
        isBest: false,
        explanation:
          'Ikut mengejek akan memperparah rasa sakit hati korban dan membuat pelaku merasa didukung.',
      },
      {
        letter: 'B',
        text: 'Diam saja dan meninggalkannya karena takut ikut terlibat.',
        isBest: false,
        explanation:
          'Membiarkan perundungan membuat korban merasa sendirian. Kamu tetap bisa membantu dengan cara yang aman, misalnya memanggil guru.',
      },
      {
        letter: 'C',
        text: 'Membantu teman tersebut, mengajaknya menjauh, dan meminta bantuan guru jika diperlukan.',
        isBest: true,
        explanation:
          'Tepat sekali! Mendampingi teman yang diejek dan melapor ke guru bila perlu adalah tindakan aman, peduli, dan berani.',
      },
      {
        letter: 'D',
        text: 'Merekam kejadian lalu menyebarkannya ke grup pesan atau media sosial.',
        isBest: false,
        explanation:
          'Merekam dan menyebarkan kejadian justru mempermalukan korban di ruang digital dan termasuk perundungan siber.',
      },
    ],
  },
  {
    id: 'sk-2',
    topic: 'Toleransi',
    story:
      'Di kelasmu ada siswa pindahan dari daerah lain dengan logat bicara yang berbeda. Saat ia memperkenalkan diri, beberapa siswa mulai berbisik dan tersenyum mengejek. Sikapmu adalah...',
    options: [
      {
        letter: 'A',
        text: 'Menirukan logat bicaranya supaya suasana kelas ramai.',
        isBest: false,
        explanation:
          'Menirukan logat untuk bahan tertawaan dapat membuat murid baru merasa tidak diterima di kelas.',
      },
      {
        letter: 'B',
        text: 'Mendengarkan dengan ramah, bertepuk tangan menyambut, dan mengajaknya berkenalan saat istirahat.',
        isBest: true,
        explanation:
          'Hebat! Menyambut murid baru dengan ramah menunjukkan sikap toleransi dan membuat kelas terasa inklusif.',
      },
      {
        letter: 'C',
        text: 'Menghindarinya karena merasa beda kebiasaan dan budaya.',
        isBest: false,
        explanation:
          'Perbedaan budaya justru kesempatan untuk menambah wawasan dan memperluas persahabatan.',
      },
      {
        letter: 'D',
        text: 'Memintanya segera mengubah cara bicaranya agar sama dengan teman lain.',
        isBest: false,
        explanation:
          'Setiap orang berhak bangga dengan identitas daerahnya. Kita perlu menghargai keberagaman tersebut.',
      },
    ],
  },
  {
    id: 'sk-3',
    topic: 'Kepedulian & Persahabatan',
    story:
      'Teman sekelasmu tampak murung dan duduk sendirian di pojok kelas saat istirahat karena baru saja mendapat nilai ulangan yang kurang memuaskan. Apa yang sebaiknya kamu lakukan?',
    options: [
      {
        letter: 'A',
        text: 'Menghampirinya dengan hangat, mendengarkan ceritanya, dan mengajaknya belajar bersama untuk ulangan berikutnya.',
        isBest: true,
        explanation:
          'Keren! Hadir mendengarkan dan mengajak belajar bersama adalah wujud empati dan persahabatan yang tulus.',
      },
      {
        letter: 'B',
        text: 'Memamerkan nilaimu yang lebih tinggi di depannya.',
        isBest: false,
        explanation:
          'Memamerkan nilai saat teman sedang sedih hanya akan membuatnya semakin berkecil hati.',
      },
      {
        letter: 'C',
        text: 'Menceritakan nilainya yang rendah kepada teman-teman dari kelas lain.',
        isBest: false,
        explanation:
          'Menyebarkan kesulitan pribadi teman merusak kepercayaan dan dapat mempermalukannya.',
      },
      {
        letter: 'D',
        text: 'Menawarkan untuk memberinya contekan pada ulangan berikutnya.',
        isBest: false,
        explanation:
          'Memberi contekan tidak melatih kejujuran dan tidak membantu teman benar-benar memahami pelajaran.',
      },
    ],
  },
  {
    id: 'sk-4',
    topic: 'Menyelesaikan Konflik',
    story:
      'Dalam kerja kelompok IPA, dua temanmu berdebat cukup keras karena keduanya merasa ide posternya paling bagus. Sebagai anggota kelompok, apa langkah terbaikmu?',
    options: [
      {
        letter: 'A',
        text: 'Memilih salah satu yang paling dekat denganmu tanpa mendengarkan ide lainnya.',
        isBest: false,
        explanation:
          'Memihak secara tidak adil dapat membuat anggota lain merasa diabaikan dan konflik makin tajam.',
      },
      {
        letter: 'B',
        text: 'Keluar dari kelompok dan membiarkan mereka bertengkar sendiri.',
        isBest: false,
        explanation:
          'Menghindar tidak menyelesaikan masalah kelompok dan membuat tugas bersama terbengkalai.',
      },
      {
        letter: 'C',
        text: 'Ikut berbicara dengan suara keras agar mereka segera diam.',
        isBest: false,
        explanation:
          'Meninggikan suara saat suasana tegang justru memancing emosi yang lebih tinggi.',
      },
      {
        letter: 'D',
        text: 'Mengajak keduanya tenang sejenak, mendengarkan kelebihan tiap ide, lalu bermusyawarah menggabungkan bagian terbaiknya.',
        isBest: true,
        explanation:
          'Tepat sekali! Dialog tenang dan musyawarah membantu kelompok menemukan solusi adil dan hasil karya yang lebih kreatif.',
      },
    ],
  },
  {
    id: 'sk-5',
    topic: 'Tanggung Jawab',
    story:
      'Hari ini jadwal regu piketmu membersihkan kelas setelah pulang sekolah, tetapi beberapa teman mengajakmu langsung pulang bermain gim. Apa pilihan paling bertanggung jawab?',
    options: [
      {
        letter: 'A',
        text: 'Pulang diam-diam tanpa memberitahu anggota regu piket lainnya.',
        isBest: false,
        explanation:
          'Meninggalkan tugas piket membebani teman satu regu dan melanggar tanggung jawab bersama.',
      },
      {
        letter: 'B',
        text: 'Menyelesaikan tugas piket bersama regu terlebih dahulu, baru pulang setelah kelas rapi dan bersih.',
        isBest: true,
        explanation:
          'Mantap! Menyelesaikan kewajiban lebih dulu menunjukkan sikap tanggung jawab dan gotong royong.',
      },
      {
        letter: 'C',
        text: 'Menyuruh teman lain mengerjakan bagianmu dengan alasan capek.',
        isBest: false,
        explanation:
          'Semua siswa sama-sama lelah setelah belajar; bekerja bersama membuat piket cepat selesai dalam beberapa menit.',
      },
      {
        letter: 'D',
        text: 'Membiarkan sampah berserakan karena mengira petugas kebersihan akan membersihkannya.',
        isBest: false,
        explanation:
          'Menjaga kebersihan kelas adalah tanggung jawab bersama seluruh siswa yang memakai ruang kelas tersebut.',
      },
    ],
  },
  {
    id: 'sk-6',
    topic: 'Etika Digital & Hak Teman',
    story:
      'Di grup chat kelas, ada teman yang menyebarkan gosip tentang teman lain yang belum tentu benar. Apa sikap terbaikmu?',
    options: [
      {
        letter: 'A',
        text: 'Langsung meneruskan pesan itu ke grup lain agar semua orang tahu.',
        isBest: false,
        explanation:
          'Menyebarkan gosip yang belum jelas kebenarannya dapat merusak nama baik dan menyakiti teman.',
      },
      {
        letter: 'B',
        text: 'Tidak ikut menyebarkan gosip dan mengingatkan dengan sopan agar tidak membicarakan teman di belakangnya.',
        isBest: true,
        explanation:
          'Bijak sekali! Menghentikan rantai gosip menjaga ruang digital kelas tetap sehat dan saling menghargai.',
      },
      {
        letter: 'C',
        text: 'Menambahkan komentar sindiran supaya obrolan makin seru.',
        isBest: false,
        explanation:
          'Komentar sindiran di grup kelas termasuk perilaku menyakitkan yang membuat suasana belajar tidak nyaman.',
      },
      {
        letter: 'D',
        text: 'Menangkap layar obrolan lalu mengunggahnya di status media sosial.',
        isBest: false,
        explanation:
          'Mengunggah masalah pribadi ke media sosial memperbesar konflik dan melanggar privasi teman.',
      },
    ],
  },
];

// =========================================================================
// PERMAINAN 4 — PUZZLE SAHABAT (2 Pilihan Gambar Bersih 2D Kartun)
// =========================================================================
export const PUZZLE_IMAGES: PuzzleImageOption[] = [
  {
    id: 'suasana-sekolah',
    title: 'Suasana Sekolah Ramah Anak',
    subtitle: 'Siswa dan guru saling menyapa ramah serta merawat taman sekolah bersama.',
    imageSrc: '/src/assets/images/tentang_suasana_sekolah_1796744221405.jpg',
  },
  {
    id: 'taman-baca',
    title: 'Belajar Bersama di Taman Baca',
    subtitle: 'Siswa SMP berdiskusi hangat dan saling menghargai di taman baca sekolah.',
    imageSrc: '/src/assets/images/ilustrasi_sekolah_ramah_anak_1796741201358.jpg',
  },
];

// =========================================================================
// PERMAINAN 5 — RODA TANTANGAN (8 Segmen Warna Pastel)
// =========================================================================
export const RODA_TANTANGAN_ITEMS: RodaTantanganItem[] = [
  {
    id: 'rt-1',
    shortLabel: 'Toleransi',
    topic: 'Toleransi',
    prompt: 'Sebutkan dua contoh perilaku toleransi yang bisa kamu lakukan di sekolah!',
    sampleAnswer:
      '1) Menjaga ketenangan saat teman berbeda agama sedang beribadah. 2) Mau bekerja sama dalam satu kelompok dengan siapa saja tanpa membeda-bedakan latar belakang.',
    guideId: 'alya',
    wheelFill: '#E8F8EF',
    wheelText: '#065F46',
  },
  {
    id: 'rt-2',
    shortLabel: 'Perundungan',
    topic: 'Stop Perundungan',
    prompt: 'Apa yang harus dilakukan ketika melihat teman mengalami perundungan?',
    sampleAnswer:
      'Jangan ikut menertawakan atau merekam; bantu alihkan perhatian dan ajak korban menjauh ke tempat aman, dampingi ia, lalu laporkan kepada guru piket, wali kelas, atau guru BK.',
    guideId: 'raka',
    wheelFill: '#FFEBF0',
    wheelText: '#9D174D',
  },
  {
    id: 'rt-3',
    shortLabel: 'Pendapat',
    topic: 'Menghargai Pendapat',
    prompt: 'Mengapa kita harus menghargai pendapat teman saat berdiskusi di kelas?',
    sampleAnswer:
      'Karena setiap siswa punya hak berpendapat dan sudut pandang unik. Saat semua pendapat dihargai, suasana diskusi jadi aman dan solusi yang dihasilkan lebih kaya.',
    guideId: 'raka',
    wheelFill: '#EBF4FF',
    wheelText: '#1E40AF',
  },
  {
    id: 'rt-4',
    shortLabel: 'Gotong Royong',
    topic: 'Gotong Royong',
    prompt: 'Sebutkan dua contoh kegiatan gotong royong yang menyenangkan di sekolah!',
    sampleAnswer:
      'Melaksanakan piket kelas secara kompak bersama regu serta bekerja bakti merawat tanaman atau menata pojok baca kelas.',
    guideId: 'nisa',
    wheelFill: '#FFF8DB',
    wheelText: '#92400E',
  },
  {
    id: 'rt-5',
    shortLabel: 'Teman Sedih',
    topic: 'Kepedulian',
    prompt: 'Bagaimana cara membantu teman yang terlihat sedang sedih atau murung?',
    sampleAnswer:
      'Menghampirinya dengan lembut, menanyakan kabarnya tanpa memaksa, mendengarkan ceritanya tanpa menghakimi, dan menemaninya atau mengajak guru BK membantu bila masalahnya berat.',
    guideId: 'nisa',
    wheelFill: '#F3ECFF',
    wheelText: '#5B21B6',
  },
  {
    id: 'rt-6',
    shortLabel: 'Konflik Damai',
    topic: 'Dialog Damai',
    prompt: 'Apa langkah pertama yang sebaiknya dilakukan sebelum bicara saat sedang kesal dengan teman?',
    sampleAnswer:
      'Menarik napas dalam dan menenangkan diri sejenak agar tidak terpancing berkata kasar, lalu membicarakan masalah secara langsung dengan bahasa sopan.',
    guideId: 'dito',
    wheelFill: '#D1FAE5',
    wheelText: '#065F46',
  },
  {
    id: 'rt-7',
    shortLabel: 'Hak & Wajib',
    topic: 'Hak & Kewajiban',
    prompt: 'Berikan satu contoh menyeimbangkan hak dan kewajiban saat memakai perpustakaan sekolah!',
    sampleAnswer:
      'Kita berhak membaca dan meminjam buku perpustakaan, sekaligus berkewajiban menjaga ketenangan, merawat buku agar tidak rusak, dan mengembalikannya tepat waktu.',
    guideId: 'alya',
    wheelFill: '#DBEAFE',
    wheelText: '#1E40AF',
  },
  {
    id: 'rt-8',
    shortLabel: 'Aksi Ramah',
    topic: 'Aksi Positif',
    prompt: 'Sebutkan satu aksi ramah sederhana yang ingin kamu lakukan besok pagi di sekolah!',
    sampleAnswer:
      'Menyapa guru, petugas sekolah, dan teman-teman dengan senyum ramah serta mengajak teman yang duduk sendiri untuk mengobrol saat istirahat.',
    guideId: 'dito',
    wheelFill: '#FCE7F3',
    wheelText: '#9D174D',
  },
];

export function getEncouragementMessage(scorePercent: number): {
  headline: string;
  subtext: string;
  tone: 'green' | 'blue' | 'yellow';
} {
  if (scorePercent >= 80) {
    return {
      headline: 'Hebat! Kamu semakin memahami perilaku positif!',
      subtext:
        'Pertahankan sikap peduli, ramah, dan berani membela kebaikan di lingkungan sekolahmu setiap hari.',
      tone: 'green',
    };
  }
  if (scorePercent >= 50) {
    return {
      headline: 'Bagus! Terus belajar menjadi sahabat yang baik!',
      subtext:
        'Sudah banyak jawabanmu yang tepat. Kamu bisa mencoba sekali lagi untuk menyempurnakan pemahamanmu.',
      tone: 'blue',
    };
  }
  return {
    headline: 'Jangan menyerah, ayo coba lagi!',
    subtext:
      'Setiap percobaan membuatmu makin peka dan paham. Baca penjelasan jawabannya lalu main lagi bersama Sahabat Sekolah!',
    tone: 'yellow',
  };
}

const LOCAL_GAMES_KEY = 'sahabat_sekolah_games_progress_v1';

export function loadLocalGamesProgress(): LocalGamesProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(LOCAL_GAMES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as LocalGamesProgress;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalGamesProgress(data: LocalGamesProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_GAMES_KEY, JSON.stringify(data));
  } catch {
    // Tetap berjalan normal tanpa LocalStorage.
  }
}
