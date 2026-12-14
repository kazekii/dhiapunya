import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HandHeart,
  Home,
  MessageCircleHeart,
  Play,
  Scale,
  School,
  ShieldBan,
  Shuffle,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CharacterAvatar } from '../components/common/CharacterAvatar';
import { QuizResultView } from '../components/quiz/QuizResultView';
import { QuizRunner } from '../components/quiz/QuizRunner';
import { CHARACTER_MAP } from '../data/characters';
import { TONE_STYLES } from '../data/navigation';
import {
  ALL_QUIZ_CATEGORIES,
  AnswerOptionKey,
  LocalQuizHistory,
  MIXED_QUIZ_CATEGORY,
  QUIZ_CATEGORIES,
  QUIZ_CATEGORY_MAP,
  QUIZ_HERO,
  QuizCategoryId,
  QuizCategoryInfo,
  QuizEvaluationResult,
  QuizQuestion,
  evaluateQuizResult,
  getQuestionsForQuiz,
  loadLocalQuizHistory,
  saveLocalQuizResult,
} from '../data/quizData';
import { SectionId } from '../types';

interface QuizPageProps {
  activeCategoryId: QuizCategoryId | null;
  onStartCategory: (categoryId: QuizCategoryId) => void;
  onBackToCategories: () => void;
  onNavigate: (sectionId: SectionId) => void;
}

