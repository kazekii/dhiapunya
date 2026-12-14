import { CharacterId, PastelTone, SectionId } from '../types';

export type QuoteTopicId =
  | 'persahabatan'
  | 'kepedulian'
  | 'keberanian'
  | 'toleransi'
  | 'saling-menghargai'
  | 'anti-perundungan';

export interface DailyInspirationMessage {
  id: string;
  message: string;
  topic: string;
  actionHint: string;
  speakerId: CharacterId;
  tone: PastelTone;
}

export interface CuratedQuoteItem {
  id: string;
  topicId: QuoteTopicId;
  topicLabel: string;
  text: string;
  speakerId: CharacterId;
  tone: PastelTone;
}

export interface InspirationalStory {
  id: string;
  order: number;
  themeLabel: string;
  title: string;
  readTime: string;
  summary: string;
  paragraphs: string[];
  moralLesson: string;
  guideId: CharacterId;
  tone: PastelTone;
  imageSrc: string;
  imageAlt: string;
}

export interface ReflectionQuestionItem {
  id: string;
  order: number;
  question: string;
  promptHint: string;
  guideId: CharacterId;
  tone: PastelTone;
  encouragingReply: string;
}

export interface MediaFeatureSummary {
  id: SectionId;
  order: number;
  name: string;
  description: string;
  tone: PastelTone;
  guideId: CharacterId;
}

export interface DeveloperProfileInfo {
  developerName: string;
  studyProgram: string;
  faculty: string;
  university: string;
  course: string;
  lecturer: string;
  year: string;
  additionalNote: string;
}

export const INSPIRATION_HERO = {
  kicker: 'Motivasi Positif Siswa SMP · Sekolah Ramah Anak',
  title: 'POJOK INSPIRASI',
  slogan: 'Satu Kalimat Baik, Seribu Semangat Baru!',
  description:
    'Butuh semangat untuk hari ini? Temukan kutipan positif, cerita pendek kehidupan SMP, pesan harian, dan pertanyaan refleksi untuk menumbuhkan sikap ramah, peduli, dan berani membela kebaikan di sekolah.',
  imageSrc: '/src/assets/images/pojok_inspirasi_hero_1796777263036.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito berseragam SMP sedang berbagi cerita inspiratif dan catatan semangat di gazebo taman sekolah',
  caption:
    'Alya, Raka, Nisa, dan Dito berkumpul di gazebo sekolah untuk berbagi cerita hangat dan kata-kata penyemangat!',
};

export const CLOSING_CALL_TO_ACTION = {
  kicker: 'Ajakan Bersama Sahabat Sekolah',
  title: 'Mari Wujudkan Sekolah yang Aman, Nyaman, dan Ramah untuk Semua!',
  body: 'Perubahan besar di sekolah selalu dimulai dari langkah sederhana kita setiap hari: saling menghargai perbedaan, peduli dan siap membantu teman, menjaga ucapan di dunia nyata maupun digital, serta berani menolak segala bentuk perundungan.',
  closingQuote:
    'Setiap anak berhak merasa aman dan bahagia di sekolah. Mari bersama-sama menjadi Sahabat Sekolah!',
};

