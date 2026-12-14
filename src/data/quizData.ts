import { CharacterId, LearningIconName, PastelTone } from '../types';

export type QuizCategoryId =
  | 'mengenal-sra'
  | 'stop-perundungan'
  | 'toleransi-perbedaan'
  | 'gotong-royong'
  | 'konflik-damai'
  | 'hak-kewajiban'
  | 'campuran';

export type CoreQuizCategoryId = Exclude<QuizCategoryId, 'campuran'>;

export type AnswerOptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuizCategoryInfo {
  id: QuizCategoryId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  questionCount: number;
  guideId: CharacterId;
  tone: PastelTone;
  iconName: LearningIconName | 'shuffle';
  imageSrc: string;
  imageAlt: string;
  relatedMaterialId?: string;
}

export interface QuizQuestion {
  id: string;
  categoryId: CoreQuizCategoryId;
  categoryLabel: string;
  isCaseStudy?: boolean;
  question: string;
  options: Record<AnswerOptionKey, string>;
  correctAnswer: AnswerOptionKey;
  explanation: string;
}

export interface QuizPredicateInfo {
  label:
    | 'Sahabat Super!'
    | 'Sahabat Hebat!'
    | 'Sahabat Cerdas!'
    | 'Sahabat Berkembang!'
    | 'Tetap Semangat!';
  tone: PastelTone;
  motivation: string;
  characterMessages: Record<CharacterId, string>;
}

export interface QuizEvaluationResult {
  categoryId: QuizCategoryId;
  categoryTitle: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  predicate: QuizPredicateInfo;
  details: Array<{
    question: QuizQuestion;
    selectedAnswer: AnswerOptionKey | null;
    isCorrect: boolean;
  }>;
}

export interface LocalQuizRecord {
  bestScore: number;
  lastScore: number;
  predicateLabel: string;
  attempts: number;
}

export type LocalQuizHistory = Partial<Record<QuizCategoryId, LocalQuizRecord>>;

export const QUIZ_HERO = {
  kicker: 'Evaluasi Pembelajaran Interaktif SMP · Sekolah Ramah Anak',
  title: 'KUIS CERIA',
  slogan: 'Uji Pengetahuanmu, Raih Prestasimu!',
  description:
    'Sudah selesai belajar? Sekarang waktunya menguji pemahamanmu! Jawab pertanyaan dengan teliti dan buktikan bahwa kamu adalah Sahabat Sekolah yang hebat!',
  imageSrc: '/src/assets/images/kuis_ceria_hero_1796775611113.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito berseragam SMP sedang mengerjakan kuis bersama dengan ceria di kelas',
  caption:
    'Alya, Raka, Nisa, dan Dito siap menemanimu menguji pemahaman lewat 6 kategori kuis dan Kuis Campuran!',
};

export const QUIZ_RESULT_ART = {
  imageSrc: '/src/assets/images/kuis_hasil_apresiasi_1796775610191.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito merayakan hasil kuis dengan bintang penghargaan dan tepuk tangan hangat di halaman sekolah',
};

export const QUIZ_CATEGORIES: QuizCategoryInfo[] = [
  {
    id: 'mengenal-sra',
    order: 1,
    title: 'Mengenal Sekolah Ramah Anak',
    shortTitle: 'Sekolah Ramah Anak',
    description:
      'Uji pemahamanmu tentang pengertian, tujuan, ciri lingkungan ramah anak, serta peran aktif siswa SMP.',
    questionCount: 10,
    guideId: 'alya',
    tone: 'green',
    iconName: 'school',
    imageSrc: '/src/assets/images/ilustrasi_sekolah_ramah_anak_1796741201358.jpg',
    imageAlt:
      'Ilustrasi siswa SMP Indonesia belajar dengan ramah di taman baca Sekolah Ramah Anak',
    relatedMaterialId: 'mengenal-sra',
  },
  {
    id: 'stop-perundungan',
    order: 2,
    title: 'Stop Perundungan (Bullying)',
    shortTitle: 'Stop Perundungan',
    description:
      'Kenali jenis perundungan fisik, verbal, sosial, dan siber, dampaknya, serta langkah aman menjadi saksi peduli.',
    questionCount: 10,
    guideId: 'raka',
    tone: 'pink',
    iconName: 'shield-ban',
    imageSrc: '/src/assets/images/materi_stop_perundungan_1796772251962.jpg',
    imageAlt: 'Ilustrasi siswa SMP saling mendampingi dan melindungi dari perundungan',
    relatedMaterialId: 'stop-perundungan',
  },
  {
    id: 'toleransi-perbedaan',
    order: 3,
    title: 'Toleransi dan Menghargai Perbedaan',
    shortTitle: 'Toleransi & Perbedaan',
    description:
      'Asah sikap menghargai keberagaman agama, budaya, pendapat, dan penerapannya sesuai nilai Pancasila.',
    questionCount: 10,
    guideId: 'alya',
    tone: 'blue',
    iconName: 'users',
    imageSrc: '/src/assets/images/materi_toleransi_1796772249939.jpg',
    imageAlt: 'Ilustrasi siswa SMP dari berbagai latar belakang saling menghargai di kelas',
    relatedMaterialId: 'toleransi-perbedaan',
  },
  {
    id: 'gotong-royong',
    order: 4,
    title: 'Gotong Royong dan Kepedulian',
    shortTitle: 'Gotong Royong & Peduli',
    description:
      'Evaluasi pemahamanmu tentang kerja sama sukarela, empati kepada teman, piket kelas, dan manfaat kebersamaan.',
    questionCount: 10,
    guideId: 'nisa',
    tone: 'yellow',
    iconName: 'hand-heart',
    imageSrc: '/src/assets/images/materi_gotong_royong_1796772251077.jpg',
    imageAlt: 'Ilustrasi siswa SMP bergotong royong merapikan ruang kelas dan taman',
    relatedMaterialId: 'gotong-royong',
  },
  {
    id: 'konflik-damai',
    order: 5,
    title: 'Menyelesaikan Konflik dengan Damai',
    shortTitle: 'Konflik dengan Damai',
    description:
      'Latih cara bicara sopan (Pesan Aku), langkah dialog, musyawarah adil, dan sikap saling memaafkan.',
    questionCount: 10,
    guideId: 'dito',
    tone: 'purple',
    iconName: 'message-circle-heart',
    imageSrc: '/src/assets/images/materi_konflik_damai_1796772251940.jpg',
    imageAlt: 'Ilustrasi siswa SMP menyelesaikan salah paham secara damai lewat dialog',
    relatedMaterialId: 'konflik-damai',
  },
  {
    id: 'hak-kewajiban',
    order: 6,
    title: 'Hak dan Kewajiban Siswa',
    shortTitle: 'Hak & Kewajiban',
    description:
      'Uji pengetahuanmu mengenai hak perlindungan siswa, kewajiban di sekolah, serta keseimbangan keduanya.',
    questionCount: 10,
    guideId: 'raka',
    tone: 'blue',
    iconName: 'scale',
    imageSrc: '/src/assets/images/materi_hak_kewajiban_1796772253886.jpg',
    imageAlt: 'Ilustrasi siswa SMP berpendapat sopan sesuai kesepakatan kelas',
    relatedMaterialId: 'hak-kewajiban',
  },
];

export const MIXED_QUIZ_CATEGORY: QuizCategoryInfo = {
  id: 'campuran',
  order: 7,
  title: 'Kuis Campuran',
  shortTitle: 'Kuis Campuran',
  description:
    'Tantangan seru yang menggabungkan 10 pertanyaan pilihan acak dari seluruh enam materi Ruang Belajar Sekolah Ramah Anak!',
  questionCount: 10,
  guideId: 'dito',
  tone: 'purple',
  iconName: 'shuffle',
  imageSrc: '/src/assets/images/kuis_campuran_banner_1796775612044.jpg',
  imageAlt:
    'Ilustrasi Alya, Raka, Nisa, dan Dito berdiskusi di meja dengan enam kartu topik Sekolah Ramah Anak',
};

export const ALL_QUIZ_CATEGORIES: QuizCategoryInfo[] = [
  ...QUIZ_CATEGORIES,
  MIXED_QUIZ_CATEGORY,
];

export const QUIZ_CATEGORY_MAP: Record<QuizCategoryId, QuizCategoryInfo> =
  ALL_QUIZ_CATEGORIES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<QuizCategoryId, QuizCategoryInfo>
  );

