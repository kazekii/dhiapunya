import { CharacterId, PastelTone } from '../types';

export type BadgeDomainId =
  | 'peduli'
  | 'toleransi'
  | 'antibullying'
  | 'kebersihan'
  | 'inspiratif';

export interface KindnessChallenge {
  id: string;
  order: number;
  title: string;
  tip: string;
  domain: BadgeDomainId;
  domainLabel: string;
  guideId: CharacterId;
  tone: PastelTone;
  appreciationMessage: string;
}

export interface WeeklyMission {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  actionIdea: string;
  domain: BadgeDomainId;
  guideId: CharacterId;
  tone: PastelTone;
  imageSrc: string;
  imageAlt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  category: string;
  story: string;
  createdAt: number;
}

export interface AppreciationNote {
  id: string;
  message: string;
  tone: PastelTone;
  authorLabel: string;
  isPersonal: boolean;
}

export interface FriendBadgeDefinition {
  id: BadgeDomainId;
  title: string;
  description: string;
  criteriaText: string;
  tone: PastelTone;
  guideId: CharacterId;
}

export interface FriendBadgeProgress {
  badge: FriendBadgeDefinition;
  current: number;
  target: number;
  percent: number;
  unlocked: boolean;
  statusNote: string;
}

export interface LocalActionState {
  completedChallenges: string[];
  completedMissions: string[];
  journalEntries: JournalEntry[];
  personalNotes: AppreciationNote[];
}

export const ACTION_HERO = {
  kicker: 'Penerapan Perilaku Positif Siswa SMP · Sekolah Ramah Anak',
  title: 'AKSI SAHABAT',
  slogan: 'Aksi Kecil, Dampak Besar!',
  description:
    'Menjadi sahabat yang baik dimulai dari tindakan sederhana. Yuk, lakukan kebaikan setiap hari dan ciptakan sekolah yang aman, nyaman, serta menyenangkan untuk semua!',
  imageSrc: '/src/assets/images/aksi_sahabat_hero_1796776163580.jpg',
  imageAlt:
    'Ilustrasi kartun 2D Alya, Raka, Nisa, dan Dito berseragam SMP sedang melakukan kegiatan positif bersama seperti membantu membawa buku, menyapa ramah, menyiram tanaman, dan membuang sampah kertas ke tempat daur ulang',
  caption:
    'Alya, Raka, Nisa, dan Dito mengajakmu memulai aksi kebaikan nyata dari langkah kecil hari ini!',
};