// =========================================================================
// PESAN HARI INI (BERUBAH SAAT MUAT ULANG ATAU TOMBOL "INSPIRASI LAINNYA")
// =========================================================================
export const DAILY_INSPIRATION_MESSAGES: DailyInspirationMessage[] = [
  {
    id: 'msg-1',
    message:
      'Satu senyuman ramah dan sapaan tulus darimu pagi ini bisa menjadi alasan temanmu merasa diterima di kelas.',
    topic: 'Persahabatan',
    actionHint: 'Coba sapa satu teman yang jarang mengobrol denganmu hari ini.',
    speakerId: 'alya',
    tone: 'green',
  },
  {
    id: 'msg-2',
    message:
      'Keberanian sejati bukan tentang menang bertengkar, melainkan berani membela teman yang diperlakukan tidak adil dengan cara yang aman.',
    topic: 'Keberanian',
    actionHint: 'Ingat rumus 3B: Berhenti tertawa, Bantu korban, Beritahu guru.',
    speakerId: 'raka',
    tone: 'blue',
  },
  {
    id: 'msg-3',
    message:
      'Perbedaan latar belakang, hobi, dan pendapat bukanlah dinding pemisah—justru jembatan untuk mengenal dunia yang lebih luas.',
    topic: 'Toleransi',
    actionHint: 'Dengarkan cerita atau ide teman yang berbeda darimu dengan antusias.',
    speakerId: 'alya',
    tone: 'purple',
  },
  {
    id: 'msg-4',
    message:
      'Kamu tidak harus menjadi sempurna untuk berbuat baik. Hal kecil seperti mendengarkan teman bercerita sudah sangat berarti.',
    topic: 'Kepedulian',
    actionHint: 'Tanyakan kabar teman sebangkumu dengan tulus sebelum pelajaran dimulai.',
    speakerId: 'nisa',
    tone: 'yellow',
  },
  {
    id: 'msg-5',
    message:
      'Kata-kata yang kita ucapkan dan ketik di grup chat meninggalkan jejak di hati orang lain. Pilihlah kata yang menguatkan, bukan melukai.',
    topic: 'Anti-Perundungan',
    actionHint: 'Tarik napas dan periksa kembali pesanmu sebelum menekan tombol kirim.',
    speakerId: 'raka',
    tone: 'pink',
  },
  {
    id: 'msg-6',
    message:
      'Saat terjadi salah paham, mengajak bicara dengan kepala dingin adalah tanda kedewasaan yang menyelamatkan persahabatan.',
    topic: 'Dialog Damai',
    actionHint: 'Gunakan kalimat sopan yang menjelaskan perasaanmu tanpa menyalahkan.',
    speakerId: 'dito',
    tone: 'purple',
  },
  {
    id: 'msg-7',
    message:
      'Sekolah yang nyaman lahir dari siswa-siswa yang mau peduli, merawat kebersihan kelas, dan saling menghormati setiap hari.',
    topic: 'Sekolah Ramah Anak',
    actionHint: 'Rapikan meja dan kursimu sebelum bel pulang berbunyi.',
    speakerId: 'dito',
    tone: 'green',
  },
  {
    id: 'msg-8',
    message:
      'Setiap siswa berhak merasa aman saat belajar. Jika kamu atau temanmu membutuhkan bantuan, bercerita kepada guru BK adalah langkah bijak.',
    topic: 'Perlindungan Anak',
    actionHint: 'Kenali guru wali kelas dan guru BK sebagai sahabat tempat bercerita.',
    speakerId: 'nisa',
    tone: 'blue',
  },
  {
    id: 'msg-9',
    message:
      'Apresiasi tulus seperti "Kerja kelompokmu rapi banget!" bisa menyalakan rasa percaya diri temanmu sepanjang minggu.',
    topic: 'Saling Menghargai',
    actionHint: 'Berikan satu pujian tulus atas usaha baik temanmu hari ini.',
    speakerId: 'alya',
    tone: 'yellow',
  },
  {
    id: 'msg-10',
    message:
      'Tidak ikut tertawa ketika seseorang diejek sudah menjadi langkah nyata untuk menghentikan perundungan di sekolah.',
    topic: 'Anti-Perundungan',
    actionHint: 'Jadilah saksi yang peduli (upstander) kapan pun dibutuhkan.',
    speakerId: 'raka',
    tone: 'pink',
  },
];