// =========================================================================
// BANK SOAL STATIS — 60 SOAL UNIK (10 SOAL PER KATEGORI × 6 KATEGORI)
// =========================================================================
export const QUIZ_QUESTIONS_BY_CATEGORY: Record<CoreQuizCategoryId, QuizQuestion[]> = {
  // -----------------------------------------------------------------------
  // KATEGORI 1: MENGENAL SEKOLAH RAMAH ANAK (10 Soal)
  // -----------------------------------------------------------------------
  'mengenal-sra': [
    {
      id: 'sra-1',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      question: 'Apa yang dimaksud dengan Sekolah Ramah Anak (SRA)?',
      options: {
        A: 'Sekolah yang tidak memiliki aturan tata tertib agar siswa bebas berbuat apa saja.',
        B: 'Satuan pendidikan yang menjamin pemenuhan hak dan perlindungan anak agar suasana belajar aman, nyaman, inklusif, dan bebas kekerasan.',
        C: 'Sekolah yang hanya menerima siswa berprestasi akademik tinggi dan memiliki fasilitas mewah.',
        D: 'Sekolah yang mengganti seluruh jam pelajaran dengan kegiatan bermain di lapangan.',
      },
      correctAnswer: 'B',
      explanation:
        'Sekolah Ramah Anak adalah satuan pendidikan yang secara sadar menjamin pemenuhan hak serta perlindungan anak sehingga setiap siswa dapat belajar dengan aman, nyaman, inklusif, sehat, dan bebas dari kekerasan maupun diskriminasi.',
    },
    {
      id: 'sra-2',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      question:
        'Inti utama dari keberhasilan Sekolah Ramah Anak terletak pada hal apa?',
      options: {
        A: 'Gedung bertingkat dan warna cat kelas yang mahal.',
        B: 'Jumlah piala lomba yang dipajang di ruang kepala sekolah.',
        C: 'Budaya saling menghormati antarwarga sekolah sehingga tidak ada siswa yang takut atau terpinggirkan.',
        D: 'Banyaknya tugas rumah yang diberikan setiap hari kepada siswa.',
      },
      correctAnswer: 'C',
      explanation:
        'Sekolah Ramah Anak bukan sekadar bangunan fisik yang bagus, melainkan budaya saling menghormati antara siswa, guru, tenaga kependidikan, dan orang tua agar semua siswa merasa aman dan dihargai.',
    },
    {
      id: 'sra-3',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      question:
        'Manakah di bawah ini yang merupakan salah satu tujuan utama penerapan Sekolah Ramah Anak di jenjang SMP?',
      options: {
        A: 'Mencegah kekerasan fisik, verbal, psikis, perundungan, serta perlakuan tidak adil di sekolah.',
        B: 'Menghapus kerja kelompok supaya siswa bersaing secara individual.',
        C: 'Memisahkan siswa berdasarkan asal daerah dan tingkat nilai rapor.',
        D: 'Membatasi siswa agar tidak menyampaikan pendapat saat diskusi kelas.',
      },
      correctAnswer: 'A',
      explanation:
        'Salah satu tujuan utama Sekolah Ramah Anak adalah mencegah segala bentuk kekerasan, perundungan, dan diskriminasi agar siswa dapat fokus belajar dan berkembang dengan tenang.',
    },
    {
      id: 'sra-4',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      question:
        'Sebuah sekolah disebut "inklusif dan setara" sebagai ciri Sekolah Ramah Anak apabila...',
      options: {
        A: 'Hanya siswa pengurus OSIS yang boleh menggunakan perpustakaan.',
        B: 'Siswa yang pandai berbicara saja yang diperbolehkan bertanya kepada guru.',
        C: 'Hanya kegiatan olahraga tertentu yang mendapat dukungan sekolah.',
        D: 'Semua siswa dengan berbagai latar belakang, hobi, maupun kebutuhan khusus memperoleh kesempatan belajar yang adil.',
      },
      correctAnswer: 'D',
      explanation:
        'Inklusif dan setara berarti setiap siswa—apa pun latar belakang, minat, atau kebutuhannya—diterima dengan baik dan mendapatkan kesempatan belajar yang adil.',
    },
    {
      id: 'sra-5',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      question:
        'Siapakah yang memiliki tanggung jawab mewujudkan budaya Sekolah Ramah Anak?',
      options: {
        A: 'Hanya kepala sekolah dan guru BK saja.',
        B: 'Hanya petugas keamanan dan petugas kebersihan sekolah.',
        C: 'Seluruh warga sekolah, termasuk siswa, guru, tenaga kependidikan, dan orang tua.',
        D: 'Hanya ketua kelas yang bertugas mencatat pelanggaran.',
      },
      correctAnswer: 'C',
      explanation:
        'Mewujudkan Sekolah Ramah Anak adalah kerja bersama seluruh warga sekolah. Sebagai bagian terbesar warga sekolah, siswa SMP justru menjadi penggerak utama suasana pergaulan sehari-hari.',
    },
    {
      id: 'sra-6',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      isCaseStudy: true,
      question:
        'Studi Kasus: Di awal semester, ada siswa pindahan baru masuk ke kelas VII-B. Ia tampak malu dan duduk sendirian saat jam istirahat. Tindakan mana yang paling mencerminkan semangat Sekolah Ramah Anak?',
      options: {
        A: 'Menyapanya lebih dulu dengan ramah, memperkenalkan lingkungan sekolah, lalu mengajaknya bergabung saat istirahat.',
        B: 'Menunggunya menyapa terlebih dahulu agar tidak terkesan ikut campur.',
        C: 'Membicarakannya diam-diam bersama teman sebangku sambil menebak asal sekolahnya.',
        D: 'Membiarkannya sendiri karena ia belum mengenal kebiasaan kelas.',
      },
      correctAnswer: 'A',
      explanation:
        'Menyapa dan menyambut siswa baru secara hangat membantu ia merasa diterima dan aman sejak hari pertama di sekolah.',
    },
    {
      id: 'sra-7',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      question:
        'Apa arti kebiasaan 3S yang sering dianjurkan untuk membangun suasana sekolah yang hangat?',
      options: {
        A: 'Santai, Cepat, dan Senyap.',
        B: 'Senyum, Sapa, dan Salam.',
        C: 'Setuju, Selesai, dan Siap.',
        D: 'Sabar, Sembunyi, dan Semangat.',
      },
      correctAnswer: 'B',
      explanation:
        'Kebiasaan 3S (Senyum, Sapa, Salam) kepada teman, guru, dan petugas sekolah merupakan langkah sederhana namun efektif untuk menumbuhkan rasa saling menghormati.',
    },
    {
      id: 'sra-8',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      isCaseStudy: true,
      question:
        'Studi Kasus: Saat menyusun kesepakatan kelas bersama wali kelas, siswa diberi kesempatan mengusulkan aturan positif. Usulan mana yang paling mendukung Sekolah Ramah Anak?',
      options: {
        A: 'Menghukum teman yang salah menjawab dengan berdiri di depan kelas sambil ditertawakan.',
        B: 'Melarang siswa pendiam menyampaikan pendapat saat kerja kelompok.',
        C: 'Saling mendengarkan saat teman presentasi dan tidak menertawakan teman yang sedang belajar dari kesalahan.',
        D: 'Membiarkan sampah di laci meja hingga akhir minggu.',
      },
      correctAnswer: 'C',
      explanation:
        'Kesepakatan kelas yang positif mendorong sikap saling mendengarkan dan menciptakan ruang aman bagi siswa untuk berani mencoba tanpa takut ditertawakan.',
    },
    {
      id: 'sra-9',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      isCaseStudy: true,
      question:
        'Studi Kasus: Kamu menemukan salah satu kursi di kelas kakinya patah dan ujung kayunya tajam sehingga bisa melukai teman. Langkah paling tepat adalah...',
      options: {
        A: 'Memindahkannya ke meja teman lain agar bukan kamu yang memakainya.',
        B: 'Membiarkannya saja karena bukan kamu yang merusaknya.',
        C: 'Memotretnya untuk dijadikan bahan candaan di grup pesan.',
        D: 'Menyingkirkannya sementara ke sudut aman lalu segera melaporkannya kepada wali kelas atau petugas sarana sekolah.',
      },
      correctAnswer: 'D',
      explanation:
        'Ciri sekolah yang ramah anak mencakup keamanan fisik. Melaporkan fasilitas rusak mencegah cedera dan menunjukkan kepedulian bersama.',
    },
    {
      id: 'sra-10',
      categoryId: 'mengenal-sra',
      categoryLabel: 'Mengenal Sekolah Ramah Anak',
      question:
        'Ketika seorang siswa merasa tidak aman atau menghadapi masalah berat di sekolah, saluran bantuan ramah anak yang tepat untuk bercerita adalah...',
      options: {
        A: 'Wali kelas, guru BK, guru piket, atau orang tua.',
        B: 'Akun media sosial anonim agar cepat menjadi perbincangan ramai.',
        C: 'Menyimpannya sendirian dan berhenti masuk sekolah tanpa kabar.',
        D: 'Menyebarkan keluhan ke semua grup chat kelas lain.',
      },
      correctAnswer: 'A',
      explanation:
        'Sekolah Ramah Anak menyediakan saluran pendampingan tepercaya seperti wali kelas, guru BK, dan orang tua yang siap mendengarkan serta melindungi siswa.',
    },
  ],

  // -----------------------------------------------------------------------
  // KATEGORI 2: STOP PERUNDUNGAN (BULLYING) (10 Soal)
  // -----------------------------------------------------------------------
  'stop-perundungan': [
    {
      id: 'bul-1',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      question:
        'Bagaimana cara paling jelas membedakan candaan sehat dengan perundungan (bullying)?',
      options: {
        A: 'Candaan hanya terjadi di jam istirahat, sedangkan perundungan terjadi di dalam kelas.',
        B: 'Dalam candaan sehat semua pihak merasa senang dan nyaman, sedangkan dalam perundungan korban merasa sedih, malu, takut, atau tertekan.',
        C: 'Perundungan selalu dilakukan oleh kakak kelas, sedangkan candaan dilakukan teman sekelas.',
        D: 'Candaan menggunakan suara pelan, sedangkan perundungan menggunakan suara keras.',
      },
      correctAnswer: 'B',
      explanation:
        'Indikator utamanya adalah reaksi semua pihak: candaan sehat membuat semuanya tertawa nyaman, sedangkan perundungan dilakukan sengaja untuk menyakiti atau merendahkan sehingga korban terluka.',
    },
    {
      id: 'bul-2',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      question:
        'Menyembunyikan tas teman secara sengaja, mendorong, atau menjegal kaki teman saat berjalan termasuk bentuk perundungan...',
      options: {
        A: 'Perundungan fisik.',
        B: 'Perundungan verbal.',
        C: 'Perundungan sosial.',
        D: 'Perundungan siber.',
      },
      correctAnswer: 'A',
      explanation:
        'Perundungan fisik melibatkan kontak tubuh yang menyakiti atau tindakan merusak dan menyembunyikan barang milik orang lain secara sengaja.',
    },
    {
      id: 'bul-3',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      question:
        'Memberi julukan merendahkan tentang bentuk tubuh atau mengejek nama orang tua teman termasuk jenis perundungan...',
      options: {
        A: 'Perundungan fisik.',
        B: 'Perundungan siber.',
        C: 'Perundungan verbal.',
        D: 'Perundungan lingkungan.',
      },
      correctAnswer: 'C',
      explanation:
        'Perundungan verbal dilakukan melalui ucapan yang menyakitkan, seperti mengejek, menghina, membentak, atau memberi julukan yang merendahkan.',
    },
    {
      id: 'bul-4',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      question:
        'Sengaja mengajak teman-teman lain mengucilkan seseorang dari kelompok belajar dan menyebarkan gosip palsu tentangnya disebut...',
      options: {
        A: 'Perundungan fisik.',
        B: 'Perundungan akademik.',
        C: 'Candaan kelompok.',
        D: 'Perundungan sosial (relasional).',
      },
      correctAnswer: 'D',
      explanation:
        'Perundungan sosial atau relasional bertujuan merusak hubungan pertemanan dan reputasi seseorang melalui pengucilan maupun penyebaran gosip.',
    },
    {
      id: 'bul-5',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      isCaseStudy: true,
      question:
        'Studi Kasus: Di grup chat kelas VIII, seseorang membuat stiker ejekan dari foto wajah temannya tanpa izin lalu mengirimnya berulang kali. Perilaku ini tergolong...',
      options: {
        A: 'Kreativitas digital yang wajar antarremaja.',
        B: 'Perundungan siber (cyberbullying) yang dapat mempermalukan dan melukai perasaan teman.',
        C: 'Cara efektif membuat suasana grup menjadi akrab.',
        D: 'Bentuk kerja sama dokumentasi kelas.',
      },
      correctAnswer: 'B',
      explanation:
        'Membuat meme atau stiker ejekan tanpa izin serta menyebarkannya di ruang digital merupakan bentuk cyberbullying yang melanggar privasi dan menyakiti korban.',
    },
    {
      id: 'bul-6',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      question:
        'Berikut ini yang merupakan dampak nyata perundungan bagi korban adalah...',
      options: {
        A: 'Meningkatnya rasa percaya diri dan keberanian tampil di depan umum.',
        B: 'Bertambahnya teman akrab di lingkungan sekolah.',
        C: 'Rasa cemas, turunnya kepercayaan diri, sulit berkonsentrasi belajar, hingga menarik diri dari pergaulan.',
        D: 'Menjadi lebih bersemangat berangkat ke sekolah setiap pagi.',
      },
      correctAnswer: 'C',
      explanation:
        'Perundungan meninggalkan luka psikologis yang serius, mulai dari kecemasan, penurunan fokus belajar, hingga hilangnya rasa aman di sekolah.',
    },
    {
      id: 'bul-7',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      question:
        'Apa maksud dari menjadi "upstander" (saksi yang peduli) saat menyaksikan perundungan?',
      options: {
        A: 'Ikut tertawa agar tidak menjadi sasaran pelaku.',
        B: 'Merekam kejadian dari dekat supaya mendapat banyak penonton di media sosial.',
        C: 'Pura-pura tidak melihat dan langsung meninggalkan lokasi tanpa berbuat apa pun.',
        D: 'Tidak mendukung pelaku, membantu atau mendampingi korban dengan cara aman, dan melaporkan kejadian kepada guru tepercaya.',
      },
      correctAnswer: 'D',
      explanation:
        'Upstander adalah saksi yang berani peduli dengan tidak menertawakan pelaku, mendampingi korban secara aman, dan melapor ke guru.',
    },
    {
      id: 'bul-8',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      question:
        'Dalam materi Ruang Belajar, rumus 3B yang dapat diingat saat melihat perundungan adalah...',
      options: {
        A: 'Berhenti ikut menertawakan, Bantu/dampingi korban secara aman, dan Beritahu guru tepercaya.',
        B: 'Berteriak keras, Balas memukul, dan Biarkan saja.',
        C: 'Bersembunyi, Berbisik, dan Berpindah kelas.',
        D: 'Bercanda, Berfoto, dan Bagikan ke grup.',
      },
      correctAnswer: 'A',
      explanation:
        'Rumus 3B (Berhenti ikut menertawakan, Bantu korban secara aman, Beritahu guru tepercaya) membantu siswa bertindak bijak dan aman saat menyaksikan perundungan.',
    },
    {
      id: 'bul-9',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      isCaseStudy: true,
      question:
        'Studi Kasus: Kamu menerima komentar kasar berulang kali dari akun tidak dikenal di media sosial sekolah. Langkah paling aman dan bijak adalah...',
      options: {
        A: 'Membalas dengan kata-kata yang lebih kasar agar pelaku jera.',
        B: 'Menghapus semua bukti dan menyimpannya sendirian karena merasa malu.',
        C: 'Tidak terpancing membalas, menyimpan tangkapan layar sebagai bukti, memblokir akun tersebut, dan melapor ke orang tua atau guru BK.',
        D: 'Mengajak teman-teman lain untuk menyerang balik akun pelaku di kolom komentar.',
      },
      correctAnswer: 'C',
      explanation:
        'Menyimpan bukti tangkapan layar, tidak membalas kasar, memblokir pelaku, dan meminta pendampingan orang tua atau guru BK adalah cara paling aman menangani cyberbullying.',
    },
    {
      id: 'bul-10',
      categoryId: 'stop-perundungan',
      categoryLabel: 'Stop Perundungan (Bullying)',
      isCaseStudy: true,
      question:
        'Studi Kasus: Saat pulang sekolah, kamu melihat tas seorang adik kelas VII disembunyikan dan ia ditertawakan oleh beberapa siswa. Tindakan aman yang sebaiknya kamu lakukan adalah...',
      options: {
        A: 'Ikut berdiri menonton supaya tahu kelanjutannya.',
        B: 'Membantu mencarikan tasnya, mengajaknya menjauh bersama ke area dekat guru, lalu mendampinginya melapor ke guru piket atau guru BK.',
        C: 'Menyuruh adik kelas itu berkelahi balik agar dianggap berani.',
        D: 'Membiarkannya karena ia bukan teman satu kelasmu.',
      },
      correctAnswer: 'B',
      explanation:
        'Membantu dan mendampingi adik kelas menuju area aman serta melapor kepada guru piket atau guru BK adalah bentuk perlindungan yang peduli dan bertanggung jawab.',
    },
  ],

  // -----------------------------------------------------------------------
  // KATEGORI 3: TOLERANSI DAN MENGHARGAI PERBEDAAN (10 Soal)
  // -----------------------------------------------------------------------
  'toleransi-perbedaan': [
    {
      id: 'tol-1',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      question: 'Apa arti sikap toleransi dalam kehidupan sehari-hari di sekolah?',
      options: {
        A: 'Memaksa semua teman memiliki hobi dan pendapat yang sama.',
        B: 'Saling menghormati, menerima, dan menghargai perbedaan yang dimiliki orang lain tanpa merendahkan mereka.',
        C: 'Menjauhi teman yang berbeda kebiasaan supaya tidak terjadi salah paham.',
        D: 'Selalu menyetujui perilaku yang salah demi menjaga hubungan baik.',
      },
      correctAnswer: 'B',
      explanation:
        'Toleransi berarti menghormati dan memperlakukan setiap orang secara bermartabat meskipun memiliki latar belakang, keyakinan, atau pendapat yang berbeda.',
    },
    {
      id: 'tol-2',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      question:
        'Berikut ini yang termasuk bentuk keberagaman yang umum kita jumpai di kelas SMP adalah...',
      options: {
        A: 'Keberagaman agama, suku, bahasa daerah, sifat kepribadian, minat, serta gaya belajar.',
        B: 'Semua siswa harus menyukai mata pelajaran yang sama.',
        C: 'Hanya perbedaan tinggi badan saja.',
        D: 'Hanya perbedaan warna tas sekolah.',
      },
      correctAnswer: 'A',
      explanation:
        'Kelas SMP Indonesia kaya akan keberagaman agama, suku, tradisi, kepribadian, gaya belajar, hingga minat dan bakat setiap siswa.',
    },
    {
      id: 'tol-3',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      isCaseStudy: true,
      question:
        'Studi Kasus: Saat jam istirahat, beberapa teman yang berbeda agama sedang menjalankan ibadah dengan tenang di ruang ibadah sekolah. Sikap toleransi yang tepat adalah...',
      options: {
        A: 'Mengintip dari jendela sambil bercanda dengan suara keras.',
        B: 'Mengajak mereka mengobrol sebelum ibadahnya selesai.',
        C: 'Menjaga ketenangan di sekitar ruang ibadah dan memberi mereka kesempatan beribadah dengan khusyuk.',
        D: 'Meminta mereka beribadah di rumah saja.',
      },
      correctAnswer: 'C',
      explanation:
        'Menjaga ketenangan dan menghormati waktu ibadah teman berbeda agama merupakan wujud nyata toleransi beragama di sekolah.',
    },
    {
      id: 'tol-4',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      question:
        'Saat berdiskusi kelompok dan kamu kurang setuju dengan usulan teman, kalimat mana yang paling menunjukkan sikap menghargai pendapat?',
      options: {
        A: '"Idemu aneh banget, lebih baik pakai punyaku saja!"',
        B: '"Kamu tidak usah ikut mengusulkan karena selalu salah."',
        C: '"Terserah kamu deh, aku tidak mau ikut mengerjakan lagi."',
        D: '"Idemu menarik, bagaimana kalau kita tambahkan sedikit rincian agar makin lengkap?"',
      },
      correctAnswer: 'D',
      explanation:
        'Menanggapi isi ide secara santun dan membangun menunjukkan rasa hormat tanpa menyerang pribadi teman.',
    },
    {
      id: 'tol-5',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      isCaseStudy: true,
      question:
        'Studi Kasus: Guru membagi kelompok proyek IPS secara acak. Kamu dipasangkan dengan teman yang belum terlalu akrab dan memiliki hobi berbeda darimu. Sikap terbaikmu adalah...',
      options: {
        A: 'Menerima pembagian kelompok dengan terbuka, berkenalan baik, dan bekerja sama memanfaatkan kelebihan masing-masing.',
        B: 'Meminta pindah kelompok secara diam-diam agar hanya bersama sahabat dekat.',
        C: 'Mengerjakan seluruh tugas sendirian tanpa mengajak mereka berdiskusi.',
        D: 'Mengeluh di depan kelas bahwa pembagian kelompoknya tidak adil.',
      },
      correctAnswer: 'A',
      explanation:
        'Mau bekerja sama dengan siapa saja dalam kelompok acak melatih toleransi, memperluas pertemanan, dan membuka sudut pandang baru.',
    },
    {
      id: 'tol-6',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      question:
        'Semboyan bangsa Indonesia "Bhinneka Tunggal Ika" mengajarkan siswa SMP bahwa...',
      options: {
        A: 'Semua perbedaan daerah harus dihapus agar seragam.',
        B: 'Meskipun berbeda-beda latar belakang, budaya, dan keyakinan, kita tetap satu kesatuan yang saling menguatkan.',
        C: 'Siswa sebaiknya hanya berteman dengan yang berasal dari daerah yang sama.',
        D: 'Perbedaan selalu menjadi penyebab perpecahan yang tidak bisa dicegah.',
      },
      correctAnswer: 'B',
      explanation:
        'Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu jua—keberagaman adalah kekayaan yang mempererat persatuan.',
    },
    {
      id: 'tol-7',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      question:
        'Menghormati kebebasan beribadah teman yang berbeda agama di sekolah merupakan pengamalan nilai Pancasila, khususnya...',
      options: {
        A: 'Sila Ketiga.',
        B: 'Sila Keempat.',
        C: 'Sila Pertama.',
        D: 'Sila Kelima.',
      },
      correctAnswer: 'C',
      explanation:
        'Sila Pertama Pancasila (Ketuhanan Yang Maha Esa) mengajarkan sikap saling menghormati kebebasan menjalankan ibadah sesuai agama dan kepercayaan masing-masing.',
    },
    {
      id: 'tol-8',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      isCaseStudy: true,
      question:
        'Studi Kasus: Seorang teman memiliki logat bahasa daerah yang khas saat membaca puisi di depan kelas. Sikap yang mencerminkan toleransi adalah...',
      options: {
        A: 'Menirukan logatnya setelah pelajaran selesai untuk bahan tertawaan.',
        B: 'Memintanya berhenti berbicara sampai logatnya hilang.',
        C: 'Berbisik-bisik kepada teman sebangku sambil tertawa kecil.',
        D: 'Mendengarkan penampilannya dengan sopan, memberi tepuk tangan apresiasi, dan menghargai kekayaan budaya daerahnya.',
      },
      correctAnswer: 'D',
      explanation:
        'Logat daerah adalah bagian dari identitas budaya Indonesia yang patut dihormati, bukan dijadikan bahan ejekan.',
    },
    {
      id: 'tol-9',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      question:
        'Menghargai perbedaan pendapat melalui musyawarah untuk mengambil keputusan kelas selaras dengan nilai Pancasila pada...',
      options: {
        A: 'Sila Keempat.',
        B: 'Sila Pertama.',
        C: 'Sila Kedua.',
        D: 'Sila Ketiga.',
      },
      correctAnswer: 'A',
      explanation:
        'Sila Keempat Pancasila menekankan kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan, termasuk menghargai pendapat saat rapat kelas.',
    },
    {
      id: 'tol-10',
      categoryId: 'toleransi-perbedaan',
      categoryLabel: 'Toleransi dan Menghargai Perbedaan',
      question:
        'Apa manfaat utama ketika sikap toleransi tumbuh dengan baik di lingkungan SMP?',
      options: {
        A: 'Tidak ada lagi siswa yang berani mengemukakan ide berbeda.',
        B: 'Suasana kelas menjadi rukun, inklusif, kaya sudut pandang, dan semua siswa merasa betah belajar bersama.',
        C: 'Semua siswa dipaksa memilih ekstrakurikuler yang sama.',
        D: 'Tugas sekolah menjadi lebih sedikit setiap harinya.',
      },
      correctAnswer: 'B',
      explanation:
        'Toleransi menciptakan suasana kelas yang harmonis dan inklusif, sehingga setiap siswa merasa dihargai dan termotivasi belajar.',
    },
  ],

  // -----------------------------------------------------------------------
  // KATEGORI 4: GOTONG ROYONG DAN KEPEDULIAN (10 Soal)
  // -----------------------------------------------------------------------
  'gotong-royong': [
    {
      id: 'gr-1',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      question: 'Apa yang dimaksud dengan gotong royong?',
      options: {
        A: 'Menyerahkan seluruh pekerjaan kelas kepada satu orang yang paling rajin.',
        B: 'Bekerja bersama-sama secara sukarela dan saling membantu untuk mencapai tujuan demi kebaikan bersama.',
        C: 'Bekerja membantu teman hanya jika dijanjikan hadiah atau nilai tambahan.',
        D: 'Bersaing menyelesaikan tugas paling cepat tanpa memedulikan anggota tim lain.',
      },
      correctAnswer: 'B',
      explanation:
        'Gotong royong adalah kerja bersama secara sukarela dan saling membantu untuk kepentingan bersama dengan semangat kebersamaan.',
    },
    {
      id: 'gr-2',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      question:
        'Kepedulian terhadap sesama lahir dari kemampuan memahami dan merasakan posisi orang lain. Kemampuan ini disebut...',
      options: {
        A: 'Empati.',
        B: 'Egoisme.',
        C: 'Kompetisi.',
        D: 'Apatisme.',
      },
      correctAnswer: 'A',
      explanation:
        'Empati adalah kemampuan menempatkan diri di posisi orang lain sehingga kita tergerak untuk peduli dan memberi dukungan yang tepat.',
    },
    {
      id: 'gr-3',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      isCaseStudy: true,
      question:
        'Studi Kasus: Teman sebangkumu tidak masuk sekolah selama tiga hari karena demam. Cara paling peduli yang bisa kamu lakukan adalah...',
      options: {
        A: 'Membiarkannya mencari catatan sendiri ketika nanti sudah sembuh.',
        B: 'Mengeluh karena tidak ada teman mengobrol di kelas.',
        C: 'Menanyakan kabarnya dengan ramah, mengirimkan foto catatan pelajaran yang rapi, dan membantu menjelaskan tugas yang tertinggal.',
        D: 'Menceritakan bahwa ia tertinggal banyak ulangan agar ia semakin cemas.',
      },
      correctAnswer: 'C',
      explanation:
        'Menanyakan kabar dan membantu membagikan catatan pelajaran adalah bentuk kepedulian tulus yang membuat teman merasa didukung saat sedang sakit.',
    },
    {
      id: 'gr-4',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      question:
        'Manakah contoh bantuan belajar yang benar dan mendidik ketika teman belum memahami materi Matematika?',
      options: {
        A: 'Memberinya contekan jawaban saat ulangan berlangsung.',
        B: 'Mengerjakan seluruh buku tugasnya tanpa mengajarinya.',
        C: 'Menertawakannya karena soal tersebut menurutmu mudah.',
        D: 'Mengajaknya belajar bersama dan menjelaskan langkah pengerjaan soal sampai ia paham.',
      },
      correctAnswer: 'D',
      explanation:
        'Bantuan belajar terbaik adalah menjelaskan cara memahami materi bersama, bukan memberi contekan yang merusak kejujuran dan tidak membuatnya paham.',
    },
    {
      id: 'gr-5',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      isCaseStudy: true,
      question:
        'Studi Kasus: Saat kegiatan kerja bakti Jumat Bersih di halaman sekolah, beberapa pot tanaman perlu disiram dan daun kering perlu disapu. Sikap gotong royong yang baik adalah...',
      options: {
        A: 'Langsung berbagi peran secara adil bersama teman tanpa saling menyuruh, lalu merapikan alat kembali setelah selesai.',
        B: 'Duduk di pinggir lapangan sambil menunggu guru memperhatikan baru ikut bekerja.',
        C: 'Hanya mengarahkan teman lain bekerja tanpa ikut memegang alat kebersihan.',
        D: 'Pulang lebih awal sebelum halaman sekolah selesai dibersihkan.',
      },
      correctAnswer: 'A',
      explanation:
        'Dalam gotong royong, setiap anggota mengambil peran secara sukarela dan adil sehingga lingkungan sekolah cepat bersih dan rapi.',
    },
    {
      id: 'gr-6',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      question:
        'Saat mengerjakan proyek kelompok IPA, prinsip kerja sama yang paling adil adalah...',
      options: {
        A: 'Membiarkan ketua kelompok mengerjakan semuanya agar hasilnya seragam.',
        B: 'Membagi tugas secara merata sesuai kemampuan setiap anggota dan menghargai kontribusi masing-masing.',
        C: 'Menulis nama teman yang tidak ikut bekerja tanpa mengingatkannya terlebih dahulu.',
        D: 'Mengeluarkan anggota yang pendiam tanpa memberinya peran.',
      },
      correctAnswer: 'B',
      explanation:
        'Pembagian tugas yang merata dan jelas memastikan seluruh anggota belajar, berkontribusi, dan merasa dihargai usahanya.',
    },
    {
      id: 'gr-7',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      isCaseStudy: true,
      question:
        'Studi Kasus: Salah satu teman satu kelompok presentasimu terlihat sangat gugup sebelum tampil di depan kelas. Bentuk dukungan paling peduli adalah...',
      options: {
        A: 'Mengingatkannya terus-menerus bahwa jika ia salah, nilai kelompok akan turun.',
        B: 'Menyuruhnya diam saja di belakang dan tidak perlu bicara.',
        C: 'Menyemangatinya dengan tenang, berlatih singkat bersama sebelum maju, dan memberi tepuk tangan hangat setelah ia berbicara.',
        D: 'Menertawakan tangannya yang gemetar agar suasana mencair.',
      },
      correctAnswer: 'C',
      explanation:
        'Dukungan emosional, latihan singkat bersama, dan apresiasi hangat membantu mengurangi rasa gugup teman dan menumbuhkan rasa percaya dirinya.',
    },
    {
      id: 'gr-8',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      question:
        'Jika seorang teman mengeluh pusing dan wajahnya tampak pucat saat jam pelajaran olahraga, tindakan kepedulian yang paling tepat adalah...',
      options: {
        A: 'Memintanya tetap berlari agar tidak tertinggal nilai.',
        B: 'Meninggalkannya duduk sendirian di tengah lapangan panas.',
        C: 'Memberinya minuman dingin tanpa memberitahu guru.',
        D: 'Segera melapor kepada guru olahraga dan menemaninya berjalan pelan menuju ruang UKS.',
      },
      correctAnswer: 'D',
      explanation:
        'Melapor kepada guru dan menemani teman ke UKS memastikan ia segera memperoleh penanganan kesehatan yang tepat dan aman.',
    },
    {
      id: 'gr-9',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      question:
        'Mengapa gotong royong membuat pekerjaan seperti piket kelas terasa jauh lebih ringan?',
      options: {
        A: 'Karena beban tugas dibagi bersama sehingga pekerjaan selesai lebih cepat, rapi, dan penuh kebersamaan.',
        B: 'Karena setiap siswa cukup membersihkan mejanya sendiri saja.',
        C: 'Karena petugas kebersihan yang akan menggantikan piket.',
        D: 'Karena kelas tidak perlu disapu setiap hari.',
      },
      correctAnswer: 'A',
      explanation:
        'Ketika semua anggota regu piket bekerja sama, pekerjaan berat terbagi rata sehingga selesai lebih cepat dan terasa menyenangkan.',
    },
    {
      id: 'gr-10',
      categoryId: 'gotong-royong',
      categoryLabel: 'Gotong Royong dan Kepedulian',
      question:
        'Salah satu manfaat jangka panjang dari membiasakan gotong royong dan kepedulian di sekolah adalah...',
      options: {
        A: 'Memperlebar jarak antarkelompok pertemanan di kelas.',
        B: 'Menumbuhkan rasa memiliki bersama terhadap fasilitas sekolah dan mempererat persahabatan antarsiswa.',
        C: 'Menghilangkan kebutuhan akan jadwal pelajaran.',
        D: 'Membuat siswa hanya mau membantu teman satu geng.',
      },
      correctAnswer: 'B',
      explanation:
        'Gotong royong mempererat persahabatan lintas kelompok dan menumbuhkan rasa memiliki bersama sehingga semua warga sekolah ikut merawat lingkungan.',
    },
  ],

  // -----------------------------------------------------------------------
  // KATEGORI 5: MENYELESAIKAN KONFLIK DENGAN DAMAI (10 Soal)
  // -----------------------------------------------------------------------
  'konflik-damai': [
    {
      id: 'kon-1',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      question:
        'Bagaimana cara pandang yang tepat terhadap konflik atau perbedaan pendapat antarteman di SMP?',
      options: {
        A: 'Konflik berarti persahabatan harus langsung berakhir selamanya.',
        B: 'Konflik adalah hal wajar dalam interaksi manusia dan dapat melatih kedewasaan jika diselesaikan dengan damai.',
        C: 'Konflik hanya terjadi pada siswa yang tidak sopan.',
        D: 'Konflik harus dimenangkan dengan suara paling keras.',
      },
      correctAnswer: 'B',
      explanation:
        'Perbedaan pendapat adalah hal manusiawi. Jika dikelola melalui dialog yang tenang, konflik justru membantu kita memahami sudut pandang teman dan tumbuh lebih dewasa.',
    },
    {
      id: 'kon-2',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      question:
        'Manakah di bawah ini yang sering menjadi penyebab salah paham atau konflik antarteman di SMP?',
      options: {
        A: 'Salah menafsirkan nada pesan singkat di chat, pembagian tugas tidak adil, atau mudah percaya gosip tanpa klarifikasi.',
        B: 'Saling mendengarkan cerita dengan penuh perhatian.',
        C: 'Menanyakan maksud teman secara langsung dengan sopan.',
        D: 'Membagi tugas piket kelas secara adil.',
      },
      correctAnswer: 'A',
      explanation:
        'Kurangnya komunikasi langsung, salah tafsir pesan teks, dan kabar burung tanpa klarifikasi sering memicu salah paham antarteman.',
    },
    {
      id: 'kon-3',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      question:
        'Apa fungsi aturan "jeda 10 detik" sebelum membalas ucapan atau pesan yang membuatmu kesal?',
      options: {
        A: 'Untuk memikirkan kata sindiran yang lebih tajam.',
        B: 'Agar teman mengira kamu tidak peduli padanya.',
        C: 'Untuk menarik napas dan menenangkan emosi agar tidak mengucapkan kata kasar yang melukai teman.',
        D: 'Supaya bisa langsung meninggalkan grup kelas.',
      },
      correctAnswer: 'C',
      explanation:
        'Memberi jeda sejenak membantu menurunkan emosi sesaat sehingga kita dapat merespons dengan kepala dingin dan bahasa yang sopan.',
    },
    {
      id: 'kon-4',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      question:
        'Contoh kalimat yang menggunakan teknik "Pesan Aku" (I-Message) secara sopan dan asertif adalah...',
      options: {
        A: '"Kamu itu egois banget, tidak pernah mau mendengarkan siapa pun!"',
        B: '"Dasar tidak bisa diajak kerja sama, bikin kesal terus!"',
        C: '"Lihat saja nanti, aku juga tidak akan mendengarkanmu!"',
        D: '"Aku merasa sedih ketika ideku belum sempat didengar. Bolehkah aku jelaskan dulu pendapatku?"',
      },
      correctAnswer: 'D',
      explanation:
        'Teknik Pesan Aku (I-Message) menyampaikan perasaan dan kebutuhan kita secara jujur serta sopan tanpa menyerang karakter pribadi teman.',
    },
    {
      id: 'kon-5',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      isCaseStudy: true,
      question:
        'Studi Kasus: Balasan chat teman akrabmu terasa sangat singkat sehingga kamu menduga ia sedang marah padamu. Langkah terbaik yang sebaiknya kamu lakukan adalah...',
      options: {
        A: 'Bertanya langsung secara baik-baik keesokan harinya di sekolah tanpa langsung berprasangka buruk.',
        B: 'Membuat status sindiran di media sosial agar ia sadar.',
        C: 'Langsung memblokir nomornya sebelum ia sempat menjelaskan.',
        D: 'Menceritakan dugaanmu kepada teman-teman lain di kelas.',
      },
      correctAnswer: 'A',
      explanation:
        'Pesan teks tidak menampilkan ekspresi wajah atau nada suara. Bertanya langsung secara sopan mencegah salah paham yang berkepanjangan.',
    },
    {
      id: 'kon-6',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      question:
        'Apa tujuan utama dari dialog dan musyawarah ketika menyelesaikan perselisihan antarteman?',
      options: {
        A: 'Mencari siapa yang paling kalah dan harus dipermalukan.',
        B: 'Mencari jalan tengah yang adil dan solusi menang-menang (win-win solution) agar semua pihak nyaman.',
        C: 'Memaksa salah satu pihak mengalah meskipun dirugikan.',
        D: 'Membuat seluruh kelas terbagi menjadi dua kubu.',
      },
      correctAnswer: 'B',
      explanation:
        'Musyawarah bertujuan menemukan solusi terbaik yang adil bagi semua pihak, bukan sekadar mencari siapa yang menang atau kalah.',
    },
    {
      id: 'kon-7',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      isCaseStudy: true,
      question:
        'Studi Kasus: Dalam kerja kelompok, dua temanmu berdebat keras mengenai pilihan warna dan gambar poster. Sebagai anggota kelompok, langkah damai yang tepat adalah...',
      options: {
        A: 'Langsung mendukung teman yang paling dekat denganmu.',
        B: 'Keluar dari kelompok dan membiarkan mereka bertengkar.',
        C: 'Mengajak keduanya tenang, mencatat kelebihan masing-masing ide, lalu bermusyawarah memadukan bagian terbaiknya.',
        D: 'Ikut berbicara dengan nada tinggi supaya mereka diam.',
      },
      correctAnswer: 'C',
      explanation:
        'Menjadi penengah yang adil dengan mendengarkan kedua ide dan menggabungkan kelebihannya menghasilkan kesepakatan damai sekaligus karya lebih baik.',
    },
    {
      id: 'kon-8',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      question:
        'Apabila dua pihak sudah mencoba berdialog tetapi masih kesulitan menemukan jalan tengah yang adil, kepada siapa sebaiknya meminta bantuan sebagai penengah netral?',
      options: {
        A: 'Teman yang suka memanas-manasi suasana.',
        B: 'Kolom komentar media sosial untuk meminta pendapat warganet.',
        C: 'Tidak perlu diselesaikan dan saling bermusuhan sepanjang semester.',
        D: 'Wali kelas atau guru BK yang dapat memfasilitasi mediasi secara adil.',
      },
      correctAnswer: 'D',
      explanation:
        'Wali kelas dan guru BK berperan sebagai penengah netral yang membantu siswa menemukan solusi damai tanpa memihak.',
    },
    {
      id: 'kon-9',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      isCaseStudy: true,
      question:
        'Studi Kasus: Kamu tidak sengaja melontarkan candaan yang membuat temanmu tersinggung dan diam. Sikap dewasa yang mencerminkan ketulusan adalah...',
      options: {
        A: 'Segera menemuinya, meminta maaf dengan tulus tanpa membela diri berlebihan, dan berjanji lebih berhati-hati memilih kata.',
        B: 'Mengatakan bahwa ia terlalu sensitif terhadap candaan biasa.',
        C: 'Menunggu beberapa minggu sambil berharap ia lupa sendiri.',
        D: 'Menyuruh teman lain menyampaikan permintaan maaf sebagai penggantimu.',
      },
      correctAnswer: 'A',
      explanation:
        'Mengakui kesalahan dan meminta maaf langsung dengan tulus adalah tanda keberanian dan kedewasaan yang memulihkan kepercayaan teman.',
    },
    {
      id: 'kon-10',
      categoryId: 'konflik-damai',
      categoryLabel: 'Menyelesaikan Konflik dengan Damai',
      question:
        'Mengapa sikap saling memaafkan penting setelah konflik berhasil dibicarakan dengan baik?',
      options: {
        A: 'Agar kita boleh mengulangi kesalahan yang sama lagi.',
        B: 'Untuk melepaskan rasa dendam di hati, memulihkan persahabatan, dan menjaga suasana kelas tetap harmonis.',
        C: 'Supaya terlihat lebih hebat dibandingkan teman lain.',
        D: 'Karena dipaksa berjabat tangan saja tanpa saling menghargai.',
      },
      correctAnswer: 'B',
      explanation:
        'Saling memaafkan melegakan hati dari rasa kesal dan membuka jalan bagi persahabatan serta iklim kelas yang kembali rukun.',
    },
  ],

  // -----------------------------------------------------------------------
  // KATEGORI 6: HAK DAN KEWAJIBAN SISWA (10 Soal)
  // -----------------------------------------------------------------------
  'hak-kewajiban': [
    {
      id: 'hk-1',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      question: 'Apa perbedaan mendasar antara hak dan kewajiban siswa?',
      options: {
        A: 'Hak adalah tugas yang harus dikerjakan, sedangkan kewajiban adalah hadiah dari sekolah.',
        B: 'Hak adalah segala sesuatu yang secara sah berhak kita terima atau peroleh, sedangkan kewajiban adalah segala sesuatu yang harus kita lakukan dengan penuh tanggung jawab.',
        C: 'Hak hanya dimiliki guru, sedangkan kewajiban hanya dimiliki siswa.',
        D: 'Hak berlaku di rumah, sedangkan kewajiban hanya berlaku di sekolah.',
      },
      correctAnswer: 'B',
      explanation:
        'Hak adalah sesuatu yang patut kita terima sesuai peran kita sebagai anak dan pelajar, sedangkan kewajiban adalah tanggung jawab yang harus kita laksanakan.',
    },
    {
      id: 'hk-2',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      question:
        'Manakah di bawah ini yang termasuk hak siswa di lingkungan sekolah?',
      options: {
        A: 'Memperoleh pengajaran yang baik, menggunakan fasilitas belajar, bertanya saat belum paham, dan mendapat perlakuan adil.',
        B: 'Datang terlambat sesuka hati tanpa izin.',
        C: 'Mencoret-coret dinding kelas sebagai bentuk ekspresi.',
        D: 'Memilih untuk tidak mengerjakan tugas kelompok.',
      },
      correctAnswer: 'A',
      explanation:
        'Siswa berhak menerima pendidikan yang layak, menggunakan fasilitas sekolah, menyampaikan pertanyaan atau pendapat, serta diperlakukan adil tanpa diskriminasi.',
    },
    {
      id: 'hk-3',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      question:
        'Manakah pernyataan berikut yang merupakan kewajiban siswa di lingkungan SMP?',
      options: {
        A: 'Mendapatkan penilaian objektif dari guru.',
        B: 'Memperoleh rasa aman dan perlindungan di sekolah.',
        C: 'Menghormati guru dan teman, mematuhi tata tertib sekolah, serta menjaga kebersihan dan keutuhan fasilitas sekolah.',
        D: 'Mengikuti kegiatan ekstrakurikuler sesuai minat dan bakat.',
      },
      correctAnswer: 'C',
      explanation:
        'Menghormati warga sekolah, menaati tata tertib, belajar sungguh-sungguh, dan merawat fasilitas adalah kewajiban utama setiap siswa.',
    },
    {
      id: 'hk-4',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      question:
        'Hak paling mendasar dalam Sekolah Ramah Anak yang melindungi siswa dari kekerasan fisik, pelecehan, dan perundungan disebut...',
      options: {
        A: 'Hak memperoleh hiburan gratis.',
        B: 'Hak bebas dari seluruh peraturan kelas.',
        C: 'Hak mendapatkan nilai sempurna tanpa ujian.',
        D: 'Hak memperoleh perlindungan dan rasa aman.',
      },
      correctAnswer: 'D',
      explanation:
        'Setiap siswa berhak memperoleh perlindungan dan rasa aman dari segala bentuk kekerasan, hukuman merendahkan martabat, dan perundungan.',
    },
    {
      id: 'hk-5',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      isCaseStudy: true,
      question:
        'Studi Kasus: Kamu menggunakan hakmu untuk meminjam dua buku cerita dari perpustakaan sekolah. Kewajiban seimbang yang harus kamu lakukan adalah...',
      options: {
        A: 'Merawat buku agar tidak sobek atau kotor dan mengembalikannya tepat waktu sesuai batas peminjaman.',
        B: 'Menyimpannya di rumah selama satu tahun karena kamu sangat menyukainya.',
        C: 'Meminjamkannya kepada orang di luar sekolah tanpa mencatatnya.',
        D: 'Mencoret halaman buku dengan catatan pribadimu.',
      },
      correctAnswer: 'A',
      explanation:
        'Keseimbangan hak meminjam buku perpustakaan adalah kewajiban menjaga kondisi buku dan mengembalikannya tepat waktu agar siswa lain juga dapat membacanya.',
    },
    {
      id: 'hk-6',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      isCaseStudy: true,
      question:
        'Studi Kasus: Saat diskusi kelas, kamu berhak menyampaikan pendapatmu. Kewajiban apa yang menyertai hak tersebut?',
      options: {
        A: 'Memotong pembicaraan teman lain agar pendapatmu didengar lebih cepat.',
        B: 'Mengangkat tangan dengan sopan saat ingin berbicara dan mendengarkan teman lain dengan tenang saat gilirannya menyampaikan pendapat.',
        C: 'Menolak hasil kesepakatan kelas jika idemu tidak terpilih.',
        D: 'Mengobrol sendiri ketika teman lain sedang presentasi.',
      },
      correctAnswer: 'B',
      explanation:
        'Hak berpendapat selalu berdampingan dengan kewajiban menjaga ketertiban diskusi serta menghargai giliran teman lain untuk berbicara.',
    },
    {
      id: 'hk-7',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      question:
        'Mengapa hak dan kewajiban siswa harus dilaksanakan secara seimbang?',
      options: {
        A: 'Supaya hanya siswa tertentu yang mendapatkan haknya.',
        B: 'Agar siswa tidak perlu lagi mematuhi kesepakatan kelas.',
        C: 'Karena melaksanakan kewajiban kita secara bertanggung jawab turut menjaga agar hak diri sendiri dan hak teman lain sama-sama terpenuhi secara adil.',
        D: 'Karena kewajiban selalu lebih penting daripada hak anak.',
      },
      correctAnswer: 'C',
      explanation:
        'Hak dan kewajiban saling melengkapi: ketika setiap siswa menjalankan kewajibannya, lingkungan kelas menjadi tertib dan hak semua orang terlindungi.',
    },
    {
      id: 'hk-8',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      isCaseStudy: true,
      question:
        'Studi Kasus: Setiap siswa berhak belajar di ruang kelas yang bersih, sehat, dan nyaman. Contoh pelaksanaan kewajiban yang sesuai dengan hak tersebut adalah...',
      options: {
        A: 'Membuang bungkus jajanan ke kolong meja agar tidak terlihat guru.',
        B: 'Menunggu petugas kebersihan membersihkan sampah kelas setiap sore.',
        C: 'Hanya membersihkan kelas ketika akan ada lomba kebersihan.',
        D: 'Membuang sampah pada tempatnya dan menjalankan jadwal piket kelas dengan penuh tanggung jawab.',
      },
      correctAnswer: 'D',
      explanation:
        'Menjaga kebersihan kelas melalui membuang sampah pada tempatnya dan piket adalah wujud kewajiban yang menjaga hak belajar di ruang yang nyaman.',
    },
    {
      id: 'hk-9',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      question:
        'Cara terbaik bagi siswa SMP untuk menaati tata tertib sekolah adalah...',
      options: {
        A: 'Melaksanakannya dengan kesadaran sendiri demi keselamatan dan kenyamanan bersama, bukan sekadar karena takut dihukum.',
        B: 'Hanya mematuhinya ketika ada guru piket yang mengawasi.',
        C: 'Mengikuti aturan yang mudah saja dan mengabaikan aturan lainnya.',
        D: 'Menunggu diingatkan oleh ketua kelas setiap hari.',
      },
      correctAnswer: 'A',
      explanation:
        'Kedisiplinan yang lahir dari kesadaran diri membuat tata tertib berfungsi melindungi kenyamanan seluruh warga sekolah.',
    },
    {
      id: 'hk-10',
      categoryId: 'hak-kewajiban',
      categoryLabel: 'Hak dan Kewajiban Siswa',
      isCaseStudy: true,
      question:
        'Studi Kasus: Kamu memiliki hak untuk diperlakukan ramah dan aman di sekolah. Apa kewajibanmu yang berpasangan langsung dengan hak tersebut?',
      options: {
        A: 'Hanya bersikap ramah kepada sahabat dekatmu saja.',
        B: 'Memperlakukan seluruh teman, guru, dan warga sekolah dengan ramah, sopan, serta tidak melakukan perundungan.',
        C: 'Membalas ejekan teman dengan ejekan serupa.',
        D: 'Menghindari semua kegiatan bersama di sekolah.',
      },
      correctAnswer: 'B',
      explanation:
        'Jika kita ingin diperlakukan dengan ramah dan aman, kita juga berkewajiban menjaga ucapan dan tindakan agar orang lain merasakan keamanan yang sama.',
    },
  ],
};