// =========================================================================
// B. TANTANGAN KEBAIKAN HARI INI (15 TANTANGAN)
// =========================================================================
export const KINDNESS_CHALLENGES: KindnessChallenge[] = [
  {
    id: 'tk-01',
    order: 1,
    title: 'Menyapa teman dengan ramah',
    tip: 'Berikan senyum hangat dan sapaan pagi saat bertemu teman di gerbang atau koridor kelas.',
    domain: 'inspiratif',
    domainLabel: 'Persahabatan',
    guideId: 'alya',
    tone: 'green',
    appreciationMessage:
      'Keren! Sapaan ramahmu bisa membuat pagi temanmu terasa jauh lebih cerah dan bersemangat!',
  },
  {
    id: 'tk-02',
    order: 2,
    title: 'Membantu teman yang mengalami kesulitan',
    tip: 'Tawarkan bantuan saat melihat teman kesulitan memahami pelajaran atau membawa barang berat.',
    domain: 'peduli',
    domainLabel: 'Kepedulian',
    guideId: 'nisa',
    tone: 'yellow',
    appreciationMessage:
      'Hebat sekali! Kepedulianmu membuktikan bahwa temanmu tidak sendirian menghadapi kesulitan.',
  },
  {
    id: 'tk-03',
    order: 3,
    title: 'Mengucapkan terima kasih kepada orang lain',
    tip: 'Ucapkan terima kasih dengan tulus kepada guru, teman, petugas kebersihan, atau penjaga kantin.',
    domain: 'inspiratif',
    domainLabel: 'Apresiasi',
    guideId: 'alya',
    tone: 'blue',
    appreciationMessage:
      'Manis sekali! Kata "terima kasih" yang tulus membuat orang lain merasa dihargai usahanya.',
  },
  {
    id: 'tk-04',
    order: 4,
    title: 'Menghargai pendapat teman',
    tip: 'Dengarkan ide teman saat diskusi kelompok sampai selesai tanpa memotong atau meremehkan.',
    domain: 'toleransi',
    domainLabel: 'Toleransi',
    guideId: 'raka',
    tone: 'blue',
    appreciationMessage:
      'Mantap! Menghargai pendapat berbeda membuat suasana diskusi kelas makin terbuka dan seru.',
  },
  {
    id: 'tk-05',
    order: 5,
    title: 'Mengajak teman baru bermain bersama',
    tip: 'Ajak murid pindahan atau teman yang terlihat sendirian untuk mengobrol atau bermain saat istirahat.',
    domain: 'toleransi',
    domainLabel: 'Toleransi',
    guideId: 'alya',
    tone: 'green',
    appreciationMessage:
      'Luar biasa! Ajakanmu membantu teman baru merasa diterima di keluarga besar sekolah.',
  },
  {
    id: 'tk-06',
    order: 6,
    title: 'Tidak mengejek kekurangan orang lain',
    tip: 'Jaga ucapan agar selalu sopan dan tidak menjadikan penampilan atau kelemahan teman sebagai candaan.',
    domain: 'antibullying',
    domainLabel: 'Anti-Bullying',
    guideId: 'raka',
    tone: 'pink',
    appreciationMessage:
      'Sikap dewasa! Menjaga lisan dari ejekan adalah benteng pertama mencegah perundungan verbal.',
  },
  {
    id: 'tk-07',
    order: 7,
    title: 'Membantu menjaga kebersihan kelas',
    tip: 'Buang sampah pada tempatnya, rapikan meja, dan bantu regu piket merapikan ruang belajar.',
    domain: 'kebersihan',
    domainLabel: 'Kebersihan',
    guideId: 'dito',
    tone: 'green',
    appreciationMessage:
      'Keren banget! Kelas yang bersih dan rapi membuat semua siswa lebih nyaman saat belajar.',
  },
  {
    id: 'tk-08',
    order: 8,
    title: 'Mendengarkan teman yang sedang bercerita',
    tip: 'Simpan ponsel sejenak, tatap dengan ramah, dan dengarkan cerita teman tanpa menghakimi.',
    domain: 'peduli',
    domainLabel: 'Kepedulian',
    guideId: 'nisa',
    tone: 'purple',
    appreciationMessage:
      'Hangat sekali! Menjadi pendengar yang tulus adalah hadiah berharga bagi seorang sahabat.',
  },
  {
    id: 'tk-09',
    order: 9,
    title: 'Meminta maaf ketika melakukan kesalahan',
    tip: 'Berani mengakui kekeliruan secara jujur tanpa membela diri berlebihan dan berjanji memperbaiki sikap.',
    domain: 'inspiratif',
    domainLabel: 'Kedewasaan',
    guideId: 'dito',
    tone: 'yellow',
    appreciationMessage:
      'Berani dan bijak! Meminta maaf dengan tulus menunjukkan hati yang besar dan menjaga persahabatan.',
  },
  {
    id: 'tk-10',
    order: 10,
    title: 'Mengajak teman menyelesaikan masalah dengan damai',
    tip: 'Saat terjadi salah paham, ajak teman berdialog dengan kepala dingin daripada saling menyindir.',
    domain: 'antibullying',
    domainLabel: 'Damai',
    guideId: 'dito',
    tone: 'purple',
    appreciationMessage:
      'Hebat! Kamu telah menjadi pembawa damai yang membantu lingkungan sekolah tetap rukun.',
  },
  {
    id: 'tk-11',
    order: 11,
    title: 'Tidak menyebarkan informasi yang menyakiti orang lain',
    tip: 'Tahan diri dari ikut meneruskan gosip, rumor, atau foto memalukan teman di grup chat.',
    domain: 'antibullying',
    domainLabel: 'Anti-Bullying',
    guideId: 'raka',
    tone: 'pink',
    appreciationMessage:
      'Bijak sekali! Menghentikan rantai gosip dan cyberbullying melindungi martabat semua teman.',
  },
  {
    id: 'tk-12',
    order: 12,
    title: 'Menghargai perbedaan antarteman',
    tip: 'Hormati perbedaan agama, suku, logat daerah, hobi, dan kepribadian setiap teman di kelas.',
    domain: 'toleransi',
    domainLabel: 'Toleransi',
    guideId: 'alya',
    tone: 'blue',
    appreciationMessage:
      'Indah sekali! Keberagaman justru membuat persahabatan di SMP makin kaya dan menyenangkan.',
  },
  {
    id: 'tk-13',
    order: 13,
    title: 'Membantu teman yang mengalami perundungan dengan cara aman',
    tip: 'Jangan ikut tertawa; dampingi korban ke tempat aman dan segera beritahu wali kelas atau guru BK.',
    domain: 'antibullying',
    domainLabel: 'Anti-Bullying',
    guideId: 'raka',
    tone: 'pink',
    appreciationMessage:
      'Kamu pahlawan sejati (upstander)! Keberanianmu melapor dan mendampingi membuat sekolah lebih aman.',
  },
  {
    id: 'tk-14',
    order: 14,
    title: 'Menjaga fasilitas sekolah',
    tip: 'Rawat meja, kursi, buku perpustakaan, tanaman taman, dan alat olahraga agar awet dipakai bersama.',
    domain: 'kebersihan',
    domainLabel: 'Kebersihan',
    guideId: 'dito',
    tone: 'green',
    appreciationMessage:
      'Bertanggung jawab sekali! Merawat fasilitas sekolah menunjukkan rasa memiliki yang tinggi.',
  },
  {
    id: 'tk-15',
    order: 15,
    title: 'Memberikan semangat kepada teman',
    tip: 'Ucapkan kalimat penyemangat sebelum teman presentasi, mengikuti lomba, atau saat ia sedang sedih.',
    domain: 'peduli',
    domainLabel: 'Kepedulian',
    guideId: 'nisa',
    tone: 'yellow',
    appreciationMessage:
      'Luar biasa! Satu kalimat penyemangat darimu bisa menumbuhkan rasa percaya diri temanmu.',
  },
];

