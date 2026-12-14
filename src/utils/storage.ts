import { CharacterId, GradeLevel, LocalProgress, SectionId } from '../types';

const STORAGE_KEY = 'sahabat_sekolah_progress_v1';

const VALID_CHARACTERS: CharacterId[] = ['alya', 'raka', 'nisa', 'dito'];
const VALID_GRADES: GradeLevel[] = ['', 'VII', 'VIII', 'IX'];
const VALID_SECTIONS: SectionId[] = [
  'beranda',
  'tentang',
  'belajar',
  'video',
  'bermain',
  'kuis',
  'aksi',
  'inspirasi',
  'profil',
];

const VALID_MATERIALS: string[] = [
  'mengenal-sra',
  'stop-perundungan',
  'toleransi-perbedaan',
  'gotong-royong',
  'konflik-damai',
  'hak-kewajiban',
];

export const DEFAULT_PROGRESS: LocalProgress = {
  companionId: 'alya',
  studentName: '',
  grade: '',
  visitedSections: ['beranda'],
  checkedReflections: {},
  visitedMaterials: [],
  reflectionNotes: {},
};

/**
 * Membaca progres lokal dari LocalStorage secara aman.
 * Website tetap berjalan penuh menggunakan DEFAULT_PROGRESS bila penyimpanan diblokir.
 */
export function loadLocalProgress(): { progress: LocalProgress; storageAvailable: boolean } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { progress: DEFAULT_PROGRESS, storageAvailable: false };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { progress: DEFAULT_PROGRESS, storageAvailable: true };
    }
    const parsed = JSON.parse(raw) as Partial<LocalProgress>;

    const companionId: CharacterId = VALID_CHARACTERS.includes(parsed.companionId as CharacterId)
      ? (parsed.companionId as CharacterId)
      : DEFAULT_PROGRESS.companionId;

    const grade: GradeLevel = VALID_GRADES.includes(parsed.grade as GradeLevel)
      ? (parsed.grade as GradeLevel)
      : DEFAULT_PROGRESS.grade;

    const studentName =
      typeof parsed.studentName === 'string' ? parsed.studentName.slice(0, 32) : '';

    const visitedSections = Array.isArray(parsed.visitedSections)
      ? Array.from(
          new Set(
            parsed.visitedSections.filter((item): item is SectionId =>
              VALID_SECTIONS.includes(item as SectionId)
            )
          )
        )
      : DEFAULT_PROGRESS.visitedSections;

    const checkedReflections: Record<string, number> = {};
    if (parsed.checkedReflections && typeof parsed.checkedReflections === 'object') {
      for (const [key, value] of Object.entries(parsed.checkedReflections)) {
        if (typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 5) {
          checkedReflections[key] = value;
        }
      }
    }

    const visitedMaterials = Array.isArray(parsed.visitedMaterials)
      ? Array.from(
          new Set(
            parsed.visitedMaterials.filter(
              (item): item is string => typeof item === 'string' && VALID_MATERIALS.includes(item)
            )
          )
        )
      : [];

    const reflectionNotes: Record<string, string> = {};
    if (parsed.reflectionNotes && typeof parsed.reflectionNotes === 'object') {
      for (const [key, value] of Object.entries(parsed.reflectionNotes)) {
        if (VALID_MATERIALS.includes(key) && typeof value === 'string') {
          reflectionNotes[key] = value.slice(0, 1000);
        }
      }
    }

    return {
      progress: {
        companionId,
        studentName,
        grade,
        visitedSections: visitedSections.length > 0 ? visitedSections : ['beranda'],
        checkedReflections,
        visitedMaterials,
        reflectionNotes,
      },
      storageAvailable: true,
    };
  } catch {
    return { progress: DEFAULT_PROGRESS, storageAvailable: false };
  }
}

export function saveLocalProgress(progress: LocalProgress): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function clearLocalProgress(): LocalProgress {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Abaikan bila LocalStorage tidak tersedia; tetap kembalikan nilai awal.
  }
  return {
    ...DEFAULT_PROGRESS,
    visitedSections: ['beranda'],
    checkedReflections: {},
    visitedMaterials: [],
    reflectionNotes: {},
  };
}