// =========================================================================
// KATA-KATA INSPIRATIF (6 TOPIK UTAMA)
// =========================================================================
export const QUOTE_TOPICS: Array<{ id: 'semua' | QuoteTopicId; label: string }> = [
  { id: 'semua', label: 'Semua Topik' },
  { id: 'persahabatan', label: 'Persahabatan' },
  { id: 'kepedulian', label: 'Kepedulian' },
  { id: 'keberanian', label: 'Keberanian' },
  { id: 'toleransi', label: 'Toleransi' },
  { id: 'saling-menghargai', label: 'Saling Menghargai' },
  { id: 'anti-perundungan', label: 'Anti-Perundungan' },
];

export const CURATED_QUOTES: CuratedQuoteItem[] = [
  {
    id: 'q-1',
    topicId: 'persahabatan',
    topicLabel: 'Persahabatan',
    text: 'Sahabat sejati tidak membuatmu merasa kecil agar ia terlihat besar; ia justru menggandengmu untuk tumbuh hebat bersama.',
    speakerId: 'alya',
    tone: 'green',
  },
  {
    id: 'q-2',
    topicId: 'kepedulian',
    topicLabel: 'Kepedulian',
    text: 'Kebaikan sekecil apa pun tidak pernah sia-sia. Bantuan sederhanamu hari ini bisa jadi harapan terbesar bagi teman yang sedang lelah.',
    speakerId: 'nisa',
    tone: 'yellow',
  },
  {
    id: 'q-3',
    topicId: 'keberanian',
    topicLabel: 'Keberanian',
    text: 'Berani berkata sopan untuk menolak ejekan membutuhkan hati yang kuat—dan itulah kekuatan seorang Sahabat Sekolah.',
    speakerId: 'raka',
    tone: 'blue',
  },
  {
    id: 'q-4',
    topicId: 'toleransi',
    topicLabel: 'Toleransi',
    text: 'Seperti pelangi yang indah karena warna-warninya berbeda, kelas kita pun menjadi seru karena setiap teman membawa keunikan masing-masing.',
    speakerId: 'alya',
    tone: 'purple',
  },
  {
    id: 'q-5',
    topicId: 'saling-menghargai',
    topicLabel: 'Saling Menghargai',
    text: 'Mendengarkan teman berbicara tanpa memotong adalah cara paling sederhana menunjukkan bahwa pendapat dan kehadirannya sangat berarti.',
    speakerId: 'dito',
    tone: 'blue',
  },
  {
    id: 'q-6',
    topicId: 'anti-perundungan',
    topicLabel: 'Anti-Perundungan',
    text: 'Candaan yang baik membuat semua orang tertawa bersama. Jika ada satu teman yang terluka atau diam sedih, saatnya berhenti dan meminta maaf.',
    speakerId: 'raka',
    tone: 'pink',
  },
  {
    id: 'q-7',
    topicId: 'persahabatan',
    topicLabel: 'Persahabatan',
    text: 'Persahabatan yang sehat tumbuh dari kejujuran, rasa saling percaya, dan keberanian untuk saling memaafkan saat terjadi salah paham.',
    speakerId: 'dito',
    tone: 'green',
  },
  {
    id: 'q-8',
    topicId: 'kepedulian',
    topicLabel: 'Kepedulian',
    text: 'Empati dimulai ketika kita bertanya dalam hati: "Kalau aku berada di posisinya sekarang, sikap ramah seperti apa yang kuharapkan?"',
    speakerId: 'nisa',
    tone: 'yellow',
  },
  {
    id: 'q-9',
    topicId: 'anti-perundungan',
    topicLabel: 'Anti-Perundungan',
    text: 'Melaporkan perundungan kepada guru bukan sikap mengadu, melainkan wujud kepedulian dan keberanian untuk menjaga keselamatan teman.',
    speakerId: 'raka',
    tone: 'pink',
  },
];