// =========================================================================
// C. MISI SAHABAT MINGGU INI (5 MISI SEKOLAH RAMAH ANAK)
// =========================================================================
export const WEEKLY_MISSIONS: WeeklyMission[] = [
  {
    id: 'misi-peduli',
    order: 1,
    title: 'Misi Peduli',
    subtitle: 'Membantu teman yang membutuhkan',
    description:
      'Peka terhadap keadaan sekitar di kelas maupun lorong sekolah. Bantu teman yang kesulitan membawa buku, tertinggal catatan karena sakit, atau membutuhkan teman bercerita.',
    actionIdea: 'Target minggu ini: Bantu minimal 2 teman secara tulus tanpa menunggu diminta.',
    domain: 'peduli',
    guideId: 'nisa',
    tone: 'yellow',
    imageSrc: '/src/assets/images/misi_peduli_1796776162502.jpg',
    imageAlt: 'Ilustrasi Nisa membantu teman mengumpulkan buku yang terjatuh di koridor sekolah',
  },
  {
    id: 'misi-bersih',
    order: 2,
    title: 'Misi Bersih',
    subtitle: 'Menjaga kebersihan lingkungan sekolah',
    description:
      'Wujudkan kelas dan halaman SMP yang sehat serta asri dengan memilah sampah, merapikan meja belajar sebelum pulang, dan ikut merawat tanaman kelas.',
    actionIdea: 'Target minggu ini: Jalankan piket dengan kompak dan rapikan area mejamu setiap hari.',
    domain: 'kebersihan',
    guideId: 'dito',
    tone: 'green',
    imageSrc: '/src/assets/images/misi_bersih_1796776164848.jpg',
    imageAlt: 'Ilustrasi dua siswa SMP menyiram tanaman kelas dan memilah sampah kertas daur ulang',
  },
  {
    id: 'misi-toleransi',
    order: 3,
    title: 'Misi Toleransi',
    subtitle: 'Menghargai perbedaan dan tidak membeda-bedakan teman',
    description:
      'Buka ruang pertemanan seluas-luasnya dengan menghormati perbedaan suku, agama, hobi, dan pendapat serta mau bekerja sama dalam kelompok dengan siapa saja.',
    actionIdea: 'Target minggu ini: Berkenalan atau berdiskusi hangat dengan teman di luar lingkar biasanya.',
    domain: 'toleransi',
    guideId: 'alya',
    tone: 'blue',
    imageSrc: '/src/assets/images/misi_toleransi_1796776163639.jpg',
    imageAlt: 'Ilustrasi siswa SMP dari beragam latar belakang duduk akrab berbagi cerita di taman sekolah',
  },
  {
    id: 'misi-antibullying',
    order: 4,
    title: 'Misi Anti-Bullying',
    subtitle: 'Berani menolak perundungan dan mencari bantuan ketika diperlukan',
    description:
      'Tolak segala bentuk ejekan, pengucilan, maupun cyberbullying. Jadilah saksi peduli (upstander) yang mendampingi teman secara aman dan berani melapor ke guru BK atau wali kelas.',
    actionIdea: 'Target minggu ini: Pastikan obrolan langsung dan grup chat kelas bebas dari ejekan.',
    domain: 'antibullying',
    guideId: 'raka',
    tone: 'pink',
    imageSrc: '/src/assets/images/misi_antibullying_1796776163177.jpg',
    imageAlt: 'Ilustrasi Raka dan Alya mendampingi teman menuju guru yang ramah di lorong sekolah',
  },
  {
    id: 'misi-persahabatan',
    order: 5,
    title: 'Misi Persahabatan',
    subtitle: 'Membangun hubungan yang baik dengan teman',
    description:
      'Rawat suasana kelas yang akrab dan suportif dengan menyapa dengan 3S (Senyum, Sapa, Salam), saling memberi semangat, dan menyelesaikan salah paham lewat dialog sopan.',
    actionIdea: 'Target minggu ini: Berikan minimal satu kalimat apresiasi tulus kepada temanmu.',
    domain: 'inspiratif',
    guideId: 'alya',
    tone: 'purple',
    imageSrc: '/src/assets/images/misi_persahabatan_1796776166513.jpg',
    imageAlt: 'Ilustrasi Alya, Raka, Nisa, dan Dito bertukar kartu pesan positif di bawah pohon rindang sekolah',
  },
];

