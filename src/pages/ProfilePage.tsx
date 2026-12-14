import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Edit3,
  GraduationCap,
  HeartHandshake,
  Home,
  Info,
  RotateCcw,
  Save,
  Sparkles,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CharacterAvatar } from '../components/common/CharacterAvatar';
import { CHARACTERS, CHARACTER_MAP } from '../data/characters';
import {
  CLOSING_CALL_TO_ACTION,
  DEFAULT_DEVELOPER_PROFILE,
  DeveloperProfileInfo,
  MEDIA_BENEFITS_PARAGRAPHS,
  MEDIA_FEATURES_LIST,
  MEDIA_IDENTITY_FACTS,
  PROFILE_MEDIA_HERO,
  loadLocalDeveloperProfile,
  saveLocalDeveloperProfile,
} from '../data/inspirationProfileData';
import { TONE_STYLES } from '../data/navigation';
import { CharacterId, LocalProgress, SectionId } from '../types';
import { playGameSound } from '../utils/gameAudio';

interface ProfilePageProps {
  progress: LocalProgress;
  onNavigate: (sectionId: SectionId) => void;
  onSelectCompanion: (characterId: CharacterId) => void;
}

const DEVELOPER_FIELDS: Array<{
  key: keyof DeveloperProfileInfo;
  label: string;
  placeholder: string;
}> = [
  { key: 'developerName', label: 'Nama Pengembang', placeholder: '[Nama Pengembang]' },
  { key: 'studyProgram', label: 'Program Studi', placeholder: '[Program Studi]' },
  { key: 'faculty', label: 'Fakultas', placeholder: '[Fakultas]' },
  { key: 'university', label: 'Universitas', placeholder: '[Universitas]' },
  { key: 'course', label: 'Mata Kuliah', placeholder: '[Mata Kuliah]' },
  { key: 'lecturer', label: 'Dosen Pengampu', placeholder: '[Dosen Pengampu]' },
  { key: 'year', label: 'Tahun Pembuatan', placeholder: '[Tahun Pembuatan]' },
  {
    key: 'additionalNote',
    label: 'Catatan Tambahan',
    placeholder: '[Isi informasi tambahan pengembang jika diperlukan]',
  },
];