// =========================================================================
// CERITA INSPIRATIF (4 CERITA PENDEK KEHIDUPAN SISWA SMP)
// =========================================================================
export const INSPIRATIONAL_STORIES: InspirationalStory[] = [
  {
    id: 'cerita-membantu-teman',
    order: 1,
    themeLabel: 'Membantu Teman',
    title: 'Catatan Rapi untuk Fajar',
    readTime: '2 menit baca',
    summary:
      'Ketika Fajar absen empat hari karena sakit menjelang ulangan IPA, sebuah langkah kecil dari teman sebangkunya mengubah rasa cemas menjadi semangat.',
    paragraphs: [
      'Sudah empat hari bangku di sebelah Nisa kosong karena Fajar terserang demam. Padahal, Senin depan kelas VIII-A akan mengadakan ulangan harian IPA bab Sistem Pencernaan. Beberapa materi penting baru saja dijelaskan Bu Sari di papan tulis.',
      'Sepulang sekolah, Nisa merapikan catatannya dengan spidol warna lembut agar mudah dibaca, lalu memfoto tiap halaman dan mengirimkannya ke Fajar disertai pesan hangat: "Semoga cepat pulih ya, Jar! Kalau ada bagian yang masih bikin bingung, nanti kita belajar bareng pas kamu sudah sehat."',
      'Keesokan paginya saat Fajar kembali masuk dengan wajah masih sedikit cemas, Nisa meluangkan waktu lima belas menit saat istirahat untuk menjelaskan diagram yang sempat terlewat. Fajar tersenyum lega. "Terima kasih banyak ya, Nis. Aku sempat takut ketinggalan jauh, tapi catatanmu bikin aku berani ikut ulangan."',
    ],
    moralLesson:
      'Kepedulian tidak selalu butuh hal besar. Membagikan catatan dan meluangkan waktu belajar bersama bisa menghilangkan rasa cemas teman yang sedang kesulitan.',
    guideId: 'nisa',
    tone: 'yellow',
    imageSrc: '/src/assets/images/misi_peduli_1796776162502.jpg',
    imageAlt: 'Ilustrasi siswi SMP membantu temannya mengumpulkan dan berbagi buku catatan di koridor sekolah',
  },
  {
    id: 'cerita-membela-korban',
    order: 2,
    themeLabel: 'Berani Membela Korban Perundungan',
    title: 'Bangku Istirahat di Ujung Koridor',
    readTime: '2 menit baca',
    summary:
      'Bima, siswa pindahan kelas VII, sering diejek karena masih pendiam. Raka dan Alya memilih untuk tidak tinggal diam.',
    paragraphs: [
      'Di jam istirahat kedua, Raka dan Alya melihat Bima—siswa pindahan kelas VII—duduk menunduk sambil memeluk kotak bekalnya di bangku koridor. Beberapa siswa baru saja menertawakan caranya berbicara yang pelan lalu pergi sambil berbisik.',
      'Alih-alih pura-pura tidak melihat, Raka langsung menghampiri Bima bersama Alya. "Hai Bim! Boleh kami duduk di sini? Bekalmu kelihatannya enak banget, yuk makan bareng di taman biar lebih adem," ajak Raka dengan suara ramah. Wajah Bima yang semula tegang perlahan melunak.',
      'Setelah memastikan Bima merasa lebih tenang, Raka dan Alya juga menceritakan kejadian ejekan tadi secara sopan kepada Bu Rina, guru BK sekolah mereka. Berkat langkah berani namun aman itu, para siswa yang mengejek diajak berdialog secara edukatif dan Bima kini memiliki banyak teman baru.',
    ],
    moralLesson:
      'Menjadi saksi yang peduli (upstander) dimulai dari keberanian menemani korban dan melapor ke guru. Kehadiran satu sahabat saja bisa membuat korban tidak lagi merasa sendirian.',
    guideId: 'raka',
    tone: 'pink',
    imageSrc: '/src/assets/images/cerita_inspiratif_membela_1796777286263.jpg',
    imageAlt: 'Ilustrasi siswa dan siswi SMP menghampiri dan mengajak teman yang duduk sendirian di bangku koridor untuk makan siang bersama',
  },
  {
    id: 'cerita-menghargai-perbedaan',
    order: 3,
    themeLabel: 'Menghargai Perbedaan',
    title: 'Poster Pelangi dari Empat Daerah',
    readTime: '2 menit baca',
    summary:
      'Empat siswa SMP dengan latar budaya dan gaya gambar berbeda awalnya ragu bisa kompak—hingga mereka mencoba saling mendengarkan.',
    paragraphs: [
      'Menjelang lomba mading bertema "Sekolahku Rumah Keduaku", kelompok Alya terdiri dari empat siswa dengan minat dan asal daerah yang beragam: ada yang jago melukis motif batik, ada yang mahir menulis puisi, ada yang suka menggambar pemandangan pegunungan, dan ada pula yang teliti menata warna.',
      'Di pertemuan pertama, mereka sempat bingung menentukan satu konsep saja. Namun Alya mengusulkan, "Kenapa nggak kita gabungkan semua keahlian kita jadi satu poster besar?" Semua anggota langsung bersemangat mendengarkan ide satu sama lain tanpa ada yang merasa paling benar.',
      'Hasilnya sungguh menakjubkan: sebuah poster ceria bergambar jembatan pelangi, gedung SMP, dan siswa-siswi dari berbagai budaya yang bergandengan tangan. Mereka bukan hanya memenangkan apresiasi juri, tetapi juga menemukan betapa serunya bekerja sama di tengah perbedaan.',
    ],
    moralLesson:
      'Perbedaan bakat, budaya, dan sudut pandang bukanlah penghalang, melainkan kekuatan besar ketika setiap anggota kelompok saling menghargai.',
    guideId: 'alya',
    tone: 'blue',
    imageSrc: '/src/assets/images/cerita_inspiratif_perbedaan_1796777263872.jpg',
    imageAlt: 'Ilustrasi empat siswa SMP Indonesia dari beragam latar belakang melukis poster pelangi dan sekolah bersama di kelas',
  },
  {
    id: 'cerita-menjaga-persahabatan',
    order: 4,
    themeLabel: 'Menjaga Persahabatan',
    title: 'Obrolan Tenang di Bawah Pohon Mangga',
    readTime: '2 menit baca',
    summary:
      'Salah paham gara-gara pesan singkat di grup kelas hampir merenggangkan persahabatan Dito dan Bagas, sebelum mereka memilih berdialog.',
    paragraphs: [
      'Sore itu Dito merasa kesal karena pesan idenya di grup tugas hanya dibalas "Oke" singkat oleh Bagas. Dito sempat mengira Bagas meremehkan idenya dan hampir menuliskan sindiran di status media sosial.',
      'Tiba-tiba Dito teringat aturan jeda 10 detik yang pernah ia baca di Ruang Belajar. Ia meletakkan ponselnya, menarik napas dalam, dan memutuskan untuk berbicara langsung saja esok pagi di sekolah.',
      'Saat bertemu di bawah pohon mangga halaman sekolah, Dito berkata dengan tenang, "Gas, kemarin aku sempat bingung karena balasanmu singkat, aku kira kamu kurang cocok sama ideku." Bagas langsung tersenyum canggung dan menjelaskan bahwa kemarin ia sedang terburu-buru membantu ibunya di warung. Keduanya pun tertawa lega, saling meminta maaf, dan persahabatan mereka justru semakin erat.',
    ],
    moralLesson:
      'Pesan teks sering tidak menggambarkan perasaan sebenarnya. Berbicara langsung dengan tenang dan jujur jauh lebih baik daripada berprasangka atau menyindir di media sosial.',
    guideId: 'dito',
    tone: 'purple',
    imageSrc: '/src/assets/images/misi_persahabatan_1796776166513.jpg',
    imageAlt: 'Ilustrasi empat siswa SMP tersenyum hangat dan bertukar catatan kebaikan di bawah pohon rindang sekolah',
  },
];