// =========================================================================
// D. KATEGORI JURNAL KEBAIKAN
// =========================================================================
export const JOURNAL_CATEGORIES: string[] = [
  'Kepedulian & Menolong Teman',
  'Toleransi & Menghargai Perbedaan',
  'Anti-Perundungan & Damai',
  'Kebersihan & Fasilitas Sekolah',
  'Persahabatan & Semangat Positif',
];

// =========================================================================
// E. PESAN POSITIF DINDING APRESIASI BAWAAN
// =========================================================================
export const DEFAULT_APPRECIATION_NOTES: AppreciationNote[] = [
  {
    id: 'ap-default-1',
    message: 'Terima kasih sudah menjadi teman yang baik.',
    tone: 'green',
    authorLabel: 'Pesan Alya',
    isPersonal: false,
  },
  {
    id: 'ap-default-2',
    message: 'Kamu berharga dan pantas dihargai.',
    tone: 'pink',
    authorLabel: 'Pesan Nisa',
    isPersonal: false,
  },
  {
    id: 'ap-default-3',
    message: 'Berbeda bukan berarti tidak bisa berteman.',
    tone: 'blue',
    authorLabel: 'Pesan Raka',
    isPersonal: false,
  },
  {
    id: 'ap-default-4',
    message: 'Kebaikan kecil bisa membuat hari seseorang lebih baik.',
    tone: 'yellow',
    authorLabel: 'Pesan Dito',
    isPersonal: false,
  },
  {
    id: 'ap-default-5',
    message: 'Mari saling mendukung dan menghargai.',
    tone: 'purple',
    authorLabel: 'Sahabat Sekolah',
    isPersonal: false,
  },
  {
    id: 'ap-default-6',
    message: 'Satu senyuman ramahmu hari ini bisa menyemangati teman sekelas.',
    tone: 'green',
    authorLabel: 'Sahabat Sekolah',
    isPersonal: false,
  },
];