export function ProfilePage({
  progress,
  onNavigate,
  onSelectCompanion,
}: ProfilePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [devProfile, setDevProfile] = useState<DeveloperProfileInfo>(() =>
    loadLocalDeveloperProfile()
  );
  const [draftProfile, setDraftProfile] = useState<DeveloperProfileInfo>(() =>
    loadLocalDeveloperProfile()
  );
  const [isEditingDev, setIsEditingDev] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const handleOpenEdit = () => {
    setDraftProfile(devProfile);
    setIsEditingDev(true);
    setSavedNotice(false);
  };

  const handleCancelEdit = () => {
    setDraftProfile(devProfile);
    setIsEditingDev(false);
  };

  const handleSaveDevProfile = (event: FormEvent) => {
    event.preventDefault();
    const cleaned: DeveloperProfileInfo = {
      developerName:
        draftProfile.developerName.trim() || DEFAULT_DEVELOPER_PROFILE.developerName,
      studyProgram:
        draftProfile.studyProgram.trim() || DEFAULT_DEVELOPER_PROFILE.studyProgram,
      faculty: draftProfile.faculty.trim() || DEFAULT_DEVELOPER_PROFILE.faculty,
      university:
        draftProfile.university.trim() || DEFAULT_DEVELOPER_PROFILE.university,
      course: draftProfile.course.trim() || DEFAULT_DEVELOPER_PROFILE.course,
      lecturer: draftProfile.lecturer.trim() || DEFAULT_DEVELOPER_PROFILE.lecturer,
      year: draftProfile.year.trim() || DEFAULT_DEVELOPER_PROFILE.year,
      additionalNote: draftProfile.additionalNote.trim(),
    };
    setDevProfile(cleaned);
    setDraftProfile(cleaned);
    saveLocalDeveloperProfile(cleaned);
    setIsEditingDev(false);
    setSavedNotice(true);
    playGameSound('correct', true);
    window.setTimeout(() => setSavedNotice(false), 3200);
  };

  const handleResetDevProfile = () => {
    setDevProfile(DEFAULT_DEVELOPER_PROFILE);
    setDraftProfile(DEFAULT_DEVELOPER_PROFILE);
    saveLocalDeveloperProfile(DEFAULT_DEVELOPER_PROFILE);
    setIsEditingDev(false);
    setSavedNotice(true);
    playGameSound('click', true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 },
        transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div className="space-y-16 sm:space-y-20 pb-10">
      {/* A. HERO HALAMAN PROFIL */}
      <section aria-labelledby="profil-media-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                {PROFILE_MEDIA_HERO.kicker}
              </p>
              <h1
                id="profil-media-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                {PROFILE_MEDIA_HERO.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#047857]">
                &ldquo;{PROFILE_MEDIA_HERO.slogan}&rdquo;
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {PROFILE_MEDIA_HERO.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  const el = document.getElementById('profil-pengembang');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Lihat Profil Pengembang</span>
              </motion.button>

              <button
                type="button"
                onClick={() => onNavigate('inspirasi')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFF8DB] text-[#1E3A5F] border border-slate-200 hover:border-[#FDE68A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                <span>Buka Pojok Inspirasi</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Media pembelajaran interaktif berbasis web · Tema Sekolah Ramah Anak ·
              Sasaran Siswa SMP
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="w-full rounded-3xl overflow-hidden border border-[#BFDBFE] bg-[#EBF4FF] flex flex-col"
            >
              <div className="relative flex-1 min-h-[250px] sm:min-h-[330px]">
                {!heroImgError ? (
                  <img
                    src={PROFILE_MEDIA_HERO.imageSrc}
                    alt={PROFILE_MEDIA_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <Info className="w-9 h-9 text-[#1D4ED8] mb-2" aria-hidden="true" />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {PROFILE_MEDIA_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {PROFILE_MEDIA_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. IDENTITAS WEBSITE & MANFAAT MEDIA PEMBELAJARAN INTERAKTIF */}
      <motion.section
        aria-labelledby="identitas-media-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        {...revealProps}
      >
        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#047857]">Identitas Media</p>
            <h2
              id="identitas-media-heading"
              className="font-display text-2xl font-bold text-[#1E3A5F]"
            >
              Mengenal Media Sahabat Sekolah
            </h2>
          </div>

          <dl className="divide-y divide-slate-100">
            {MEDIA_IDENTITY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
              >
                <dt className="sm:col-span-4 text-xs sm:text-sm font-semibold text-slate-500">
                  {fact.label}
                </dt>
                <dd className="sm:col-span-8 text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-[#FFF8DB] border border-[#FDE68A] p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#92400E]">
              Manfaat Media Pembelajaran
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1E3A5F]">
              Belajar Karakter Secara Menyenangkan dan Interaktif
            </h2>
          </div>

          <div className="space-y-3.5">
            {MEDIA_BENEFITS_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={`benefit-${idx}`}
                className="text-sm sm:text-[15px] text-slate-700 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Pilihan Pendamping Karakter Lokal */}
          <div className="pt-4 border-t border-[#FDE68A] space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#1E3A5F]">
                Karakter Pemandu Sahabat Sekolah
              </span>
              <span className="text-slate-600">
                Aktif: <strong>{CHARACTER_MAP[progress.companionId].name}</strong>
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CHARACTERS.map((char) => {
                const isSelected = progress.companionId === char.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => onSelectCompanion(char.id)}
                    aria-pressed={isSelected}
                    className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#1E3A5F] ring-2 ring-[#1E3A5F]/15'
                        : 'bg-white/75 border-white hover:bg-white'
                    }`}
                  >
                    <CharacterAvatar character={char} size="sm" />
                    <span className="text-xs font-semibold text-[#1E3A5F]">
                      {char.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.section>

      {/* C. FITUR-FITUR YANG TERSEDIA DI WEBSITE SAHABAT SEKOLAH */}
      <motion.section
        aria-labelledby="fitur-website-heading"
        className="space-y-7"
        {...revealProps}
      >
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-semibold text-[#6D28D9]">
            Ekosistem Belajar Lengkap
          </p>
          <h2
            id="fitur-website-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Fitur-Fitur Sahabat Sekolah
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Seluruh delapan ruang belajar dan aktivitas saling terhubung agar siswa SMP
            dapat membaca materi, menonton video, bermain, mengikuti kuis, mencatat aksi
            baik, dan mencari inspirasi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MEDIA_FEATURES_LIST.map((feature) => {
            const tone = TONE_STYLES[feature.tone];
            const guide = CHARACTER_MAP[feature.guideId];

            return (
              <motion.article
                key={feature.id}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.16 }}
                className="rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold tabular-nums ${tone.ink}`}>
                      Fitur 0{feature.order}
                    </span>
                    <CharacterAvatar character={guide} size="xs" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#1E3A5F]">
                    {feature.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(feature.id)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A5F] transition-colors cursor-pointer pt-2 border-t border-slate-100 whitespace-nowrap"
                >
                  <span>Kunjungi {feature.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* D. PROFIL PENGEMBANG (KOLOM INFORMASI YANG DAPAT DIEDIT) */}
      <motion.section
        id="profil-pengembang"
        aria-labelledby="profil-pengembang-heading"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 p-6 sm:p-9 space-y-6"
        {...revealProps}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#047857] inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Informasi Akademik &amp; Pengembang Media</span>
            </p>
            <h2
              id="profil-pengembang-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Profil Pengembang
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Kolom informasi pengembang di bawah ini dapat diperbarui secara lokal sesuai
              kebutuhan dokumentasi akademik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!isEditingDev ? (
              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Edit3 className="w-4 h-4" aria-hidden="true" />
                <span>Edit Profil Pengembang</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Batal</span>
              </button>
            )}
          </div>
        </div>

        {savedNotice && (
          <div
            role="status"
            className="rounded-2xl bg-[#E8F8EF] border border-[#A7F3D0] px-4 py-3 text-xs sm:text-sm font-semibold text-[#047857] inline-flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Informasi Profil Pengembang berhasil diperbarui di browser ini.</span>
          </div>
        )}

        {!isEditingDev ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEVELOPER_FIELDS.filter(
              (field) =>
                field.key !== 'additionalNote' || Boolean(devProfile.additionalNote.trim())
            ).map((field) => {
              const value = devProfile[field.key];
              return (
                <div
                  key={field.key}
                  className="rounded-2xl bg-[#FFFDF7] border border-slate-200/80 p-4 space-y-1"
                >
                  <p className="text-xs font-semibold text-slate-500">{field.label}</p>
                  <p className="text-sm sm:text-base font-semibold leading-snug text-[#1E3A5F]">
                    {value}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <form onSubmit={handleSaveDevProfile} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DEVELOPER_FIELDS.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <label
                    htmlFor={`dev-${field.key}`}
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`dev-${field.key}`}
                    type="text"
                    maxLength={140}
                    value={draftProfile[field.key]}
                    onChange={(e) =>
                      setDraftProfile((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-300 bg-[#FFFDF7] text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleResetDevProfile}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Kembalikan Bawaan</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-4 py-2.5 min-h-[44px] rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer whitespace-nowrap"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </motion.section>

      {/* E. BAGIAN PENUTUP DAN AJAKAN */}
      <motion.section
        aria-labelledby="penutup-profil-heading"
        className="rounded-3xl bg-[#EBF4FF] border border-[#BFDBFE] p-6 sm:p-10 space-y-6"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-sm font-semibold text-[#1D4ED8] inline-flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4" aria-hidden="true" />
              <span>{CLOSING_CALL_TO_ACTION.kicker}</span>
            </p>
            <h2
              id="penutup-profil-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F] leading-tight"
            >
              {CLOSING_CALL_TO_ACTION.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {CLOSING_CALL_TO_ACTION.body}
            </p>

            <blockquote className="rounded-2xl bg-white/95 border border-[#BFDBFE] p-4 sm:p-5 font-display text-base sm:text-lg font-bold text-[#1E3A5F] leading-snug">
              &ldquo;{CLOSING_CALL_TO_ACTION.closingQuote}&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('inspirasi')}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Jelajahi Pojok Inspirasi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('belajar')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#BFDBFE] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Ruang Belajar</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#BFDBFE] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {CHARACTERS.map((character) => (
                <div
                  key={character.id}
                  className="rounded-2xl bg-white/95 border border-[#BFDBFE] p-3.5 flex items-center gap-2.5"
                >
                  <CharacterAvatar character={character} size="sm" />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#1E3A5F] truncate">
                      {character.name}
                    </p>
                    <p className="text-[11px] text-slate-600 truncate">
                      {character.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600 text-center inline-flex items-center justify-center gap-1.5 w-full">
              <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
              <span>Berjalan langsung di browser tanpa login atau database eksternal</span>
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