// =========================================================================
// AYO RENUNGKAN (PERTANYAAN REFLEKTIF SEDERHANA)
// =========================================================================
export const REFLECTION_QUESTIONS: ReflectionQuestionItem[] = [
  {
    id: 'ref-1',
    order: 1,
    question:
      'Apakah hari ini ucapan dan candaanku di sekolah membuat semua teman merasa nyaman?',
    promptHint: 'Coba ingat kembali obrolanmu di kelas, kantin, maupun grup chat.',
    guideId: 'alya',
    tone: 'green',
    encouragingReply:
      'Terima kasih sudah jujur pada dirimu sendiri! Menjaga ucapan agar selalu ramah adalah tanda Sahabat Sekolah yang hebat.',
  },
  {
    id: 'ref-2',
    order: 2,
    question:
      'Jika besok aku melihat ada teman yang duduk sendirian atau tampak murung, langkah ramah apa yang bisa kulakukan?',
    promptHint: 'Contoh: menyapa duluan, menanyakan kabarnya, atau mengajaknya bergabung.',
    guideId: 'nisa',
    tone: 'yellow',
    encouragingReply:
      'Rencana yang hangat sekali! Nisa yakin satu sapaan kecilmu akan membuat teman tersebut merasa sangat dihargai.',
  },
  {
    id: 'ref-3',
    order: 3,
    question:
      'Bagaimana sikapku ketika teman dalam satu kelompok memiliki pendapat atau latar belakang yang berbeda dariku?',
    promptHint: 'Apakah aku sudah mendengarkan sampai selesai sebelum menanggapi?',
    guideId: 'raka',
    tone: 'blue',
    encouragingReply:
      'Keren! Raka senang melihatmu terus melatih sikap terbuka dan menghargai setiap suara teman di kelas.',
  },
  {
    id: 'ref-4',
    order: 4,
    question:
      'Apa satu kebiasaan baik yang ingin kujaga mulai minggu ini agar kelasku terasa lebih aman dan menyenangkan?',
    promptHint: 'Bisa tentang piket kelas, membantu teman belajar, atau bebas ejekan.',
    guideId: 'dito',
    tone: 'purple',
    encouragingReply:
      'Mantap! Dito mendukung penuh komitmenmu—kebiasaan kecil yang konsisten membawa perubahan besar di sekolah!',
  },
];