// =========================================================================
// GENERATOR SOAL (TERMASUK KUIS CAMPURAN 10 SOAL DARI 6 MATERI)
// =========================================================================
function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getQuestionsForQuiz(categoryId: QuizCategoryId): QuizQuestion[] {
  if (categoryId !== 'campuran') {
    return [...QUIZ_QUESTIONS_BY_CATEGORY[categoryId]];
  }

  // Kuis Campuran: ambil minimal 1 soal dari setiap 6 kategori + 4 soal acak lainnya = 10 soal unik (skor maks 100)
  const coreIds: CoreQuizCategoryId[] = [
    'mengenal-sra',
    'stop-perundungan',
    'toleransi-perbedaan',
    'gotong-royong',
    'konflik-damai',
    'hak-kewajiban',
  ];

  const picked: QuizQuestion[] = [];
  const leftovers: QuizQuestion[] = [];

  coreIds.forEach((catId) => {
    const shuffledCat = shuffleArray(QUIZ_QUESTIONS_BY_CATEGORY[catId]);
    picked.push(shuffledCat[0]);
    leftovers.push(...shuffledCat.slice(1));
  });

  const extraFour = shuffleArray(leftovers).slice(0, 4);
  return shuffleArray([...picked, ...extraFour]);
}

// =========================================================================
// SISTEM PENILAIAN OTOMATIS & PREDIKAT HASIL
// =========================================================================
export function getQuizPredicate(score: number): QuizPredicateInfo {
  if (score >= 90) {
    return {
      label: 'Sahabat Super!',
      tone: 'green',
      motivation:
        'Luar biasa! Pemahamanmu tentang Sekolah Ramah Anak sudah sangat kuat. Jadilah teladan yang menebarkan kebaikan, kepedulian, dan rasa aman di sekolahmu!',
      characterMessages: {
        alya: 'Keren banget! Kamu benar-benar paham cara membuat sekolah jadi tempat paling nyaman untuk semua teman!',
        raka: 'Analisis studi kasusmu tajam sekali! Kamu siap jadi pelindung teman dan penggerak anti-perundungan!',
        nisa: 'Aku bangga melihat kepedulian dan ketelitianmu. Terus tebarkan kehangatan di kelasmu, ya!',
        dito: 'Skor super mantap! Pertahankan semangat positifmu dan ajak teman lain ikut mencoba Kuis Ceria!',
      },
    };
  }

  if (score >= 80) {
    return {
      label: 'Sahabat Hebat!',
      tone: 'blue',
      motivation:
        'Hebat sekali! Sebagian besar konsep Sekolah Ramah Anak sudah kamu kuasai dengan baik. Cek pembahasan untuk menyempurnakan satu atau dua soal yang terlewat!',
      characterMessages: {
        alya: 'Wah, hasilmu keren banget! Sedikit lagi kamu bisa meraih skor sempurna!',
        raka: 'Pemahamanmu sudah sangat solid. Yuk cek pembahasannya supaya makin mantap di soal studi kasus!',
        nisa: 'Bagus sekali! Sikap peduli dan ramahnya sudah terasa lewat pilihan jawabanmu.',
        dito: 'Asyik! Kamu sudah jadi Sahabat Hebat. Mau coba kategori lain atau ulangi sampai 100?',
      },
    };
  }

  if (score >= 70) {
    return {
      label: 'Sahabat Cerdas!',
      tone: 'purple',
      motivation:
        'Bagus! Kamu sudah memahami dasar-dasar penting Sekolah Ramah Anak. Baca pembahasan jawaban agar semakin percaya diri menerapkannya di sekolah!',
      characterMessages: {
        alya: 'Sudah bagus banget! Dengan membaca pembahasan, kamu pasti makin paham seluruh materinya.',
        raka: 'Langkah yang baik! Perhatikan detail perbedaan setiap konsep di pembahasan ya.',
        nisa: 'Semangat terus! Kamu sudah di jalur yang tepat untuk menjadi teman yang peduli.',
        dito: 'Cerdas! Setelah melihat pembahasan, yuk tantang dirimu ulangi kuisnya sekali lagi!',
      },
    };
  }

  if (score >= 60) {
    return {
      label: 'Sahabat Berkembang!',
      tone: 'yellow',
      motivation:
        'Usaha yang baik! Kamu sudah mulai mengerti banyak hal dan terus berkembang. Yuk baca pembahasan jawaban dan kunjungi lagi Ruang Belajar sebelum mencoba kembali!',
      characterMessages: {
        alya: 'Kamu sudah berusaha dengan baik! Baca lagi materinya sebentar, pasti nilai berikutnya naik pesat.',
        raka: 'Jangan berhenti di sini—setiap kesalahan adalah petunjuk seru untuk belajar lebih dalam!',
        nisa: 'Aku dukung kamu terus berkembang! Lihat pembahasannya pelan-pelan ya.',
        dito: 'Ayo semangat! Coba ulangi kuis setelah baca pembahasan, pasti terasa jauh lebih mudah!',
      },
    };
  }

  return {
    label: 'Tetap Semangat!',
    tone: 'pink',
    motivation:
      'Jangan berkecil hati! Belajar adalah proses bertahap. Yuk buka pembahasan jawaban dan pelajari kembali modul di Ruang Belajar bersama Alya, Raka, Nisa, dan Dito, lalu coba lagi!',
    characterMessages: {
      alya: 'Tidak apa-apa kok! Semua sahabat hebat juga mulai dari belajar sedikit demi sedikit.',
      raka: 'Yuk kita bedah pembahasannya bareng-bareng biar kamu tahu alasan setiap jawaban benarnya!',
      nisa: 'Tetap semangat ya! Aku yakin di percobaan berikutnya nilaimu bakal meningkat jauh.',
      dito: 'Santai aja, kuis ini bisa diulang kapan saja! Yuk mampir ke Ruang Belajar lalu main lagi!',
    },
  };
}