// =========================================================================
// F. LENCANA SAHABAT (5 PENGHARGAAN VIRTUAL)
// =========================================================================
export const FRIEND_BADGES: FriendBadgeDefinition[] = [
  {
    id: 'peduli',
    title: 'Sahabat Peduli',
    description:
      'Peka terhadap perasaan teman, siap mendengarkan, dan sigap membantu saat dibutuhkan.',
    criteriaText: 'Selesaikan Misi Peduli atau minimal 2 Tantangan Kepedulian.',
    tone: 'yellow',
    guideId: 'nisa',
  },
  {
    id: 'toleransi',
    title: 'Sahabat Toleransi',
    description:
      'Menghargai keberagaman pendapat, budaya, serta menyambut semua teman dengan hangat.',
    criteriaText: 'Selesaikan Misi Toleransi atau minimal 2 Tantangan Toleransi.',
    tone: 'blue',
    guideId: 'alya',
  },
  {
    id: 'antibullying',
    title: 'Sahabat Anti-Bullying',
    description:
      'Berani menolak perundungan, menjaga ucapan, dan melindungi teman dengan cara aman.',
    criteriaText: 'Selesaikan Misi Anti-Bullying atau minimal 2 Tantangan Anti-Bullying.',
    tone: 'pink',
    guideId: 'raka',
  },
  {
    id: 'kebersihan',
    title: 'Sahabat Kebersihan',
    description:
      'Aktif menjaga kebersihan ruang kelas, lingkungan hijau, serta merawat fasilitas sekolah.',
    criteriaText: 'Selesaikan Misi Bersih atau 2 Tantangan Kebersihan & Fasilitas.',
    tone: 'green',
    guideId: 'dito',
  },
  {
    id: 'inspiratif',
    title: 'Sahabat Inspiratif',
    description:
      'Menebarkan energi positif melalui persahabatan, cerita kebaikan, dan kata-kata apresiasi.',
    criteriaText:
      'Selesaikan Misi Persahabatan, atau lakukan 3 aksi gabungan (tantangan/jurnal/apresiasi).',
    tone: 'purple',
    guideId: 'alya',
  },
];

