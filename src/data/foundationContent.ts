import {
  FunActivityCard,
  InspirationQuote,
  LearningTopic,
  SchoolPillar,
} from '../types';

export const SITE_IDENTITY = {
  name: 'Sahabat Sekolah',
  slogan: 'Sekolah Aman, Teman Nyaman!',
  theme: 'Sekolah Ramah Anak',
  audience: 'Siswa SMP Kelas VII, VIII, dan IX',
  description:
    'Media edukasi interaktif untuk siswa SMP agar bersama-sama membangun lingkungan sekolah yang aman, nyaman, menyenangkan, inklusif, dan bebas dari perundungan.',
};

export const SRA_INTRO_ILLUSTRATION = {
  src: '/src/assets/images/ilustrasi_sekolah_ramah_anak_1796741201358.jpg',
  alt: 'Ilustrasi siswa SMP Indonesia belajar dan berdiskusi bersama dengan ramah di taman baca sekolah',
};

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 'mengenal-sra',
    order: 1,
    title: 'Mengenal Sekolah Ramah Anak',
    description:
      'Pahami prinsip sekolah yang bersih, aman, sehat, inklusif, serta mendukung tumbuh kembang setiap siswa SMP.',
    keyTakeaway:
      'Sekolah Ramah Anak memastikan setiap siswa belajar dengan rasa aman, dihargai suaranya, dan terlindungi dari segala bentuk kekerasan.',
    guideId: 'alya',
    tone: 'green',
    iconName: 'school',
  },
  {
    id: 'stop-perundungan',
    order: 2,
    title: 'Stop Perundungan',
    description:
      'Kenali bentuk bullying fisik, verbal, sosial, dan siber beserta langkah aman untuk mencegah serta melaporkannya.',
    keyTakeaway:
      'Bercanda berhenti menjadi lucu saat ada teman yang terluka. Berani peduli dan melapor ke guru adalah tanda kepedulian, bukan mengadu.',
    guideId: 'raka',
    tone: 'pink',
    iconName: 'shield-ban',
  },
  {
    id: 'toleransi-perbedaan',
    order: 3,
    title: 'Toleransi dan Menghargai Perbedaan',
    description:
      'Belajar menerima keberagaman latar belakang, budaya, karakter, hobi, dan kemampuan teman di lingkungan sekolah.',
    keyTakeaway:
      'Perbedaan di kelas bukan alasan untuk mengucilkan, melainkan kesempatan untuk saling belajar dan memperkaya persahabatan.',
    guideId: 'alya',
    tone: 'blue',
    iconName: 'users',
  },
  {
    id: 'gotong-royong',
    order: 4,
    title: 'Gotong Royong dan Kepedulian',
    description:
      'Tumbuhkan kebiasaan saling menolong, bekerja sama menjaga kelas, dan peka terhadap teman yang butuh dukungan.',
    keyTakeaway:
      'Aksi kepedulian sederhana seperti menemani teman baru atau berbagi catatan membuat suasana kelas terasa hangat dan solid.',
    guideId: 'nisa',
    tone: 'yellow',
    iconName: 'hand-heart',
  },
  {
    id: 'konflik-damai',
    order: 5,
    title: 'Menyelesaikan Konflik dengan Damai',
    description:
      'Latih cara mendengarkan aktif, mengelola emosi, dan berdialog jujur tanpa menyakiti saat terjadi salah paham.',
    keyTakeaway:
      'Saat berbeda pendapat, tenangkan diri dulu, dengarkan sudut pandang teman, lalu cari solusi bersama yang adil bagi semua.',
    guideId: 'dito',
    tone: 'purple',
    iconName: 'message-circle-heart',
  },
  {
    id: 'hak-kewajiban',
    order: 6,
    title: 'Hak dan Kewajiban Siswa',
    description:
      'Ketahui hakmu untuk belajar aman dan berpendapat, seimbang dengan kewajiban menjaga ketertiban dan menghormati sesama.',
    keyTakeaway:
      'Ketika semua siswa menjalankan kewajiban saling menghormati, hak setiap orang atas sekolah yang aman akan terwujud bersama.',
    guideId: 'raka',
    tone: 'blue',
    iconName: 'scale',
  },
];