export function evaluateQuizResult(
  categoryId: QuizCategoryId,
  questions: QuizQuestion[],
  answers: Record<string, AnswerOptionKey>
): QuizEvaluationResult {
  // Pastikan setiap soal unik hanya dihitung tepat satu kali (tidak mungkin terhitung dua kali).
  const seenIds = new Set<string>();
  const details: QuizEvaluationResult['details'] = [];
  let correctCount = 0;

  for (const q of questions) {
    if (seenIds.has(q.id)) continue;
    seenIds.add(q.id);
    const selectedAnswer = answers[q.id] ?? null;
    const isCorrect = selectedAnswer === q.correctAnswer;
    if (isCorrect) {
      correctCount += 1;
    }
    details.push({
      question: q,
      selectedAnswer,
      isCorrect,
    });
  }

  const totalQuestions = details.length;
  const wrongCount = totalQuestions - correctCount;
  // 10 poin per jawaban benar, 0 poin per jawaban salah, maksimal 100
  const score = Math.min(100, correctCount * 10);
  const predicate = getQuizPredicate(score);

  return {
    categoryId,
    categoryTitle: QUIZ_CATEGORY_MAP[categoryId].title,
    totalQuestions,
    correctCount,
    wrongCount,
    score,
    predicate,
    details,
  };
}

// =========================================================================
// PENYIMPANAN LOKAL OPSIONAL (TETAP BERFUNGSI PENUH TANPA LOCALSTORAGE)
// =========================================================================
const LOCAL_QUIZ_HISTORY_KEY = 'sahabat_sekolah_kuis_ceria_v1';

export function loadLocalQuizHistory(): LocalQuizHistory {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return {};
    const raw = window.localStorage.getItem(LOCAL_QUIZ_HISTORY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as LocalQuizHistory;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalQuizResult(result: QuizEvaluationResult): LocalQuizHistory {
  const current = loadLocalQuizHistory();
  const prev = current[result.categoryId];
  const bestScore = Math.max(prev?.bestScore ?? 0, result.score);
  const bestPredicate = getQuizPredicate(bestScore).label;

  const updated: LocalQuizHistory = {
    ...current,
    [result.categoryId]: {
      bestScore,
      lastScore: result.score,
      predicateLabel: bestPredicate,
      attempts: (prev?.attempts ?? 0) + 1,
    },
  };

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LOCAL_QUIZ_HISTORY_KEY, JSON.stringify(updated));
    }
  } catch {
    // Tetap berfungsi penuh meskipun LocalStorage diblokir browser.
  }

  return updated;
}