// =========================================================================
// HALAMAN PROFIL — IDENTITAS MEDIA & DAFTAR FITUR
// =========================================================================
export const PROFILE_MEDIA_HERO = {
  kicker: 'Identitas Media Pembelajaran Digital · Sekolah Ramah Anak',
  title: 'PROFIL SAHABAT SEKOLAH',
  slogan: 'Sekolah Aman, Teman Nyaman!',
  description:
    'Sahabat Sekolah adalah media edukasi digital interaktif bertema Sekolah Ramah Anak yang dirancang khusus bagi siswa SMP agar belajar tentang empati, toleransi, anti-perundungan, dan hak anak terasa menyenangkan.',
  imageSrc: '/src/assets/images/profil_media_hero_1796777266600.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito berdiri ramah di depan gedung SMP Indonesia bersama ikon pembelajaran digital',
  caption:
    'Media pembelajaran interaktif berbasis web yang ringan, ramah siswa SMP, dan dapat diakses langsung tanpa login.',
};

export const MEDIA_IDENTITY_FACTS = [
  { label: 'Nama Media', value: 'Sahabat Sekolah' },
  { label: 'Slogan', value: '"Sekolah Aman, Teman Nyaman!"' },
  { label: 'Tema Utama', value: 'Sekolah Ramah Anak' },
  {
    label: 'Sasaran Pengguna',
    value: 'Siswa Sekolah Menengah Pertama (SMP) Kelas VII, VIII, dan IX',
  },
  {
    label: 'Tujuan Media',
    value:
      'Membantu siswa memahami pentingnya menciptakan lingkungan sekolah yang aman, nyaman, inklusif, dan bebas dari perundungan.',
  },
];

