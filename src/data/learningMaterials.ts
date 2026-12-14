import { CharacterId, LearningIconName, PastelTone } from '../types';

export interface SubmaterialItem {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface SmpExampleItem {
  context: string;
  action: string;
}

export interface LearningMaterialDetail {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  summary: string;
  estimatedRead: string;
  guideId: CharacterId;
  guideIntro: string;
  tone: PastelTone;
  iconName: LearningIconName;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  objectives: string[];
  introduction: string[];
  submaterials: SubmaterialItem[];
  smpExamples: SmpExampleItem[];
  tipsTitle: string;
  tips: string[];
  reflectionQuestion: string;
  reflectionPlaceholder: string;
  reflectionFeedback: string;
}

export const LEARNING_SPACE_HERO = {
  kicker: 'Pusat Materi Edukasi SMP · Kelas VII, VIII & IX',
  title: 'RUANG BELAJAR',
  slogan: 'Yuk, Belajar Menjadi Sahabat yang Baik!',
  description:
    'Di sini kamu bisa mempelajari berbagai hal tentang persahabatan, toleransi, kepedulian, perlindungan, dan cara menciptakan lingkungan sekolah yang aman serta menyenangkan.',
  imageSrc: '/src/assets/images/ruang_belajar_hero_1796772252596.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito mengenakan seragam SMP Indonesia sedang belajar bersama di perpustakaan sekolah',
  caption:
    'Alya, Raka, Nisa, dan Dito sedang belajar bersama di perpustakaan SMP. Ada 6 materi utama yang siap kamu pelajari!',
};

export const LEARNING_MATERIALS: LearningMaterialDetail[] = [
  // =========================================================================
  // MATERI 1 — MENGENAL SEKOLAH RAMAH ANAK
  // =========================================================================
  {
    id: 'mengenal-sra',
    order: 1,
    title: 'Mengenal Sekolah Ramah Anak',
    shortTitle: 'Sekolah Ramah Anak',
    summary:
      'Pelajari pengertian, tujuan, ciri-ciri, serta peran penting siswa dalam mewujudkan lingkungan SMP yang aman, sehat, inklusif, dan menyenangkan.',
    estimatedRead: '6 menit baca',
    guideId: 'alya',
    guideIntro:
      'Hai, aku Alya! Yuk kita kenali dulu apa sebenarnya Sekolah Ramah Anak dan kenapa peran kita sebagai siswa SMP sangat berarti.',
    tone: 'green',
    iconName: 'school',
    imageSrc: '/src/assets/images/ilustrasi_sekolah_ramah_anak_1796741201358.jpg',
    imageAlt:
      'Ilustrasi siswa SMP Indonesia belajar dan berdiskusi hangat bersama di taman baca sekolah yang hijau dan ramah anak',
    imageCaption:
      'Suasana belajar yang terbuka, saling mendengarkan, dan nyaman menjadi ciri khas Sekolah Ramah Anak.',
    objectives: [
      'Memahami pengertian Sekolah Ramah Anak secara utuh dan sederhana.',
      'Menjelaskan tujuan utama penerapan Sekolah Ramah Anak di jenjang SMP.',
      'Mengenali ciri-ciri lingkungan sekolah yang aman, inklusif, dan ramah bagi semua siswa.',
      'Menentukan tindakan nyata yang dapat dilakukan siswa untuk mendukung Sekolah Ramah Anak.',
    ],
    introduction: [
      'Bayangkan kamu berangkat ke sekolah setiap pagi dengan perasaan tenang, disambut senyum teman dan guru, lalu belajar di kelas yang nyaman tanpa takut diejek atau dihakimi. Suasana seperti itulah yang menjadi gambaran nyata dari Sekolah Ramah Anak.',
      'Pada masa SMP, kita tidak hanya mempelajari mata pelajaran seperti Matematika, IPA, atau Bahasa Indonesia, tetapi juga belajar membangun karakter, persahabatan, dan rasa percaya diri. Oleh karena itu, lingkungan sekolah yang ramah sangat penting agar setiap siswa bisa tumbuh secara optimal.',
    ],
    submaterials: [
      {
        id: 'm1-pengertian',
        title: 'Pengertian Sekolah Ramah Anak',
        paragraphs: [
          'Sekolah Ramah Anak (SRA) adalah satuan pendidikan formal, nonformal, maupun informal yang secara sadar berupaya menjamin dan memenuhi hak-hak anak serta melindungi setiap siswa selama berada di lingkungan sekolah. Artinya, seluruh aturan, kegiatan belajar, fasilitas, dan interaksi di sekolah dirancang agar aman, nyaman, sehat, serta bebas dari kekerasan maupun diskriminasi.',
          'Sekolah Ramah Anak bukan sekadar bangunan sekolah yang bagus atau taman yang indah. Intinya terletak pada budaya saling menghormati antara siswa, guru, tenaga kependidikan, dan orang tua sehingga tidak ada satu pun siswa yang merasa takut, terpinggirkan, atau tidak dihargai.',
        ],
      },
      {
        id: 'm1-tujuan',
        title: 'Tujuan Sekolah Ramah Anak',
        paragraphs: [
          'Penerapan Sekolah Ramah Anak bertujuan memastikan setiap siswa memperoleh pengalaman belajar yang aman dan bermakna. Ketika rasa takut dan tekanan berkurang, siswa dapat lebih fokus memahami pelajaran, berani bertanya, dan mengembangkan bakat positifnya.',
          'Secara umum, tujuan Sekolah Ramah Anak meliputi beberapa hal penting berikut ini:',
        ],
        points: [
          'Mencegah segala bentuk kekerasan fisik, verbal, psikis, perundungan, serta perlakuan tidak adil di sekolah.',
          'Menjamin pemenuhan hak siswa untuk belajar, bermain, beristirahat, dan menyampaikan pendapat secara sehat.',
          'Membangun relasi hangat berbasis saling percaya antara siswa, wali kelas, guru mata pelajaran, guru BK, dan staf sekolah.',
          'Menumbuhkan karakter siswa yang berempati, bertanggung jawab, dan menghargai keberagaman.',
        ],
      },
      {
        id: 'm1-ciri',
        title: 'Ciri-Ciri Lingkungan Sekolah yang Ramah Anak',
        paragraphs: [
          'Kita dapat mengenali sekolah yang ramah anak dari suasana kesehariannya—mulai dari cara warga sekolah saling menyapa hingga kondisi fasilitas yang tersedia. Sekolah yang ramah membuat setiap siswa merasa diterima apa adanya.',
          'Berikut ciri-ciri utama lingkungan Sekolah Ramah Anak yang bisa kita amati bersama:',
        ],
        points: [
          'Aman dan nyaman: lingkungan bersih, bebas benda berbahaya, ruang kelas tertata baik, dan memiliki aturan keselamatan yang jelas.',
          'Bebas perundungan dan diskriminasi: tidak ada ejekan fisik, panggilan merendahkan, atau pengucilan kelompok tertentu.',
          'Inklusif dan setara: siswa dengan berbagai latar belakang, hobi, maupun kebutuhan khusus memperoleh kesempatan belajar yang adil.',
          'Komunikatif dan partisipatif: siswa diberi ruang menyampaikan ide, misalnya saat menyusun kesepakatan kelas atau kegiatan OSIS.',
          'Tersedia saluran bantuan yang ramah: siswa tahu kepada siapa harus bercerita jika mengalami kesulitan, seperti wali kelas atau guru BK.',
        ],
      },
      {
        id: 'm1-peran-siswa',
        title: 'Peran Siswa dalam Menciptakan Sekolah Ramah Anak',
        paragraphs: [
          'Mewujudkan Sekolah Ramah Anak bukan hanya tugas kepala sekolah atau bapak dan ibu guru. Sebagai bagian terbesar dari warga sekolah, siswa SMP justru menjadi penggerak utama yang menentukan seperti apa suasana kelas dan pergaulan sehari-hari.',
          'Setiap tindakan sederhana yang kita pilih—seperti menyapa teman dengan sopan, menjaga kebersihan meja belajar, mendengarkan saat teman berbicara, dan tidak ikut menyebarkan gosip—secara langsung memperkuat budaya sekolah yang aman dan hangat.',
        ],
        points: [
          'Menjadi teman yang menyapa dan menyambut siswa baru maupun teman yang terlihat pendiam.',
          'Menjaga ucapan di dunia nyata maupun di grup pesan kelas agar tidak melukai perasaan orang lain.',
          'Ikut aktif merawat fasilitas sekolah seperti perpustakaan, kelas, lapangan, dan taman.',
          'Berani melapor kepada guru tepercaya bila melihat situasi yang membahayakan diri sendiri atau teman.',
        ],
      },
    ],
    smpExamples: [
      {
        context: 'Saat ada murid pindahan baru masuk di kelas VII atau VIII',
        action:
          'Alya menyapa lebih dulu, memperkenalkan lingkungan kantin dan perpustakaan, lalu mengajaknya bergabung saat jam istirahat agar ia tidak merasa canggung.',
      },
      {
        context: 'Saat penyusunan kesepakatan kelas di awal semester',
        action:
          'Seluruh siswa ikut mengusulkan aturan positif seperti "saling mendengarkan saat presentasi" dan "tidak menertawakan teman yang salah menjawab".',
      },
      {
        context: 'Saat melihat fasilitas kelas yang kurang aman atau kotor',
        action:
          'Siswa segera membersihkan sampah bersama dan melaporkan kursi yang patah kepada wali kelas agar tidak melukai siapa pun.',
      },
    ],
    tipsTitle: 'Tips Sahabat dari Alya',
    tips: [
      'Mulailah dari kebiasaan 3S (Senyum, Sapa, Salam) kepada teman sebaya, kakak/adik kelas, guru, dan petugas sekolah.',
      'Ingat bahwa setiap orang berhak merasa aman saat belajar—termasuk teman yang berbeda pendapat atau hobi denganmu.',
      'Jika merasa tidak nyaman di sekolah, jangan dipendam sendirian; ceritakan kepada wali kelas, guru BK, atau orang tuamu.',
    ],
    reflectionQuestion:
      'Menurutmu, satu kebiasaan sederhana apa yang bisa langsung kamu lakukan minggu ini agar kelasmu terasa lebih ramah bagi semua teman?',
    reflectionPlaceholder:
      'Tuliskan pendapat atau rencanamu di sini, misalnya cara menyapa teman atau menjaga kenyamanan kelas...',
    reflectionFeedback:
      'Hebat! Alya senang sekali membaca refleksimu. Langkah kecil yang dilakukan dengan konsisten akan membawa suasana hangat di kelasmu.',
  },

  // =========================================================================
  // MATERI 2 — STOP PERUNDUNGAN (BULLYING)
  // =========================================================================
  {
    id: 'stop-perundungan',
    order: 2,
    title: 'Stop Perundungan (Bullying)',
    shortTitle: 'Stop Perundungan',
    summary:
      'Kenali pengertian perundungan, empat bentuk bullying (fisik, verbal, sosial, siber), dampaknya, cara mencegah, serta sikap berani peduli.',
    estimatedRead: '8 menit baca',
    guideId: 'raka',
    guideIntro:
      'Halo, aku Raka! Kadang orang salah mengira perundungan itu cuma bercanda. Yuk kita pelajari bedanya dengan jelas supaya kita bisa saling melindungi!',
    tone: 'pink',
    iconName: 'shield-ban',
    imageSrc: '/src/assets/images/materi_stop_perundungan_1796772251962.jpg',
    imageAlt:
      'Ilustrasi siswa SMP Indonesia mendampingi dan menguatkan teman di lorong sekolah sebagai bentuk kepedulian anti-perundungan',
    imageCaption:
      'Menjadi teman yang hadir dan mendampingi dapat menguatkan rekan yang sedang menghadapi perlakuan tidak menyenangkan.',
    objectives: [
      'Memahami pengertian perundungan dan perbedaannya dengan candaan biasa.',
      'Mengidentifikasi empat bentuk perundungan: fisik, verbal, sosial, dan siber.',
      'Menjelaskan dampak buruk perundungan terhadap kesehatan mental dan belajar korban.',
      'Menerapkan cara mencegah, menghadapi, dan merespons dengan aman saat melihat perundungan.',
    ],
    introduction: [
      'Di lingkungan remaja SMP, candaan bersama teman memang sering membuat suasana jadi akrab. Namun, pernahkah kamu melihat seseorang terus-menerus dijadikan bahan ejekan sampai wajahnya murung, diam, atau bahkan enggan masuk sekolah?',
      'Ketika perilaku menyakitkan dilakukan secara sengaja, berulang, dan membuat pihak lain merasa tertekan atau tidak berdaya, hal itu bukan lagi candaan—melainkan perundungan (bullying). Memahami cara mencegah dan menghentikannya adalah tanggung jawab kita bersama.',
    ],
    submaterials: [
      {
        id: 'm2-pengertian',
        title: 'Pengertian Perundungan',
        paragraphs: [
          'Perundungan (bullying) adalah perilaku agresif yang dilakukan secara sengaja oleh seseorang atau sekelompok orang untuk menyakiti, merendahkan, atau mengintimidasi orang lain. Biasanya perundungan terjadi berulang kali dan melibatkan ketidakseimbangan kuasa—misalnya karena jumlah pelaku lebih banyak, tubuh lebih besar, atau merasa lebih populer.',
          'Cara paling mudah membedakan candaan dengan perundungan adalah melihat reaksi semua pihak. Dalam candaan sehat, semua orang tertawa dan merasa nyaman; sedangkan dalam perundungan, hanya pelaku yang tertawa sementara korbannya merasa malu, sedih, takut, atau terluka.',
        ],
      },
      {
        id: 'm2-bentuk',
        title: 'Bentuk-Bentuk Perundungan: Fisik, Verbal, Sosial, dan Siber',
        paragraphs: [
          'Perundungan tidak selalu berupa pukulan atau dorongan yang terlihat bekas lukanya. Banyak perundungan terjadi lewat kata-kata, sikap pengucilan, maupun pesan di ponsel yang dampaknya sama-sama berat bagi korban.',
          'Kenali keempat bentuk perundungan berikut agar kita bisa lebih waspada:',
        ],
        points: [
          'Perundungan fisik: memukul, mendorong, menjegal kaki, mencubit, merusak barang, atau menyembunyikan tas/buku milik teman secara sengaja.',
          'Perundungan verbal: mengejek bentuk tubuh atau nama orang tua, memberi julukan merendahkan, membentak, atau mengancam secara lisan.',
          'Perundungan sosial (relasional): sengaja mengucilkan teman dari pergaulan, mengajak orang lain untuk memusuhi seseorang, atau menyebarkan gosip bohong untuk mempermalukannya.',
          'Perundungan siber (cyberbullying): mengirim komentar kasar di media sosial, menyebarkan foto/video memalukan tanpa izin, membuat meme ejekan, atau mengeluarkan teman dari grup kelas untuk mempermalukannya.',
        ],
      },
      {
        id: 'm2-dampak',
        title: 'Dampak Perundungan bagi Korban',
        paragraphs: [
          'Luka akibat perundungan sering kali bertahan jauh lebih lama daripada yang dibayangkan pelaku. Korban dapat kehilangan rasa aman di tempat yang seharusnya menjadi ruang belajar paling nyaman baginya.',
          'Berbagai dampak nyata yang kerap dialami korban perundungan antara lain:',
        ],
        points: [
          'Rasa cemas, takut, sedih berkepanjangan, dan turunnya kepercayaan diri.',
          'Sulit berkonsentrasi saat pelajaran berlangsung sehingga prestasi belajar ikut menurun.',
          'Menarik diri dari pergaulan, enggan mengikuti kegiatan sekolah, atau sering merasa sakit kepala/perut karena stres.',
          'Merasa sendirian dan sulit mempercayai teman baru jika tidak segera mendapat dukungan.',
        ],
      },
      {
        id: 'm2-cegah-hadapi',
        title: 'Cara Mencegah dan Menghadapi Perundungan',
        paragraphs: [
          'Mencegah perundungan dimulai dari diri sendiri dengan membiasakan empati sebelum berbicara atau mengirim pesan: "Bagaimana perasaanku jika aku yang diperlakukan seperti ini?" Jika ternyata kita pernah kelepasan mengejek, berani meminta maaf dan berhenti segera adalah langkah dewasa.',
          'Apabila kamu sendiri mengalami perundungan, ingatlah bahwa itu BUKAN salahmu. Kamu berhak mendapatkan perlindungan. Tetap tenang, jangan membalas dengan kekerasan, segera menjauh ke tempat ramai atau dekat guru, simpan bukti jika terjadi secara online (tangkapan layar), lalu ceritakan secara jujur kepada wali kelas, guru BK, atau orang tua.',
        ],
      },
      {
        id: 'm2-saksi',
        title: 'Sikap yang Harus Dilakukan Ketika Melihat Perundungan',
        paragraphs: [
          'Saat perundungan terjadi, reaksi teman-teman di sekitar sangat menentukan. Jika penonton ikut tertawa atau diam sambil merekam, pelaku akan merasa didukung. Sebaliknya, menjadi saksi yang peduli (upstander) bisa menghentikan perundungan lebih cepat.',
          'Langkah aman yang bisa kamu lakukan sebagai saksi yang peduli:',
        ],
        points: [
          'Jangan ikut menertawakan, memanas-manasi, atau merekam kejadian untuk disebarkan.',
          'Jika situasinya aman, alihkan perhatian pelaku atau ajak korban menjauh bersama, misalnya: "Ayo ke perpustakaan bareng aku!"',
          'Dampingi dan dengarkan korban setelah kejadian agar ia tahu bahwa ia tidak sendirian.',
          'Segera laporkan kejadian kepada guru piket, wali kelas, atau guru BK. Melapor demi melindungi teman adalah tindakan berani dan peduli, bukan mengadu.',
        ],
      },
    ],
    smpExamples: [
      {
        context: 'Ada teman yang membuat stiker wajah teman lain dengan tulisan mengejek di grup chat kelas',
        action:
          'Raka tidak ikut mengirim emoji tertawa, melainkan mengingatkan dengan tenang, "Jangan bikin stiker yang bikin teman nggak nyaman ya, yuk hapus."',
      },
      {
        context: 'Melihat adik kelas VII tasnya disembunyikan dan ditertawakan di koridor',
        action:
          'Nisa membantu mengambilkan tasnya, menanyakan keadaannya, lalu menemani melapor kepada guru BK agar kejadian tidak terulang.',
      },
      {
        context: 'Mengalami komentar kasar di akun media sosial',
        action:
          'Siswa tidak terpancing membalas dengan kata kasar, langsung mengambil tangkapan layar sebagai bukti, memblokir akun pelaku, dan bercerita kepada orang tua serta guru BK.',
      },
    ],
    tipsTitle: 'Kotak Informasi Penting dari Raka',
    tips: [
      'Ingat rumus 3B jika melihat perundungan: Berhenti ikut menertawakan, Bantu/dampingi korban secara aman, dan Beritahu guru tepercaya.',
      'Di dunia digital, jejak komentar bisa disimpan siapa saja. Saring dulu sebelum membagikan foto, video, atau komentar tentang teman.',
      'Kamu selalu berhak merasa aman di sekolah. Meminta bantuan guru atau orang tua adalah langkah bijak dan berani.',
    ],
    reflectionQuestion:
      'Apa yang akan kamu lakukan jika suatu hari melihat teman sekelasmu diejek atau dikucilkan saat jam istirahat?',
    reflectionPlaceholder:
      'Tuliskan langkah aman dan peduli yang akan kamu pilih saat melihat kejadian tersebut...',
    reflectionFeedback:
      'Luar biasa! Raka menghargai keberanianmu untuk bersikap peduli. Menjadi saksi yang melindungi membuat sekolah jauh lebih aman.',
  },

  // =========================================================================
  // MATERI 3 — TOLERANSI DAN MENGHARGAI PERBEDAAN
  // =========================================================================
  {
    id: 'toleransi-perbedaan',
    order: 3,
    title: 'Toleransi dan Menghargai Perbedaan',
    shortTitle: 'Toleransi & Perbedaan',
    summary:
      'Pahami makna toleransi, keberagaman di sekolah SMP, cara menghargai perbedaan pendapat, contoh harian, dan kaitannya dengan nilai Pancasila.',
    estimatedRead: '7 menit baca',
    guideId: 'alya',
    guideIntro:
      'Serunya sekolah kita adalah setiap teman punya cerita, hobi, budaya, dan bakat yang berbeda-beda! Yuk kita pelajari cara merawat toleransi bersama.',
    tone: 'blue',
    iconName: 'users',
    imageSrc: '/src/assets/images/materi_toleransi_1796772249939.jpg',
    imageAlt:
      'Ilustrasi siswa SMP Indonesia dari beragam latar belakang budaya berdiskusi ramah dan saling menghargai karya budaya di kelas',
    imageCaption:
      'Keberagaman budaya, pendapat, dan bakat di kelas SMP menjadi kekuatan ketika kita saling menghargai.',
    objectives: [
      'Menjelaskan pengertian toleransi dalam kehidupan remaja SMP.',
      'Mengenali berbagai bentuk keberagaman yang ada di lingkungan sekolah.',
      'Menerapkan sikap menghargai perbedaan pendapat dan latar belakang teman.',
      'Menghubungkan sikap toleransi di sekolah dengan nilai-nilai Pancasila.',
    ],
    introduction: [
      'Coba perhatikan teman-teman di kelasmu: ada yang suka olahraga futsal, ada yang gemar menggambar, ada yang berasal dari daerah berbeda, ada yang pendiam, dan ada pula yang sangat aktif berbicara. Perbedaan adalah hal yang paling alami dalam kehidupan manusia.',
      'Tanpa sikap toleransi, perbedaan kecil bisa memicu ejekan atau pertengkaran. Sebaliknya, ketika kita belajar menghargai perbedaan, sekolah menjadi tempat yang seru untuk mengenal banyak sudut pandang baru.',
    ],
    submaterials: [
      {
        id: 'm3-pengertian',
        title: 'Pengertian Toleransi',
        paragraphs: [
          'Toleransi adalah sikap saling menghormati, menerima, dan menghargai perbedaan yang dimiliki orang lain tanpa memaksakan kehendak atau merendahkan mereka. Toleransi bukan berarti kita harus selalu setuju dengan semua hal, melainkan tetap memperlakukan setiap orang dengan hormat meski berbeda.',
          'Bagi siswa SMP, toleransi tampak dari kesediaan membuka pikiran, tidak cepat menilai seseorang hanya dari penampilan luar, dan tetap mau bekerja sama dengan siapa saja di kelas.',
        ],
      },
      {
        id: 'm3-keberagaman',
        title: 'Bentuk Keberagaman di Lingkungan Sekolah',
        paragraphs: [
          'Sekolah di Indonesia adalah miniatur bangsa yang sangat kaya akan keberagaman. Di satu kelas saja, kita bisa bertemu teman-teman dengan keunikan yang beragam.',
          'Beberapa bentuk keberagaman yang sering kita temui di SMP antara lain:',
        ],
        points: [
          'Keberagaman agama dan keyakinan, termasuk perbedaan waktu dan cara beribadah.',
          'Keberagaman suku, bahasa daerah, tradisi, serta makanan khas keluarga.',
          'Keberagaman fisik, sifat, dan kepribadian—ada yang ekstrovert dan ceria, ada juga yang tenang dan teliti.',
          'Keberagaman kemampuan belajar, minat, hobi, serta kondisi ekonomi keluarga.',
        ],
      },
      {
        id: 'm3-pendapat',
        title: 'Menghargai Perbedaan Pendapat dan Latar Belakang',
        paragraphs: [
          'Saat kerja kelompok atau rapat kelas, sangat wajar jika muncul usulan yang berbeda-beda. Menghargai perbedaan pendapat berarti mendengarkan penjelasan teman hingga selesai tanpa memotong pembicaraan, tidak menertawakan ide yang dianggap unik, dan menanggapi isinya—bukan menyerang pribadinya.',
          'Demikian pula terhadap latar belakang teman. Jangan pernah menjadikan logat bicara, pekerjaan orang tua, warna kulit, atau kondisi fisik teman sebagai bahan candaan. Setiap siswa memiliki martabat yang sama untuk dihormati.',
        ],
      },
      {
        id: 'm3-contoh',
        title: 'Contoh Perilaku Toleransi dalam Kehidupan Sehari-Hari',
        paragraphs: [
          'Toleransi tidak hanya dibahas di buku pelajaran, tetapi perlu dihidupkan lewat kebiasaan nyata setiap hari di sekolah maupun di rumah.',
          'Contoh perilaku toleransi yang mudah dipraktikkan siswa SMP:',
        ],
        points: [
          'Menjaga ketenangan saat teman yang berbeda agama sedang beribadah atau berdoa.',
          'Mau satu kelompok tugas dengan siapa saja saat guru membagi kelompok secara acak.',
          'Mendengarkan dengan antusias ketika teman bercerita tentang budaya atau kebiasaan daerah asalnya.',
          'Tidak menghakimi selera musik, gaya belajar, atau hobi teman selama hal tersebut positif.',
        ],
      },
      {
        id: 'm3-pancasila',
        title: 'Hubungan Toleransi dengan Nilai-Nilai Pancasila',
        paragraphs: [
          'Sikap toleransi merupakan cerminan langsung dari nilai-nilai luhur Pancasila yang menjadi dasar kehidupan berbangsa di Indonesia. Semboyan Bhinneka Tunggal Ika mengingatkan kita bahwa meskipun berbeda-beda, kita tetap satu kesatuan yang saling menguatkan.',
          'Secara khusus, toleransi berkaitan erat dengan Sila Pertama (menghormati kebebasan beragama), Sila Kedua (memperlakukan sesama secara adil dan beradab), Sila Ketiga (menjaga persatuan di tengah keberagaman sekolah), Sila Keempat (menghargai pendapat dalam musyawarah), serta Sila Kelima (bersikap adil tanpa diskriminasi kepada seluruh teman).',
        ],
      },
    ],
    smpExamples: [
      {
        context: 'Saat bulan puasa atau jam ibadah keagamaan di sekolah',
        action:
          'Siswa yang sedang tidak berpuasa atau berbeda keyakinan tetap menjaga sikap hormat, tidak mengganggu, dan memberi kesempatan teman beribadah dengan tenang.',
      },
      {
        context: 'Saat memilih tema mading kelas dan muncul dua ide berbeda',
        action:
          'Teman-teman mendengarkan kelebihan kedua ide dengan terbuka, lalu menggabungkan unsur terbaik dari masing-masing usulan.',
      },
      {
        context: 'Saat teman memiliki logat bahasa daerah yang khas',
        action:
          'Alih-alih menirukan untuk mengejek, teman-teman menghargainya dan bahkan tertarik belajar beberapa kosakata sapaan dari daerah tersebut.',
      },
    ],
    tipsTitle: 'Tips Sahabat dari Alya',
    tips: [
      'Ganti rasa curiga dengan rasa ingin tahu yang sopan: belajar tentang perbedaan teman justru memperluas wawasan kita.',
      'Saat tidak sependapat, gunakan kalimat ramah seperti "Idemu menarik, bagaimana kalau kita tambahkan..." daripada langsung bilang "Salah!".',
      'Ingat bahwa kelas yang rukun dan saling menghargai membuat semua siswa betah belajar bersama.',
    ],
    reflectionQuestion:
      'Mengapa kita harus menghargai perbedaan pendapat maupun latar belakang teman di sekolah?',
    reflectionPlaceholder:
      'Tuliskan alasanmu tentang pentingnya sikap toleransi di kelas dan lingkungan SMP...',
    reflectionFeedback:
      'Pemikiran yang bijak! Alya setuju banget—saat kita saling menghargai perbedaan, persahabatan di sekolah jadi jauh lebih indah.',
  },

  // =========================================================================
  // MATERI 4 — GOTONG ROYONG DAN KEPEDULIAN
  // =========================================================================
  {
    id: 'gotong-royong',
    order: 4,
    title: 'Gotong Royong dan Kepedulian',
    shortTitle: 'Gotong Royong & Peduli',
    summary:
      'Pelajari arti gotong royong, pentingnya empati dan kepedulian, contoh kerja sama di SMP, serta manfaatnya bagi kenyamanan sekolah.',
    estimatedRead: '7 menit baca',
    guideId: 'nisa',
    guideIntro:
      'Halo, aku Nisa! Pekerjaan berat terasa ringan kalau dikerjakan bareng-bareng. Yuk kita pelajari bagaimana kepedulian dan gotong royong membuat sekolah makin nyaman!',
    tone: 'yellow',
    iconName: 'hand-heart',
    imageSrc: '/src/assets/images/materi_gotong_royong_1796772251077.jpg',
    imageAlt:
      'Ilustrasi siswa SMP Indonesia bergotong royong merapikan rak buku, menyiram tanaman, dan membersihkan ruang kelas dengan gembira',
    imageCaption:
      'Kerja sama membersihkan kelas dan merawat tanaman bersama membuat lingkungan belajar makin asri dan akrab.',
    objectives: [
      'Memahami makna gotong royong sebagai budaya kerja sama bangsa Indonesia.',
      'Menjelaskan pentingnya rasa peduli dan empati terhadap teman di sekolah.',
      'Menyebutkan contoh kegiatan gotong royong serta sikap membantu teman yang membutuhkan.',
      'Menguraikan manfaat kerja sama dalam membangun suasana sekolah yang nyaman.',
    ],
    introduction: [
      'Pernahkah kamu merasakan betapa cepatnya kelas menjadi bersih saat seluruh regu piket bekerja sama dibandingkan hanya satu orang yang menyapu sendirian? Itulah keajaiban dari gotong royong.',
      'Di balik kerja sama yang kompak, selalu ada rasa kepedulian—yaitu kepekaan hati untuk memperhatikan keadaan sekitar dan tergerak membantu tanpa harus diminta terlebih dahulu.',
    ],
    submaterials: [
      {
        id: 'm4-pengertian',
        title: 'Pengertian Gotong Royong',
        paragraphs: [
          'Gotong royong adalah kegiatan bekerja bersama-sama secara sukarela dan saling membantu untuk mencapai tujuan bersama demi kebaikan semua orang. Nilai ini telah lama menjadi jati diri masyarakat Indonesia dan menjadi bagian penting dari Profil Pelajar Pancasila.',
          'Dalam gotong royong, tidak ada yang merasa paling hebat atau justru melemparkan semua tugas kepada satu orang. Setiap anggota mengambil peran sesuai kemampuannya dengan semangat kebersamaan.',
        ],
      },
      {
        id: 'm4-kepedulian',
        title: 'Pentingnya Kepedulian terhadap Sesama',
        paragraphs: [
          'Kepedulian adalah sikap memperhatikan kebutuhan, perasaan, dan kesulitan orang lain serta berusaha memberikan dukungan yang tepat. Kepedulian lahir dari empati, yaitu kemampuan menempatkan diri di posisi orang lain.',
          'Di usia SMP, setiap siswa bisa mengalami hari yang berat—entah karena kesulitan pelajaran, sedang sakit, atau masalah di rumah. Kehadiran teman yang peduli, mau menanyakan kabar, dan siap membantu dapat membuat seseorang kembali bersemangat menjalani hari.',
        ],
      },
      {
        id: 'm4-contoh-sekolah',
        title: 'Contoh Gotong Royong di Lingkungan Sekolah',
        paragraphs: [
          'Ada banyak kegiatan sehari-hari di SMP yang menjadi kesempatan emas untuk mempraktikkan gotong royong secara nyata.',
          'Beberapa contoh gotong royong di lingkungan sekolah:',
        ],
        points: [
          'Melaksanakan jadwal piket kelas bersama secara adil: ada yang menyapu, merapikan meja, menghapus papan tulis, dan menyiram tanaman.',
          'Bekerja sama dalam kerja bakti sekolah, menghias kelas menjelang peringatan hari besar, atau menata pojok baca.',
          'Membagi tugas secara merata saat mengerjakan proyek kelompok sehingga semua anggota belajar dan berkontribusi.',
          'Menggalang aksi sosial atau kunjungan bersama untuk menjenguk teman kelas yang sedang sakit.',
        ],
      },
      {
        id: 'm4-membantu-teman',
        title: 'Sikap Membantu Teman yang Membutuhkan',
        paragraphs: [
          'Membantu teman tidak selalu membutuhkan biaya besar atau tenaga luar biasa. Justru bantuan tulus dalam hal-hal kecil setiap hari sering kali paling membekas di hati.',
          'Kamu bisa membantu teman dengan meminjamkan alat tulis saat ia lupa membawa, menjelaskan materi pelajaran yang belum ia pahami (bukan memberi contekan saat ulangan!), membantu membawa tumpukan buku, atau menemaninya ke UKS saat ia merasa pusing.',
        ],
      },
      {
        id: 'm4-manfaat',
        title: 'Manfaat Kerja Sama dalam Menciptakan Lingkungan Sekolah yang Nyaman',
        paragraphs: [
          'Ketika gotong royong dan kepedulian menjadi kebiasaan seluruh siswa, suasana sekolah berubah menjadi tempat yang terasa seperti rumah kedua.',
          'Manfaat nyata yang langsung terasa di sekolah antara lain:',
        ],
        points: [
          'Tugas dan pekerjaan bersama selesai lebih cepat, rapi, dan terasa jauh lebih ringan.',
          'Mempererat persahabatan serta mengurangi jarak antar-kelompok pertemanan di kelas.',
          'Menumbuhkan rasa memiliki bersama terhadap fasilitas sekolah sehingga semua ikut menjaganya.',
          'Menciptakan iklim kelas yang suportif, di mana setiap siswa merasa didukung saat menghadapi kesulitan.',
        ],
      },
    ],
    smpExamples: [
      {
        context: 'Teman sebangku tidak masuk sekolah selama tiga hari karena demam',
        action:
          'Nisa mengirimkan foto catatan pelajaran yang rapi, menanyakan kabarnya, dan membantu menjelaskan tugas yang tertinggal saat ia kembali masuk.',
      },
      {
        context: 'Saat kegiatan kerja bakti Jumat Bersih di halaman SMP',
        action:
          'Siswa membagi tugas tanpa saling menyuruh: ada yang memungut daun kering, menyiram pot bunga, dan merapikan alat kebersihan kembali ke tempatnya.',
      },
      {
        context: 'Ada teman satu kelompok presentasi yang gugup berbicara di depan kelas',
        action:
          'Anggota kelompok lain menyemangati, berlatih bersama sebelum tampil, dan memberi tepuk tangan hangat saat presentasi selesai.',
      },
    ],
    tipsTitle: 'Tips Kepedulian dari Nisa',
    tips: [
      'Latih kebiasaan peka sekitar: lihat apakah ada teman yang kesulitan membawa barang, terlihat bingung, atau duduk sendirian.',
      'Saat kerja kelompok, pastikan setiap teman mendapat bagian tugas yang jelas dan dihargai usahanya.',
      'Bantuan terbaik dalam belajar adalah mengajak belajar bersama agar teman ikut paham, bukan sekadar menyalin jawaban.',
    ],
    reflectionQuestion:
      'Bagaimana cara sederhana yang bisa kamu lakukan untuk menunjukkan kepedulian kepada teman di kelasmu?',
    reflectionPlaceholder:
      'Tuliskan ide aksi peduli atau gotong royong yang ingin kamu praktikkan di sekolah...',
    reflectionFeedback:
      'Hangat sekali! Nisa percaya kepedulian tulus yang kamu tulis akan membuat teman-teman di sekitarmu merasa sangat dihargai.',
  },

  // =========================================================================
  // MATERI 5 — MENYELESAIKAN KONFLIK DENGAN DAMAI
  // =========================================================================
  {
    id: 'konflik-damai',
    order: 5,
    title: 'Menyelesaikan Konflik dengan Damai',
    shortTitle: 'Konflik dengan Damai',
    summary:
      'Pelajari pengertian konflik, penyebab salah paham antarteman, cara bicara sopan, langkah dialog dan musyawarah, serta makna saling memaafkan.',
    estimatedRead: '7 menit baca',
    guideId: 'dito',
    guideIntro:
      'Hai, aku Dito! Beda pendapat sama teman itu hal biasa kok, yang penting cara kita menyelesaikannya tetap adem, sopan, dan nggak bikin hubungan rusak!',
    tone: 'purple',
    iconName: 'message-circle-heart',
    imageSrc: '/src/assets/images/materi_konflik_damai_1796772251940.jpg',
    imageAlt:
      'Ilustrasi siswa SMP Indonesia menyelesaikan salah paham secara damai melalui dialog hangat dan berjabat tangan di taman sekolah',
    imageCaption:
      'Mendengarkan dengan tenang dan berdialog jujur membuka jalan menuju solusi damai bagi semua pihak.',
    objectives: [
      'Memahami pengertian konflik sebagai bagian wajar dari interaksi sehari-hari.',
      'Mengenali penyebab umum terjadinya konflik atau salah paham antar-siswa SMP.',
      'Mempraktikkan cara menyampaikan pendapat dan perasaan secara sopan (asertif).',
      'Menerapkan langkah dialog, musyawarah, dan sikap saling memaafkan untuk menyelesaikan konflik.',
    ],
    introduction: [
      'Bahkan sahabat paling akrab pun sesekali bisa berbeda pendapat—misalnya saat menentukan konsep tugas proyek, jadwal latihan ekstrakurikuler, atau karena salah tangkap isi pesan chat. Munculnya perbedaan bukan berarti persahabatan harus berakhir.',
      'Yang menentukan apakah konflik menjadi masalah besar atau justru membuat kita makin dewasa adalah cara kita mengelolanya. Dengan dialog yang tenang dan sikap saling menghargai, konflik bisa diselesaikan secara damai.',
    ],
    submaterials: [
      {
        id: 'm5-pengertian',
        title: 'Pengertian Konflik dalam Kehidupan Sehari-Hari',
        paragraphs: [
          'Konflik adalah situasi ketika terjadi perbedaan pendapat, keinginan, kepentingan, atau kesalahpahaman antara dua orang atau lebih sehingga menimbulkan ketegangan. Dalam pergaulan di sekolah, konflik adalah hal yang manusiawi karena setiap orang memiliki pemikiran dan perasaan yang berbeda.',
          'Konflik tidak selalu berdampak buruk jika ditangani dengan benar. Justru melalui penyelesaian konflik yang sehat, kita belajar memahami sudut pandang teman, mengatur emosi, dan menemukan kesepakatan yang lebih adil.',
        ],
      },
      {
        id: 'm5-penyebab',
        title: 'Penyebab Terjadinya Konflik Antarteman',
        paragraphs: [
          'Mengetahui akar penyebab salah paham membantu kita menyelesaikannya dengan tepat, bukan sekadar saling menyalahkan.',
          'Beberapa penyebab konflik yang sering muncul di kalangan siswa SMP:',
        ],
        points: [
          'Kurangnya komunikasi atau salah menafsirkan nada pesan teks di grup chat.',
          'Pembagian tugas kelompok atau piket yang dirasa kurang adil.',
          'Candaan yang melewati batas hingga menyinggung perasaan teman.',
          'Mudah percaya pada kabar burung atau gosip tanpa menanyakan langsung kepada yang bersangkutan.',
          'Terbawa emosi sesaat sehingga mengucapkan kata-kata kasar sebelum berpikir jernih.',
        ],
      },
      {
        id: 'm5-pendapat-sopan',
        title: 'Cara Menyampaikan Pendapat dengan Sopan',
        paragraphs: [
          'Saat merasa tidak setuju atau kecewa, kita boleh menyampaikannya—asalkan dengan cara yang asertif, yaitu jujur dan tegas namun tetap sopan tanpa membentak atau menghina. Gunakan teknik "Pesan Aku" (I-Message): fokus menjelaskan perasaanmu dan kejadiannya, bukan menyerang karakter teman.',
          'Contohnya, daripada berkata "Kamu selalu egois dan nggak pernah dengerin!", jauh lebih baik mengatakan "Aku merasa sedih ketika ideku belum sempat didengar. Bolehkah aku jelaskan dulu pendapatku?" Kalimat yang tenang membuat teman lebih mudah mendengarkan.',
        ],
      },
      {
        id: 'm5-dialog-musyawarah',
        title: 'Penyelesaian Konflik melalui Dialog dan Musyawarah',
        paragraphs: [
          'Dialog dan musyawarah adalah cara paling bermartabat untuk menyelesaikan perselisihan tanpa kekerasan. Kedua belah pihak duduk bersama dengan kepala dingin untuk mencari solusi menang-menang (win-win solution).',
          'Langkah praktis menyelesaikan konflik lewat dialog dan musyawarah:',
        ],
        points: [
          'Tenangkan diri terlebih dahulu: tarik napas dalam dan tunda bicara beberapa menit jika emosi masih tinggi.',
          'Bicara langsung secara pribadi dengan baik-baik, bukan menyindir lewat status media sosial.',
          'Dengarkan penjelasan teman sampai selesai tanpa memotong, lalu cek apakah kita sudah memahami maksudnya.',
          'Cari jalan tengah bersama yang adil bagi semua pihak. Jika kesulitan menemukan solusi, mintalah bantuan wali kelas atau guru BK sebagai penengah yang netral.',
        ],
      },
      {
        id: 'm5-memaafkan',
        title: 'Pentingnya Saling Memaafkan dan Menghargai',
        paragraphs: [
          'Mengakui kesalahan dan meminta maaf dengan tulus bukan tanda kelemahan, melainkan bukti keberanian dan kedewasaan diri. Permintaan maaf yang baik disertai kesediaan memperbaiki sikap agar kesalahan yang sama tidak terulang.',
          'Di sisi lain, memaafkan teman membantu melepaskan rasa kesal dan dendam dari hati kita sendiri. Dengan saling memaafkan dan kembali menghargai satu sama lain, suasana kelas tetap harmonis dan persahabatan bisa terus bertumbuh.',
        ],
      },
    ],
    smpExamples: [
      {
        context: 'Dua anggota kelompok berdebat keras karena berbeda ide desain poster kelas',
        action:
          'Dito mengajak keduanya berhenti sejenak, menuliskan kelebihan masing-masing ide di kertas, lalu bermusyawarah memadukan warna dari ide pertama dan gambar dari ide kedua.',
      },
      {
        context: 'Salah paham karena balasan chat teman terasa singkat dan dingin',
        action:
          'Alih-alih langsung marah atau menyindir di story, siswa bertanya baik-baik keesokan harinya di sekolah—ternyata temannya sedang terburu-buru membantu orang tua.',
      },
      {
        context: 'Tidak sengaja mengucapkan candaan yang membuat teman tersinggung',
        action:
          'Siswa segera menemui temannya, meminta maaf secara tulus tanpa membela diri berlebihan, dan berjanji lebih berhati-hati memilih kata.',
      },
    ],
    tipsTitle: 'Tips Damai dari Dito',
    tips: [
      'Gunakan aturan jeda 10 detik: tarik napas dulu sebelum membalas ucapan atau chat yang membuatmu kesal.',
      'Selesaikan masalah langsung dengan orangnya, jangan menyebar cerita ke banyak orang atau menyindir di media sosial.',
      'Ingat tujuan musyawarah bukan mencari siapa yang paling menang, melainkan mencari solusi terbaik agar semua nyaman.',
    ],
    reflectionQuestion:
      'Mengapa konflik atau perbedaan pendapat antarteman sebaiknya diselesaikan melalui dialog dan musyawarah?',
    reflectionPlaceholder:
      'Tuliskan pendapatmu tentang manfaat menyelesaikan masalah dengan tenang dan bermusyawarah...',
    reflectionFeedback:
      'Keren banget! Dito setuju—menyelesaikan masalah lewat obrolan yang tenang bikin hati lega dan persahabatan tetap terjaga.',
  },

  // =========================================================================
  // MATERI 6 — HAK DAN KEWAJIBAN SISWA
  // =========================================================================
  {
    id: 'hak-kewajiban',
    order: 6,
    title: 'Hak dan Kewajiban Siswa',
    shortTitle: 'Hak & Kewajiban',
    summary:
      'Pahami pengertian hak dan kewajiban, hak siswa atas perlindungan dan rasa aman, kewajiban di sekolah, serta cara menjalankannya secara seimbang.',
    estimatedRead: '7 menit baca',
    guideId: 'raka',
    guideIntro:
      'Kita sampai di materi keenam! Bersama Raka, yuk kita pahami apa saja hak kita sebagai siswa SMP dan kewajiban yang membuat hak semua orang tetap terjaga.',
    tone: 'blue',
    iconName: 'scale',
    imageSrc: '/src/assets/images/materi_hak_kewajiban_1796772253886.jpg',
    imageAlt:
      'Ilustrasi siswa SMP Indonesia mengangkat tangan dengan sopan untuk berpendapat di kelas yang tertib bersama guru batik dan papan kesepakatan kelas',
    imageCaption:
      'Mengangkat tangan dengan sopan dan saling mendengarkan menunjukkan keseimbangan antara hak berpendapat dan kewajiban menjaga ketertiban.',
    objectives: [
      'Menjelaskan pengertian hak dan kewajiban dengan bahasa yang sederhana.',
      'Mengidentifikasi hak-hak siswa di lingkungan sekolah, termasuk hak atas rasa aman.',
      'Mengidentifikasi kewajiban siswa untuk menjaga ketertiban dan kenyamanan bersama.',
      'Memberikan contoh pelaksanaan hak dan kewajiban secara seimbang dalam keseharian SMP.',
    ],
    introduction: [
      'Setiap siswa yang datang ke sekolah memiliki hak yang harus dihormati—seperti mendapatkan pelajaran yang baik, fasilitas yang layak, dan rasa aman. Namun, hak setiap orang juga berdampingan dengan hak teman-teman lainnya.',
      'Di sinilah kewajiban berperan penting. Ketika kita menjalankan kewajiban dengan bertanggung jawab, kita sedang memastikan bahwa baik diri sendiri maupun teman-teman di sekitar bisa menikmati haknya dengan adil.',
    ],
    submaterials: [
      {
        id: 'm6-pengertian',
        title: 'Pengertian Hak dan Kewajiban',
        paragraphs: [
          'Hak adalah segala sesuatu yang secara sah berhak kita terima, miliki, atau peroleh sesuai dengan peran kita sebagai anak dan pelajar. Sementara itu, kewajiban adalah segala sesuatu yang harus kita lakukan dengan penuh tanggung jawab.',
          'Hak dan kewajiban bagaikan dua sisi mata uang yang tidak dapat dipisahkan. Kita tidak bisa hanya menuntut hak tanpa mau menjalankan kewajiban, dan sebaliknya, siswa yang telah menjalankan kewajibannya tentu berhak memperoleh perlindungan serta penghargaan yang layak.',
        ],
      },
      {
        id: 'm6-hak-siswa',
        title: 'Hak Siswa di Lingkungan Sekolah',
        paragraphs: [
          'Sebagai pelajar SMP, negara dan sekolah menjamin sejumlah hak penting agar kamu dapat belajar serta berkembang dengan optimal.',
          'Hak-hak utama siswa di lingkungan sekolah meliputi:',
        ],
        points: [
          'Memperoleh pendidikan, bimbingan belajar, dan penilaian yang objektif serta adil dari guru.',
          'Menggunakan fasilitas sekolah seperti ruang kelas, perpustakaan, laboratorium, lapangan olahraga, dan UKS.',
          'Menyampaikan pendapat, bertanya saat belum paham, serta mengikuti ekstrakurikuler atau organisasi seperti OSIS.',
          'Mendapatkan perlakuan yang sama tanpa diskriminasi serta dihargai martabatnya sebagai anak.',
        ],
      },
      {
        id: 'm6-kewajiban-siswa',
        title: 'Kewajiban Siswa di Lingkungan Sekolah',
        paragraphs: [
          'Agar seluruh kegiatan belajar berjalan lancar dan suasana sekolah tetap kondusif, setiap siswa memiliki kewajiban yang perlu dijalankan dengan kesadaran sendiri—bukan sekadar karena takut dihukum.',
          'Kewajiban utama siswa di sekolah antara lain:',
        ],
        points: [
          'Mengikuti pembelajaran dengan sungguh-sungguh, datang tepat waktu, dan mengerjakan tugas dengan jujur.',
          'Menghormati guru, tenaga kependidikan, petugas sekolah, serta menyayangi dan menghargai sesama teman.',
          'Mematuhi tata tertib sekolah dan kesepakatan kelas yang telah disusun bersama.',
          'Menjaga kebersihan, keindahan, dan keutuhan seluruh fasilitas sekolah agar dapat dipakai bersama.',
        ],
      },
      {
        id: 'm6-perlindungan',
        title: 'Hak Memperoleh Perlindungan dan Rasa Aman',
        paragraphs: [
          'Salah satu hak paling mendasar dalam Sekolah Ramah Anak adalah hak memperoleh perlindungan dan rasa aman. Setiap siswa berhak terbebas dari kekerasan fisik, hukuman yang merendahkan martabat, pelecehan, eksploitasi, maupun perundungan baik secara langsung maupun daring.',
          'Jika sewaktu-waktu rasa amanmu terganggu di lingkungan sekolah, kamu berhak mendapatkan pendampingan yang cepat, rahasia, dan berpihak pada keselamatanmu melalui wali kelas, guru BK, tim pencegahan kekerasan sekolah, maupun orang tua.',
        ],
      },
      {
        id: 'm6-seimbang',
        title: 'Contoh Pelaksanaan Hak dan Kewajiban secara Seimbang',
        paragraphs: [
          'Keseimbangan hak dan kewajiban membuat suasana kelas berjalan harmonis. Ketika kamu ingin hakmu dihormati, mulailah dengan memenuhi kewajibanmu kepada orang lain.',
          'Perhatikan contoh keseimbangan berikut dalam keseharian di SMP:',
        ],
        points: [
          'Berhak meminjam buku di perpustakaan ↔ Berkewajiban merawat buku tersebut dan mengembalikannya tepat waktu.',
          'Berhak menyampaikan pendapat saat diskusi kelas ↔ Berkewajiban mendengarkan teman lain dengan tenang saat gilirannya berbicara.',
          'Berhak belajar di ruang kelas yang bersih dan sejuk ↔ Berkewajiban membuang sampah pada tempatnya dan menjalankan piket.',
          'Berhak diperlakukan ramah dan aman di sekolah ↔ Berkewajiban tidak mengejek, memukul, atau merundung teman siapa pun.',
        ],
      },
    ],
    smpExamples: [
      {
        context: 'Menggunakan perpustakaan sekolah untuk membaca dan mengerjakan tugas',
        action:
          'Siswa menikmati hak membaca buku yang tersedia sekaligus menjalankan kewajiban menjaga ketenangan dan mengembalikan buku ke rak dengan rapi.',
      },
      {
        context: 'Saat sesi tanya jawab pelajaran di kelas',
        action:
          'Raka mengangkat tangan dengan sopan untuk menggunakan hak bertanya, lalu mendengarkan jawaban guru dan pertanyaan teman lain tanpa menyela.',
      },
      {
        context: 'Menggunakan lapangan olahraga bersama saat jam istirahat',
        action:
          'Siswa bermain dengan gembira, berbagi area lapangan secara bergantian dengan kelas lain, dan mengembalikan bola ke ruang olahraga setelah selesai.',
      },
    ],
    tipsTitle: 'Tips Keseimbangan dari Raka',
    tips: [
      'Biasakan mendahulukan kewajiban sebelum menuntut hak—hasilnya, semua orang di kelas akan lebih saling percaya.',
      'Hakmu berhenti di titik ketika hak temanmu mulai terganggu, misalnya saat berbicara terlalu keras ketika teman lain sedang fokus ujian.',
      'Ketahui siapa wali kelas dan guru BK di sekolahmu agar kamu selalu tahu tempat meminta perlindungan saat membutuhkan.',
    ],
    reflectionQuestion:
      'Sebutkan satu contoh hak yang kamu nikmati di sekolah dan kewajiban apa yang perlu kamu lakukan agar hak tersebut tetap terjaga untuk semua!',
    reflectionPlaceholder:
      'Contoh: Aku berhak belajar di kelas yang bersih, maka kewajibanku adalah...',
    reflectionFeedback:
      'Tepat sekali! Raka bangga kamu memahami bahwa keseimbangan hak dan kewajiban adalah kunci Sekolah Ramah Anak.',
  },
];

export const LEARNING_MATERIAL_MAP: Record<string, LearningMaterialDetail> =
  LEARNING_MATERIALS.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<string, LearningMaterialDetail>);
