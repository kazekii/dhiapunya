import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  HandHeart,
  Lightbulb,
  MessageCircleHeart,
  PenLine,
  Scale,
  School,
  ShieldBan,
  Target,
  Trash2,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CHARACTER_MAP } from '../data/characters';
import {
  LEARNING_MATERIALS,
  LEARNING_MATERIAL_MAP,
  LEARNING_SPACE_HERO,
  LearningMaterialDetail,
} from '../data/learningMaterials';
import { TONE_STYLES } from '../data/navigation';
import { LearningIconName, LocalProgress } from '../types';
import { CharacterAvatar } from '../components/common/CharacterAvatar';

interface LearningSpacePageProps {
  activeMaterialId: string | null;
  progress: LocalProgress;
  storageAvailable: boolean;
  onOpenMaterial: (materialId: string) => void;
  onBackToList: () => void;
  onSaveReflection: (materialId: string, note: string) => void;
}

const MATERIAL_ICONS: Record<LearningIconName, typeof School> = {
  school: School,
  'shield-ban': ShieldBan,
  users: Users,
  'hand-heart': HandHeart,
  'message-circle-heart': MessageCircleHeart,
  scale: Scale,
};

function MaterialImageFrame({
  src,
  alt,
  fallbackTitle,
  fallbackBg,
  aspectClass = 'aspect-[4/3]',
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackBg: string;
  aspectClass?: string;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  return (
    <div className={`relative w-full overflow-hidden ${aspectClass} ${fallbackBg}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <BookOpen className="w-8 h-8 text-[#1E3A5F] mb-2" aria-hidden="true" />
          <p className="font-display text-base font-bold text-[#1E3A5F]">
            {fallbackTitle}
          </p>
        </div>
      )}
    </div>
  );
}

function MaterialDetailView({
  material,
  progress,
  storageAvailable,
  onOpenMaterial,
  onBackToList,
  onSaveReflection,
}: {
  material: LearningMaterialDetail;
  progress: LocalProgress;
  storageAvailable: boolean;
  onOpenMaterial: (materialId: string) => void;
  onBackToList: () => void;
  onSaveReflection: (materialId: string, note: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const guide = CHARACTER_MAP[material.guideId];
  const tone = TONE_STYLES[material.tone];
  const Icon = MATERIAL_ICONS[material.iconName];

  const currentIndex = LEARNING_MATERIALS.findIndex((item) => item.id === material.id);
  const prevMaterial = currentIndex > 0 ? LEARNING_MATERIALS[currentIndex - 1] : null;
  const nextMaterial =
    currentIndex < LEARNING_MATERIALS.length - 1
      ? LEARNING_MATERIALS[currentIndex + 1]
      : null;

  const savedNote = progress.reflectionNotes[material.id] ?? '';
  const [draftNote, setDraftNote] = useState(savedNote);
  const [showFeedback, setShowFeedback] = useState(Boolean(savedNote.trim()));

  useEffect(() => {
    const existing = progress.reflectionNotes[material.id] ?? '';
    setDraftNote(existing);
    setShowFeedback(Boolean(existing.trim()));
  }, [material.id, progress.reflectionNotes]);

  const handleReflectionSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = draftNote.trim();
    onSaveReflection(material.id, cleaned);
    setShowFeedback(Boolean(cleaned));
  };

  const handleClearReflection = () => {
    setDraftNote('');
    onSaveReflection(material.id, '');
    setShowFeedback(false);
  };

  return (
    <article className="py-8 sm:py-12 space-y-12">
      {/* Bilah Navigasi Cepat & Indikator Materi Aktif */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToList}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Ruang Belajar</span>
          </button>

          <p className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
            Sedang dibuka: <strong className="text-[#1E3A5F]">Materi 0{material.order} dari 06</strong> ·{' '}
            {material.estimatedRead}
          </p>
        </div>

        {/* Strip Pilih Cepat 6 Materi */}
        <nav
          aria-label="Navigasi cepat antar enam materi"
          className="flex flex-wrap items-center gap-2"
        >
          {LEARNING_MATERIALS.map((item) => {
            const isCurrent = item.id === material.id;
            const isVisited = progress.visitedMaterials.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenMaterial(item.id)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                    : isVisited
                    ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5]'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="tabular-nums">0{item.order}.</span>
                <span>{item.shortTitle}</span>
                {isVisited && !isCurrent && (
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 1. JUDUL MATERI & PEMANDU */}
      <header className={`rounded-3xl p-6 sm:p-10 border ${tone.surface} ${tone.border}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center bg-white/90 ${tone.ink}`}
                aria-hidden="true"
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className={`text-sm font-semibold tabular-nums ${tone.ink}`}>
                Materi 0{material.order} · {material.submaterials.length} Submateri · Dipandu {guide.name}
              </p>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A5F] leading-tight">
              {material.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-700 bg-white/90 border border-slate-200/70 rounded-2xl px-5 py-4 leading-relaxed">
              <strong className="font-semibold text-[#1E3A5F]">{guide.name} menyapa: </strong>
              “{material.guideIntro}”
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="w-36 sm:w-44"
            >
              <CharacterAvatar character={guide} size="card" />
            </motion.div>
          </div>
        </div>
      </header>

      {/* 2. TUJUAN PEMBELAJARAN */}
      <section
        aria-labelledby="tujuan-pembelajaran-heading"
        className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${tone.iconBg}`}
            aria-hidden="true"
          >
            <Target className="w-5 h-5" />
          </div>
          <h2
            id="tujuan-pembelajaran-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F]"
          >
            Tujuan Pembelajaran
          </h2>
        </div>

        <p className="text-sm text-slate-600">
          Setelah mempelajari materi ini, kamu diharapkan mampu:
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {material.objectives.map((objective, idx) => (
            <li
              key={objective}
              className="rounded-2xl bg-[#FFFDF7] border border-slate-200/80 px-4 py-3.5 flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
            >
              <span
                className={`font-display text-xs font-bold tabular-nums mt-0.5 shrink-0 ${tone.ink}`}
              >
                0{idx + 1}.
              </span>
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. PENGANTAR MATERI + 6. ILUSTRASI PENDUKUNG */}
      <section
        aria-labelledby="pengantar-materi-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-6 space-y-4">
          <p className={`text-xs font-semibold ${tone.ink}`}>Pengantar Materi</p>
          <h2
            id="pengantar-materi-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Mengapa Topik Ini Penting untuk Kita?
          </h2>
          <div className="space-y-4 text-base text-slate-700 leading-relaxed">
            {material.introduction.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>

        <figure className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200/80 bg-white">
          <MaterialImageFrame
            src={material.imageSrc}
            alt={material.imageAlt}
            fallbackTitle={material.title}
            fallbackBg={tone.surface}
            aspectClass="aspect-[4/3]"
          />
          <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
            {material.imageCaption}
          </figcaption>
        </figure>
      </section>

      {/* 4. PENJELASAN SETIAP SUBMATERI SECARA LENGKAP */}
      <section aria-labelledby="pembahasan-submateri-heading" className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className={`text-xs font-semibold ${tone.ink}`}>
            Pembahasan Lengkap · {material.submaterials.length} Submateri
          </p>
          <h2
            id="pembahasan-submateri-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Mari Pelajari Lebih Dalam
          </h2>
        </div>

        <div className="space-y-5">
          {material.submaterials.map((sub, idx) => (
            <div
              key={sub.id}
              className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-baseline gap-3">
                <span className={`font-display text-sm font-bold tabular-nums shrink-0 ${tone.ink}`}>
                  {material.order}.{idx + 1}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F]">
                  {sub.title}
                </h3>
              </div>

              <div className="space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                {sub.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {sub.points && sub.points.length > 0 && (
                <ul className="space-y-2.5 pt-2 max-w-3xl">
                  {sub.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed bg-[#FFFDF7] border border-slate-200/70 rounded-2xl px-4 py-3"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-1 ${tone.ink}`}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. CONTOH PENERAPAN DALAM KEHIDUPAN SISWA SMP */}
      <section aria-labelledby="contoh-penerapan-heading" className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-[#047857]">
            Dekat dengan Keseharianmu
          </p>
          <h2
            id="contoh-penerapan-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Contoh Penerapan dalam Kehidupan Siswa SMP
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {material.smpExamples.map((example, idx) => (
            <div
              key={example.context}
              className="rounded-3xl bg-white border border-slate-200/80 p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-500 tabular-nums">
                  Situasi 0{idx + 1}
                </p>
                <h3 className="font-display text-base font-bold text-[#1E3A5F] leading-snug">
                  {example.context}
                </h3>
              </div>
              <div className={`rounded-2xl p-4 border text-sm text-slate-700 leading-relaxed ${tone.surface} ${tone.border}`}>
                <strong className="font-semibold text-[#1E3A5F]">Sikap Sahabat: </strong>
                {example.action}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. KOTAK INFORMASI / TIPS PENTING */}
      <section
        aria-labelledby="tips-penting-heading"
        className="rounded-3xl bg-[#FFF8DB] border border-[#FDE68A] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-9 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-2xl bg-white text-[#B45309] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#92400E]">
                  Kotak Informasi & Tips Penting
                </p>
                <h2
                  id="tips-penting-heading"
                  className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F]"
                >
                  {material.tipsTitle}
                </h2>
              </div>
            </div>

            <ul className="space-y-2.5">
              {material.tips.map((tip, idx) => (
                <li
                  key={tip}
                  className="rounded-2xl bg-white/90 border border-[#FDE68A] px-4 py-3 text-sm text-slate-700 leading-relaxed flex items-start gap-3"
                >
                  <span className="font-display text-xs font-bold text-[#B45309] tabular-nums mt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex items-center gap-3 md:flex-col md:items-end md:text-right">
            <CharacterAvatar character={guide} size="lg" />
            <div>
              <p className="font-display text-sm font-bold text-[#1E3A5F]">{guide.name}</p>
              <p className="text-xs text-slate-600">{guide.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. AKTIVITAS REFLEKSI INTERAKTIF DI BROWSER */}
      <section
        aria-labelledby="refleksi-materi-heading"
        className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${tone.iconBg}`}
            aria-hidden="true"
          >
            <PenLine className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              Aktivitas Refleksi · Tersimpan Lokal di Browser Saja
            </p>
            <h2
              id="refleksi-materi-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F]"
            >
              Yuk, Renungkan Sejenak!
            </h2>
          </div>
        </div>

        <p className="text-base font-medium text-slate-800 leading-relaxed">
          {material.reflectionQuestion}
        </p>

        <form onSubmit={handleReflectionSubmit} className="space-y-4">
          <div>
            <label htmlFor={`refleksi-${material.id}`} className="sr-only">
              Kolom jawaban refleksi
            </label>
            <textarea
              id={`refleksi-${material.id}`}
              rows={4}
              maxLength={1000}
              value={draftNote}
              onChange={(event) => setDraftNote(event.target.value)}
              placeholder={material.reflectionPlaceholder}
              className="w-full rounded-2xl border border-slate-300 bg-[#FFFDF7] px-4 py-3 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none leading-relaxed"
            />
            <p className="mt-1.5 text-xs text-slate-500">
              {storageAvailable
                ? 'Jawabanmu hanya disimpan secara lokal di browser perangkat ini dan tidak dikirim ke server mana pun.'
                : 'Mode sesi sementara aktif; catatanmu tetap tampil selama halaman ini dibuka tanpa dikirim ke server.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!draftNote.trim()}
              className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                draftNote.trim()
                  ? `${tone.button} cursor-pointer`
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Simpan Jawaban Refleksi</span>
            </button>

            {(draftNote.trim() || savedNote.trim()) && (
              <button
                type="button"
                onClick={handleClearReflection}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hapus Jawaban</span>
              </button>
            )}
          </div>
        </form>

        {showFeedback && savedNote.trim() && (
          <div
            role="status"
            className="rounded-2xl bg-[#E8F8EF] border border-[#A7F3D0] p-4 flex items-start gap-3 text-sm text-[#065F46] leading-relaxed"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Refleksi tersimpan di browsermu!</p>
              <p className="mt-0.5">{material.reflectionFeedback}</p>
            </div>
          </div>
        )}
      </section>

      {/* 9 & 10. NAVIGASI MATERI SEBELUMNYA, KEMBALI, DAN SELANJUTNYA */}
      <nav
        aria-label="Navigasi urutan materi pembelajaran"
        className="pt-6 border-t border-slate-200/80 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          {prevMaterial && (
            <button
              type="button"
              onClick={() => onOpenMaterial(prevMaterial.id)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700 hover:text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Materi Sebelumnya</span>
            </button>
          )}

          <button
            type="button"
            onClick={onBackToList}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-[#FFF8DB] border border-[#FDE68A] hover:bg-[#FEF3C7] text-sm font-semibold text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kembali ke Ruang Belajar</span>
          </button>
        </div>

        {nextMaterial ? (
          <button
            type="button"
            onClick={() => onOpenMaterial(nextMaterial.id)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>
              Materi Selanjutnya: 0{nextMaterial.order}. {nextMaterial.shortTitle}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToList}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Selesai! Lihat Semua Materi</span>
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </nav>
    </article>
  );
}

export function LearningSpacePage({
  activeMaterialId,
  progress,
  storageAvailable,
  onOpenMaterial,
  onBackToList,
  onSaveReflection,
}: LearningSpacePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [heroImgError, setHeroImgError] = useState(false);

  const activeMaterial = activeMaterialId
    ? LEARNING_MATERIAL_MAP[activeMaterialId] ?? null
    : null;

  if (activeMaterial) {
    return (
      <MaterialDetailView
        material={activeMaterial}
        progress={progress}
        storageAvailable={storageAvailable}
        onOpenMaterial={onOpenMaterial}
        onBackToList={onBackToList}
        onSaveReflection={onSaveReflection}
      />
    );
  }

  const visitedCount = progress.visitedMaterials.length;
  const nextUnreadMaterial =
    LEARNING_MATERIALS.find((item) => !progress.visitedMaterials.includes(item.id)) ??
    LEARNING_MATERIALS[0];

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div className="space-y-16 sm:space-y-20 pb-10">
      {/* A. TAMPILAN UTAMA RUANG BELAJAR (HERO) */}
      <section aria-labelledby="ruang-belajar-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                {LEARNING_SPACE_HERO.kicker}
              </p>
              <h1
                id="ruang-belajar-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                {LEARNING_SPACE_HERO.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#047857]">
                {LEARNING_SPACE_HERO.slogan}
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {LEARNING_SPACE_HERO.description}
            </p>

            {/* Informasi 6 Materi & Progres Lokal */}
            <div className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-2.5 max-w-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-[#1E3A5F]">
                  Tersedia 6 materi pembelajaran lengkap
                </span>
                <span className="font-semibold text-[#047857] tabular-nums">
                  {visitedCount} / {LEARNING_MATERIALS.length} sudah dikunjungi
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full bg-slate-100 overflow-hidden"
                role="progressbar"
                aria-valuenow={visitedCount}
                aria-valuemin={0}
                aria-valuemax={LEARNING_MATERIALS.length}
                aria-label="Progres materi yang sudah dikunjungi"
              >
                <div
                  className="h-full rounded-full bg-[#059669] transition-all duration-300"
                  style={{
                    width: `${Math.round((visitedCount / LEARNING_MATERIALS.length) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onOpenMaterial(nextUnreadMaterial.id)}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {visitedCount === 0
                    ? 'Mulai dari Materi 01'
                    : visitedCount < LEARNING_MATERIALS.length
                    ? `Lanjut ke Materi 0${nextUnreadMaterial.order}`
                    : 'Baca Ulang Materi 01'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('daftar-enam-materi');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#EBF4FF] text-[#1E3A5F] border border-slate-200 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Lihat Daftar 6 Materi</span>
              </button>
            </div>
          </div>

          {/* Ilustrasi Alya, Raka, Nisa, dan Dito Belajar Bersama */}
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
                    src={LEARNING_SPACE_HERO.imageSrc}
                    alt={LEARNING_SPACE_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <BookOpen className="w-8 h-8 text-[#1D4ED8] mb-2" aria-hidden="true" />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Ruang Belajar Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {LEARNING_SPACE_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {LEARNING_SPACE_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. DAFTAR ENAM MATERI PEMBELAJARAN */}
      <motion.section
        id="daftar-enam-materi"
        aria-labelledby="daftar-materi-heading"
        className="scroll-mt-24 space-y-8"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">
              Kurikulum Ramah Remaja SMP · 6 Materi Lengkap
            </p>
            <h2
              id="daftar-materi-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Pilih Materi Pembelajaran
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap materi dilengkapi penjelasan submateri yang runtut, contoh nyata
              kehidupan siswa SMP, tips sahabat, serta aktivitas refleksi langsung di browser.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Klik <strong>Pelajari Materi</strong> untuk membuka pembahasan lengkap
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEARNING_MATERIALS.map((material) => {
            const Icon = MATERIAL_ICONS[material.iconName];
            const guide = CHARACTER_MAP[material.guideId];
            const tone = TONE_STYLES[material.tone];
            const isVisited = progress.visitedMaterials.includes(material.id);
            const hasReflection = Boolean(progress.reflectionNotes[material.id]?.trim());

            return (
              <motion.article
                key={material.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-3xl border overflow-hidden flex flex-col justify-between bg-white transition-colors ${tone.border} hover:border-slate-300`}
              >
                <div>
                  <MaterialImageFrame
                    src={material.imageSrc}
                    alt={material.imageAlt}
                    fallbackTitle={material.title}
                    fallbackBg={tone.surface}
                    aspectClass="aspect-[4/3]"
                  />

                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tone.iconBg}`}
                          aria-hidden="true"
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className={`font-display text-xs font-bold tabular-nums ${tone.ink}`}>
                          Materi 0{material.order}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <span>{guide.name}</span>
                        <CharacterAvatar character={guide} size="xs" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold text-[#1E3A5F] leading-snug">
                        {material.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {material.summary}
                      </p>
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                      <span>{material.submaterials.length} submateri</span>
                      <span aria-hidden="true">·</span>
                      <span>{material.estimatedRead}</span>
                      {isVisited && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Sudah dibaca
                          </span>
                        </>
                      )}
                      {hasReflection && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#1D4ED8]">
                            Refleksi terisi
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onOpenMaterial(material.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${tone.button}`}
                  >
                    <span>Pelajari Materi</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}