function QuizTopicIcon({
  name,
  className = 'w-4 h-4',
}: {
  name: QuizCategoryInfo['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'school':
      return <School className={className} aria-hidden="true" />;
    case 'shield-ban':
      return <ShieldBan className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'hand-heart':
      return <HandHeart className={className} aria-hidden="true" />;
    case 'message-circle-heart':
      return <MessageCircleHeart className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'shuffle':
      return <Shuffle className={className} aria-hidden="true" />;
  }
}

function QuizCategoryThumbnail({
  category,
  aspectClass = 'aspect-[4/3]',
}: {
  category: QuizCategoryInfo;
  aspectClass?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const tone = TONE_STYLES[category.tone];

  return (
    <div className={`relative w-full overflow-hidden ${aspectClass} ${tone.surface}`}>
      {!imgError ? (
        <img
          src={category.imageSrc}
          alt={category.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          role="img"
          aria-label={category.imageAlt}
        >
          <QuizTopicIcon name={category.iconName} className="w-8 h-8 text-[#1E3A5F] mb-2" />
          <p className="font-display text-sm font-bold text-[#1E3A5F]">
            {category.title}
          </p>
        </div>
      )}
    </div>
  );
}

export function QuizPage({
  activeCategoryId,
  onStartCategory,
  onBackToCategories,
  onNavigate,
}: QuizPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [history, setHistory] = useState<LocalQuizHistory>(() => loadLocalQuizHistory());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);

  // State sesi pengerjaan kuis aktif
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>(() =>
    activeCategoryId ? getQuestionsForQuiz(activeCategoryId) : []
  );
  const [runNonce, setRunNonce] = useState(0);
  const [result, setResult] = useState<QuizEvaluationResult | null>(null);

  // Sinkronkan paket soal setiap kali kategori aktif berubah (termasuk tombol Back/Forward)
  useEffect(() => {
    if (activeCategoryId) {
      setSessionQuestions(getQuestionsForQuiz(activeCategoryId));
      setResult(null);
      setRunNonce((prev) => prev + 1);
    } else {
      setSessionQuestions([]);
      setResult(null);
    }
  }, [activeCategoryId]);

  const activeCategory = activeCategoryId ? QUIZ_CATEGORY_MAP[activeCategoryId] : null;
  const completedCategoryCount = ALL_QUIZ_CATEGORIES.filter(
    (cat) => history[cat.id] !== undefined
  ).length;

  const handleSubmitQuiz = (answers: Record<string, AnswerOptionKey>) => {
    if (!activeCategoryId) return;
    const evaluation = evaluateQuizResult(activeCategoryId, sessionQuestions, answers);
    setResult(evaluation);
    const updatedHistory = saveLocalQuizResult(evaluation);
    setHistory(updatedHistory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryQuiz = () => {
    if (!activeCategoryId) return;
    setSessionQuestions(getQuestionsForQuiz(activeCategoryId));
    setResult(null);
    setRunNonce((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1] as const },
      };

  // =========================================================================
  // TAMPILAN SAAT MENGERJAKAN KUIS ATAU HALAMAN HASIL KUIS
  // =========================================================================
  if (activeCategory) {
    return (
      <div className="space-y-8 pb-12 pt-6 sm:pt-10">
        {/* Baris Navigasi Atas Kuis */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToCategories}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-sm font-semibold text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Pilih Kategori Lain</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('belajar')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-white hover:bg-[#E8F8EF] border border-slate-200 text-sm font-semibold text-slate-700 hover:text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Ruang Belajar</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-white hover:bg-[#FFF8DB] border border-slate-200 text-sm font-semibold text-slate-700 hover:text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Beranda</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-pressed={soundEnabled}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              soundEnabled
                ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#047857]'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Efek Suara Aktif' : 'Efek Suara Senyap'}</span>
          </button>
        </div>

        {/* Konten Utama: Pengerjaan Kuis atau Halaman Hasil */}
        {result ? (
          <QuizResultView
            result={result}
            onRetryQuiz={handleRetryQuiz}
            onChooseOtherCategory={onBackToCategories}
            onNavigate={onNavigate}
          />
        ) : (
          <QuizRunner
            key={`${activeCategory.id}-${runNonce}`}
            category={activeCategory}
            questions={sessionQuestions}
            soundEnabled={soundEnabled}
            onSubmitQuiz={handleSubmitQuiz}
          />
        )}
      </div>
    );
  }

  // =========================================================================
  // TAMPILAN UTAMA HALAMAN KUIS CERIA
  // =========================================================================
  const mixedRecord = history['campuran'];

  return (
    <div className="space-y-16 sm:space-y-20 pb-10">
      {/* A. HERO KUIS CERIA */}
      <section aria-labelledby="kuis-ceria-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#1D4ED8]">{QUIZ_HERO.kicker}</p>
              <h1
                id="kuis-ceria-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                {QUIZ_HERO.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#047857]">
                {QUIZ_HERO.slogan}
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {QUIZ_HERO.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  const el = document.getElementById('kategori-kuis');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>Pilih Kategori Kuis</span>
              </motion.button>

              <button
                type="button"
                onClick={() => onStartCategory('campuran')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#F3ECFF] text-[#1E3A5F] border border-slate-200 hover:border-[#DDD6FE] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Shuffle className="w-4 h-4 text-[#6D28D9]" aria-hidden="true" />
                <span>Mulai Kuis Campuran</span>
              </button>
            </div>

            <p className="text-xs text-slate-500 tabular-nums">
              6 kategori materi + Kuis Campuran · 10 soal pilihan ganda per kuis ·{' '}
              <strong className="text-slate-700">{completedCategoryCount}/7</strong>{' '}
              telah dikerjakan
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
                    src={QUIZ_HERO.imageSrc}
                    alt={QUIZ_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <ClipboardCheck
                      className="w-9 h-9 text-[#1D4ED8] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Kuis Ceria Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {QUIZ_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {QUIZ_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. PILIHAN ENAM KATEGORI KUIS */}
      <motion.section
        id="kategori-kuis"
        aria-labelledby="kategori-kuis-heading"
        className="scroll-mt-24 space-y-8"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">
              Selaras dengan Enam Materi Ruang Belajar
            </p>
            <h2
              id="kategori-kuis-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Pilih Kategori Kuis
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap kategori terdiri dari 10 soal pilihan ganda (10 poin per jawaban
              benar, nilai maksimal 100) lengkap dengan predikat dan pembahasan edukatif.
            </p>
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-500">
            Nilai maksimal <strong className="text-[#1E3A5F] tabular-nums">100</strong> ·
            Pembahasan tersedia setelah selesai
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {QUIZ_CATEGORIES.map((category) => {
            const tone = TONE_STYLES[category.tone];
            const guide = CHARACTER_MAP[category.guideId];
            const record = history[category.id];

            return (
              <motion.article
                key={category.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onStartCategory(category.id)}
                    className="w-full block text-left cursor-pointer focus:outline-none"
                    aria-label={`Mulai kuis ${category.title}`}
                  >
                    <QuizCategoryThumbnail category={category} />
                  </button>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${tone.ink}`}
                      >
                        <QuizTopicIcon name={category.iconName} className="w-3.5 h-3.5" />
                        <span>Kategori 0{category.order}</span>
                      </span>
                      <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
                        <span>{guide.name}</span>
                        <CharacterAvatar character={guide} size="xs" />
                      </div>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E3A5F] leading-snug">
                      {category.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 border-t border-slate-100 pt-3">
                    <span className="tabular-nums">
                      {category.questionCount} Soal Pilihan Ganda
                    </span>
                    {record ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#047857] tabular-nums">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Terbaik: {record.bestScore} ({record.predicateLabel})
                        </span>
                      </span>
                    ) : (
                      <span className="text-slate-400">Belum dikerjakan</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartCategory(category.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${tone.button}`}
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Mulai Kuis</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* PILIHAN KHUSUS: KUIS CAMPURAN (GABUNGAN 6 MATERI) */}
      <motion.section
        aria-labelledby="kuis-campuran-heading"
        className="rounded-3xl bg-[#F3ECFF] border border-[#DDD6FE] p-6 sm:p-10"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm font-semibold text-[#6D28D9] inline-flex items-center gap-1.5">
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              <span>Tantangan Gabungan 6 Materi</span>
            </p>
            <h2
              id="kuis-campuran-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A5F] leading-tight"
            >
              {MIXED_QUIZ_CATEGORY.title}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {MIXED_QUIZ_CATEGORY.description} Setiap kali kamu mengulang Kuis Campuran,
              susunan 10 soal akan diacak kembali agar tantangan selalu terasa segar.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-700 pt-1 tabular-nums">
              <span className="font-semibold text-[#1E3A5F]">
                10 Soal Pilihan Ganda
              </span>
              <span aria-hidden="true">·</span>
              <span>Mencakup seluruh 6 topik</span>
              {mixedRecord && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>
                      Nilai terbaik: {mixedRecord.bestScore} ({mixedRecord.predicateLabel})
                    </span>
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onStartCategory('campuran')}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Mulai Kuis Campuran</span>
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group rounded-3xl overflow-hidden border border-white bg-white">
              <QuizCategoryThumbnail
                category={MIXED_QUIZ_CATEGORY}
                aspectClass="aspect-video"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* PANDUAN PREDIKAT & NAVIGASI LANJUTAN */}
      <motion.section
        aria-labelledby="panduan-predikat-heading"
        className="rounded-3xl bg-[#FFF8DB] border border-[#FDE68A] p-6 sm:p-8 space-y-6"
        {...revealProps}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#92400E]">
              Sistem Penilaian Kuis Ceria
            </p>
            <h2
              id="panduan-predikat-heading"
              className="font-display text-2xl font-bold text-[#1E3A5F]"
            >
              Raih Predikat Sahabat Sekolah Terbaikmu!
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Setiap jawaban benar bernilai 10 poin (maksimal 100). Belum siap ikut kuis?
              Kamu bisa membaca ringkasan materi terlebih dahulu di Ruang Belajar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('belajar')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Kembali ke Ruang Belajar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { range: '90 – 100', label: 'Sahabat Super!', accent: 'text-[#047857]' },
            { range: '80 – 89', label: 'Sahabat Hebat!', accent: 'text-[#1D4ED8]' },
            { range: '70 – 79', label: 'Sahabat Cerdas!', accent: 'text-[#6D28D9]' },
            { range: '60 – 69', label: 'Sahabat Berkembang!', accent: 'text-[#92400E]' },
            { range: 'Di bawah 60', label: 'Tetap Semangat!', accent: 'text-[#BE185D]' },
          ].map((tier) => (
            <div
              key={tier.label}
              className="rounded-2xl bg-white/95 border border-[#FDE68A] px-4 py-3.5 space-y-0.5"
            >
              <p className="text-xs font-semibold text-slate-500 tabular-nums">
                Nilai {tier.range}
              </p>
              <p className={`font-display text-sm font-bold ${tier.accent}`}>
                {tier.label}
              </p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