export const MEDIA_BENEFITS_PARAGRAPHS = [
  'Sebagai media pembelajaran interaktif, Sahabat Sekolah menyajikan pendidikan karakter Sekolah Ramah Anak melalui perpaduan bacaan terstruktur, video edukatif, permainan berbasis skenario, evaluasi kuis otomatis, aksi kebaikan nyata, serta ruang inspirasi dan refleksi.',
  'Pendekatan visual kartun 2D yang hangat bersama empat karakter pemandu—Alya, Raka, Nisa, dan Dito—membantu siswa SMP memahami konsep penting secara kontekstual, mendorong keterlibatan aktif tanpa rasa bosan, serta dapat digunakan secara mandiri maupun sebagai pendamping diskusi di kelas.',
];

export const MEDIA_FEATURES_LIST: MediaFeatureSummary[] = [
  {
    id: 'beranda',
    order: 1,
    name: 'Beranda',
    description:
      'Halaman pembuka yang memperkenalkan identitas Sahabat Sekolah, slogan, empat karakter pemandu, serta peta menuju seluruh ruang belajar.',
    tone: 'pink',
    guideId: 'alya',
  },
  {
    id: 'tentang',
    order: 2,
    name: 'Tentang Kami',
    description:
      'Memaparkan pengertian, tujuan, prinsip Sekolah Ramah Anak, serta peran Alya, Raka, Nisa, dan Dito sebagai sahabat belajar.',
    tone: 'green',
    guideId: 'nisa',
  },
  {
    id: 'belajar',
    order: 3,
    name: 'Ruang Belajar',
    description:
      'Pusat 6 materi pembelajaran lengkap (Sekolah Ramah Anak, Stop Perundungan, Toleransi, Gotong Royong, Konflik Damai, dan Hak & Kewajiban).',
    tone: 'blue',
    guideId: 'raka',
  },
  {
    id: 'video',
    order: 4,
    name: 'Ruang Video',
    description:
      'Kumpulan video edukasi dari YouTube berdasarkan 6 kategori topik dilengkapi pemutar embed responsif dan rekomendasi pilihan.',
    tone: 'pink',
    guideId: 'alya',
  },
  {
    id: 'bermain',
    order: 5,
    name: 'Ruang Bermain',
    description:
      'Lima permainan edukasi interaktif (Tebak Perilaku, Pasangkan Sikap, Pilih Sikapmu!, Puzzle Sahabat, dan Roda Tantangan) yang langsung bisa dimainkan.',
    tone: 'purple',
    guideId: 'dito',
  },
  {
    id: 'kuis',
    order: 6,
    name: 'Kuis Ceria',
    description:
      'Evaluasi pembelajaran pilihan ganda untuk 6 kategori materi dan Kuis Campuran dengan penilaian otomatis, predikat, dan pembahasan lengkap.',
    tone: 'yellow',
    guideId: 'raka',
  },
  {
    id: 'aksi',
    order: 7,
    name: 'Aksi Sahabat',
    description:
      'Ruang praktik perilaku positif berisi 15 tantangan kebaikan harian, 5 misi mingguan, jurnal kebaikan lokal, dinding apresiasi, dan lencana virtual.',
    tone: 'green',
    guideId: 'nisa',
  },
  {
    id: 'inspirasi',
    order: 8,
    name: 'Pojok Inspirasi',
    description:
      'Kumpulan kata-kata inspiratif, cerita pendek kehidupan SMP, Pesan Hari Ini yang berganti interaktif, serta ruang refleksi "Ayo Renungkan".',
    tone: 'yellow',
    guideId: 'alya',
  },
];