export function computeBadgesProgress(state: LocalActionState): FriendBadgeProgress[] {
  const challengeMap = new Map(KINDNESS_CHALLENGES.map((c) => [c.id, c]));

  const countChallengesByDomain = (domain: BadgeDomainId) =>
    state.completedChallenges.filter((id) => challengeMap.get(id)?.domain === domain)
      .length;

  return FRIEND_BADGES.map((badge) => {
    if (badge.id === 'peduli') {
      const missionDone = state.completedMissions.includes('misi-peduli');
      const challengeCount = countChallengesByDomain('peduli');
      const target = 2;
      const current = missionDone ? target : Math.min(target, challengeCount);
      const unlocked = missionDone || challengeCount >= target;
      return {
        badge,
        current,
        target,
        percent: Math.round((current / target) * 100),
        unlocked,
        statusNote: unlocked
          ? 'Lencana telah diraih!'
          : `${challengeCount}/${target} tantangan kepedulian atau selesaikan Misi Peduli`,
      };
    }

    if (badge.id === 'toleransi') {
      const missionDone = state.completedMissions.includes('misi-toleransi');
      const challengeCount = countChallengesByDomain('toleransi');
      const target = 2;
      const current = missionDone ? target : Math.min(target, challengeCount);
      const unlocked = missionDone || challengeCount >= target;
      return {
        badge,
        current,
        target,
        percent: Math.round((current / target) * 100),
        unlocked,
        statusNote: unlocked
          ? 'Lencana telah diraih!'
          : `${challengeCount}/${target} tantangan toleransi atau selesaikan Misi Toleransi`,
      };
    }

    if (badge.id === 'antibullying') {
      const missionDone = state.completedMissions.includes('misi-antibullying');
      const challengeCount = countChallengesByDomain('antibullying');
      const target = 2;
      const current = missionDone ? target : Math.min(target, challengeCount);
      const unlocked = missionDone || challengeCount >= target;
      return {
        badge,
        current,
        target,
        percent: Math.round((current / target) * 100),
        unlocked,
        statusNote: unlocked
          ? 'Lencana telah diraih!'
          : `${challengeCount}/${target} tantangan anti-bullying atau selesaikan Misi Anti-Bullying`,
      };
    }

    if (badge.id === 'kebersihan') {
      const missionDone = state.completedMissions.includes('misi-bersih');
      const challengeCount = countChallengesByDomain('kebersihan');
      const target = 2;
      const current = missionDone ? target : Math.min(target, challengeCount);
      const unlocked = missionDone || challengeCount >= target;
      return {
        badge,
        current,
        target,
        percent: Math.round((current / target) * 100),
        unlocked,
        statusNote: unlocked
          ? 'Lencana telah diraih!'
          : `${challengeCount}/${target} tantangan kebersihan atau selesaikan Misi Bersih`,
      };
    }

    // Sahabat Inspiratif
    const missionDone = state.completedMissions.includes('misi-persahabatan');
    const combinedPoints =
      countChallengesByDomain('inspiratif') +
      state.journalEntries.length +
      state.personalNotes.length;
    const target = 3;
    const current = missionDone ? target : Math.min(target, combinedPoints);
    const unlocked = missionDone || combinedPoints >= target;
    return {
      badge,
      current,
      target,
      percent: Math.round((current / target) * 100),
      unlocked,
      statusNote: unlocked
        ? 'Lencana telah diraih!'
        : `${Math.min(target, combinedPoints)}/${target} aksi inspiratif atau selesaikan Misi Persahabatan`,
    };
  });
}

// =========================================================================
// PENYIMPANAN LOKAL (LOCALSTORAGE SAJA, TETAP BERFUNGSI TANPA LOCALSTORAGE)
// =========================================================================
const LOCAL_ACTION_KEY = 'sahabat_sekolah_aksi_sahabat_v1';

const DEFAULT_LOCAL_ACTION_STATE: LocalActionState = {
  completedChallenges: [],
  completedMissions: [],
  journalEntries: [],
  personalNotes: [],
};

export function loadLocalActionState(): {
  state: LocalActionState;
  storageAvailable: boolean;
} {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { state: DEFAULT_LOCAL_ACTION_STATE, storageAvailable: false };
    }
    const raw = window.localStorage.getItem(LOCAL_ACTION_KEY);
    if (!raw) {
      return { state: DEFAULT_LOCAL_ACTION_STATE, storageAvailable: true };
    }
    const parsed = JSON.parse(raw) as Partial<LocalActionState>;
    return {
      state: {
        completedChallenges: Array.isArray(parsed.completedChallenges)
          ? parsed.completedChallenges.filter((x): x is string => typeof x === 'string')
          : [],
        completedMissions: Array.isArray(parsed.completedMissions)
          ? parsed.completedMissions.filter((x): x is string => typeof x === 'string')
          : [],
        journalEntries: Array.isArray(parsed.journalEntries)
          ? parsed.journalEntries.filter(
              (item): item is JournalEntry =>
                Boolean(item) &&
                typeof item.id === 'string' &&
                typeof item.date === 'string' &&
                typeof item.category === 'string' &&
                typeof item.story === 'string'
            )
          : [],
        personalNotes: Array.isArray(parsed.personalNotes)
          ? parsed.personalNotes.filter(
              (item): item is AppreciationNote =>
                Boolean(item) &&
                typeof item.id === 'string' &&
                typeof item.message === 'string'
            )
          : [],
      },
      storageAvailable: true,
    };
  } catch {
    return { state: DEFAULT_LOCAL_ACTION_STATE, storageAvailable: false };
  }
}

export function saveLocalActionState(state: LocalActionState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LOCAL_ACTION_KEY, JSON.stringify(state));
    }
  } catch {
    // Tetap berfungsi normal di memori meskipun LocalStorage tidak aktif.
  }
}