export const FUN_ACTIVITIES: FunActivityCard[] = [
  {
    id: 'video',
    title: 'Ruang Video',
    description:
      'Tonton cerita visual singkat tentang pertemanan sehat, keberanian bersikap peduli, dan tips komunikasi asertif untuk remaja SMP.',
    ctaLabel: 'Buka Ruang Video',
    guideId: 'alya',
    tone: 'pink',
    imageSrc: '/src/assets/images/aktivitas_ruang_video_1796741093996.jpg',
    imageAlt: 'Ilustrasi siswa SMP menonton dan mendiskusikan video edukasi bersama di kelas',
  },
  {
    id: 'bermain',
    title: 'Ruang Bermain',
    description:
      'Latih empati dan kerja sama lewat gim skenario pertemanan, kartu sikap ramah, dan tantangan kreatif bersama Dito.',
    ctaLabel: 'Buka Ruang Bermain',
    guideId: 'dito',
    tone: 'purple',
    imageSrc: '/src/assets/images/aktivitas_ruang_bermain_1796741192056.jpg',
    imageAlt: 'Ilustrasi siswa SMP bermain permainan papan edukatif dan kartu kerja sama di meja kelas',
  },
  {
    id: 'kuis',
    title: 'Kuis Ceria',
    description:
      'Uji pemahamanmu tentang Sekolah Ramah Anak dengan pertanyaan seru tanpa tekanan nilai dan umpan balik langsung dari Raka.',
    ctaLabel: 'Ikuti Kuis Ceria',
    guideId: 'raka',
    tone: 'yellow',
    imageSrc: '/src/assets/images/aktivitas_kuis_ceria_1796741104470.jpg',
    imageAlt: 'Ilustrasi siswa SMP mengikuti kuis ceria di kelas sambil mengangkat kartu jawaban dengan antusias',
  },
];

export const SCHOOL_PILLARS: SchoolPillar[] = [
  {
    id: 'aman',
    title: 'Aman untuk Semua',
    description:
      'Setiap siswa berhak belajar dan beraktivitas di sekolah tanpa rasa takut, ancaman, atau kekerasan fisik maupun verbal.',
    exampleAction: 'Saling menjaga ketertiban dan berani melapor ke guru bila melihat bahaya.',
    tone: 'green',
    iconName: 'shield',
  },
  {
    id: 'nyaman',
    title: 'Nyaman & Menyenangkan',
    description:
      'Suasana kelas yang hangat membuat ide mengalir lebih lancar, belajar terasa ringan, dan datang ke sekolah jadi hal yang dinantikan.',
    exampleAction: 'Menghargai pendapat teman saat diskusi kelas dan menjaga kebersihan bersama.',
    tone: 'blue',
    iconName: 'sparkles',
  },
  {
    id: 'inklusif',
    title: 'Inklusif & Saling Menghargai',
    description:
      'Perbedaan hobi, latar belakang, karakter, maupun kemampuan adalah kekayaan kelas, bukan alasan untuk membeda-bedakan teman.',
    exampleAction: 'Mengajak teman dari berbagai kelompok untuk bekerja sama saat tugas atau istirahat.',
    tone: 'yellow',
    iconName: 'users',
  },
  {
    id: 'anti-perundungan',
    title: 'Bebas Perundungan',
    description:
      'Tidak ada tempat bagi ejekan yang melukai, pengucilan, atau perundungan di media sosial. Kita memilih menjadi teman yang melindungi.',
    exampleAction: 'Menghentikan candaan yang menyakiti dan berdiri di sisi teman yang butuh dukungan.',
    tone: 'pink',
    iconName: 'heart',
  },
];

export const INSPIRATION_QUOTES: InspirationQuote[] = [
  {
    id: 'q1',
    text: 'Kamu tidak perlu menjadi orang paling populer di sekolah untuk membawa perubahan. Cukup jadi teman yang bikin orang lain merasa aman di dekatmu.',
    speakerId: 'nisa',
    topic: 'Kepedulian',
  },
  {
    id: 'q2',
    text: 'Bertanya saat belum paham itu bukan tanda lemah—justru tanda kamu berani belajar dan menghargai prosesmu sendiri.',
    speakerId: 'raka',
    topic: 'Rasa Ingin Tahu',
  },
  {
    id: 'q3',
    text: 'Satu senyum dan kalimat "yuk duduk bareng" bisa mengubah hari seseorang yang tadinya merasa sendirian.',
    speakerId: 'alya',
    topic: 'Keramahan',
  },
  {
    id: 'q4',
    text: 'Kreativitas makin bersinar kalau semua orang merasa bebas berkarya tanpa takut ditertawakan.',
    speakerId: 'dito',
    topic: 'Kreativitas',
  },
  {
    id: 'q5',
    text: 'Sekolah yang hebat bukan hanya tentang nilai tinggi, tapi tentang bagaimana kita memperlakukan satu sama lain setiap hari.',
    speakerId: 'nisa',
    topic: 'Sekolah Ramah Anak',
  },
  {
    id: 'q6',
    text: 'Toleransi dimulai saat kita mau mendengarkan cerita teman yang berbeda dari kita dengan hati terbuka dan tanpa menghakimi.',
    speakerId: 'alya',
    topic: 'Toleransi',
  },
];