// =========================================================================
// PROFIL PENGEMBANG (DAPAT DIEDIT LOKAL, TANPA MENGARANG DATA PRIBADI BARU)
// =========================================================================
export const DEFAULT_DEVELOPER_PROFILE: DeveloperProfileInfo = {
  developerName: 'Dhiaul Wahdah',
  studyProgram: 'Pendidikan Pancasila dan Kewarganegaraan',
  faculty: 'Fakultas Keguruan dan Ilmu Pendidikan',
  university: 'Universitas PGRI Yogyakarta',
  course: 'Pembelajaran Online',
  lecturer: 'Oktana Wahyu Perdana M.Pd.',
  year: '2026',
  additionalNote: '',
};

const LEGACY_NOTE_PLACEHOLDER = '[Isi informasi tambahan pengembang jika diperlukan]';
const LOCAL_DEVELOPER_PROFILE_KEY = 'sahabat_sekolah_developer_profile_v1';
const LOCAL_REFLECTION_ANSWERS_KEY = 'sahabat_sekolah_inspirasi_refleksi_v1';

export function loadLocalDeveloperProfile(): DeveloperProfileInfo {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return DEFAULT_DEVELOPER_PROFILE;
    }
    const raw = window.localStorage.getItem(LOCAL_DEVELOPER_PROFILE_KEY);
    if (!raw) return DEFAULT_DEVELOPER_PROFILE;
    const parsed = JSON.parse(raw) as Partial<DeveloperProfileInfo>;
    const rawNote =
      typeof parsed.additionalNote === 'string' ? parsed.additionalNote.trim() : '';
    return {
      developerName:
        typeof parsed.developerName === 'string' && parsed.developerName.trim()
          ? parsed.developerName
          : DEFAULT_DEVELOPER_PROFILE.developerName,
      studyProgram:
        typeof parsed.studyProgram === 'string' && parsed.studyProgram.trim()
          ? parsed.studyProgram
          : DEFAULT_DEVELOPER_PROFILE.studyProgram,
      faculty:
        typeof parsed.faculty === 'string' && parsed.faculty.trim()
          ? parsed.faculty
          : DEFAULT_DEVELOPER_PROFILE.faculty,
      university:
        typeof parsed.university === 'string' && parsed.university.trim()
          ? parsed.university
          : DEFAULT_DEVELOPER_PROFILE.university,
      course:
        typeof parsed.course === 'string' && parsed.course.trim()
          ? parsed.course
          : DEFAULT_DEVELOPER_PROFILE.course,
      lecturer:
        typeof parsed.lecturer === 'string' && parsed.lecturer.trim()
          ? parsed.lecturer
          : DEFAULT_DEVELOPER_PROFILE.lecturer,
      year:
        typeof parsed.year === 'string' && parsed.year.trim()
          ? parsed.year
          : DEFAULT_DEVELOPER_PROFILE.year,
      additionalNote: rawNote === LEGACY_NOTE_PLACEHOLDER ? '' : rawNote,
    };
  } catch {
    return DEFAULT_DEVELOPER_PROFILE;
  }
}

export function saveLocalDeveloperProfile(profile: DeveloperProfileInfo): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(
        LOCAL_DEVELOPER_PROFILE_KEY,
        JSON.stringify(profile)
      );
    }
  } catch {
    // Tetap berfungsi normal tanpa LocalStorage.
  }
}

export function loadLocalInspirationReflections(): Record<string, string> {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(LOCAL_REFLECTION_ANSWERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Record<string, string> = {};
    if (parsed && typeof parsed === 'object') {
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string') clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveLocalInspirationReflections(
  notes: Record<string, string>
): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(
        LOCAL_REFLECTION_ANSWERS_KEY,
        JSON.stringify(notes)
      );
    }
  } catch {
    // Tetap berfungsi normal tanpa LocalStorage.
  }
}
