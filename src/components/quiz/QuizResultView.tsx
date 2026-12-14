import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Grid2X2,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CHARACTERS } from '../../data/characters';
import { TONE_STYLES } from '../../data/navigation';
import { QUIZ_RESULT_ART, QuizEvaluationResult } from '../../data/quizData';
import { SectionId } from '../../types';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface QuizResultViewProps {
  result: QuizEvaluationResult;
  onRetryQuiz: () => void;
  onChooseOtherCategory: () => void;
  onNavigate: (sectionId: SectionId) => void;
}

type ReviewFilter = 'semua' | 'benar' | 'salah';

const CELEBRATION_DOTS = [
  { id: 1, x: '8%', color: '#34D399', delay: 0.05 },
  { id: 2, x: '18%', color: '#60A5FA', delay: 0.14 },
  { id: 3, x: '31%', color: '#FBBF24', delay: 0.08 },
  { id: 4, x: '46%', color: '#F472B6', delay: 0.18 },
  { id: 5, x: '62%', color: '#A78BFA', delay: 0.1 },
  { id: 6, x: '76%', color: '#34D399', delay: 0.2 },
  { id: 7, x: '89%', color: '#FBBF24', delay: 0.12 },
];

export function QuizResultView({
  result,
  onRetryQuiz,
  onChooseOtherCategory,
  onNavigate,
}: QuizResultViewProps) {
  const shouldReduceMotion = useReducedMotion();
  const [displayedScore, setDisplayedScore] = useState(shouldReduceMotion ? result.score : 0);
  const [showReview, setShowReview] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('semua');
  const [artError, setArtError] = useState(false);
  const reviewRef = useRef<HTMLElement | null>(null);

  const predicateTone = TONE_STYLES[result.predicate.tone];

  // Animasi ringan ketika nilai ditampilkan (menghormati prefers-reduced-motion)
  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayedScore(result.score);
      return;
    }

    let frameId = 0;
    const durationMs = 680;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayedScore(Math.round(eased * result.score));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [result.score, shouldReduceMotion]);

  const handleToggleReview = () => {
    setShowReview((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          reviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
      return next;
    });
  };

  const filteredDetails = result.details.filter((item) => {
    if (reviewFilter === 'benar') return item.isCorrect;
    if (reviewFilter === 'salah') return !item.isCorrect;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* KARTU HASIL UTAMA + EFEK VISUAL PREDIKAT */}
      <motion.section
        aria-labelledby="hasil-kuis-heading"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={`relative overflow-hidden rounded-3xl border p-6 sm:p-9 ${predicateTone.surface} ${predicateTone.border}`}
      >
        {/* Efek visual ringan saat predikat muncul */}
        {!shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden"
          >
            {CELEBRATION_DOTS.map((dot) => (
              <motion.span
                key={dot.id}
                initial={{ opacity: 0, y: -12, scale: 0.5, rotate: 0 }}
                animate={{
                  opacity: [0, 0.9, 0],
                  y: [0, 56, 88],
                  scale: [0.6, 1, 0.7],
                  rotate: [0, 90, 180],
                }}
                transition={{
                  duration: 1.5,
                  delay: dot.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ left: dot.x, backgroundColor: dot.color }}
                className="absolute top-2 w-2.5 h-2.5 rounded-sm"
              />
            ))}
          </div>
        )}

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Kolom Nilai & Predikat */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className={`text-sm font-semibold ${predicateTone.ink}`}>
                Hasil Evaluasi · {result.categoryTitle}
              </p>
              <motion.div
                initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.32, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 text-[#1E3A5F] flex items-center justify-center shrink-0">
                  {result.score >= 80 ? (
                    <Trophy className="w-6 h-6 text-[#D97706]" aria-hidden="true" />
                  ) : (
                    <Award className="w-6 h-6 text-[#2563EB]" aria-hidden="true" />
                  )}
                </span>
                <h1
                  id="hasil-kuis-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A5F]"
                >
                  {result.predicate.label}
                </h1>
              </motion.div>
            </div>

            <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
              {result.predicate.motivation}
            </p>

            {/* 4 Ringkasan Skor Tabular */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-2xl bg-white/95 border border-white p-4">
                <p className="text-xs font-medium text-slate-500">Nilai Akhir</p>
                <p className="font-display text-3xl font-bold text-[#1E3A5F] tabular-nums mt-1">
                  {displayedScore}
                  <span className="text-sm font-medium text-slate-400">/100</span>
                </p>
              </div>

              <div className="rounded-2xl bg-white/95 border border-white p-4">
                <p className="text-xs font-medium text-slate-500">Total Soal</p>
                <p className="font-display text-3xl font-bold text-[#1E3A5F] tabular-nums mt-1">
                  {result.totalQuestions}
                </p>
              </div>

              <div className="rounded-2xl bg-white/95 border border-white p-4">
                <p className="text-xs font-medium text-[#047857] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Benar</span>
                </p>
                <p className="font-display text-3xl font-bold text-[#047857] tabular-nums mt-1">
                  {result.correctCount}
                </p>
              </div>

              <div className="rounded-2xl bg-white/95 border border-white p-4">
                <p className="text-xs font-medium text-[#BE185D] inline-flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salah</span>
                </p>
                <p className="font-display text-3xl font-bold text-[#BE185D] tabular-nums mt-1">
                  {result.wrongCount}
                </p>
              </div>
            </div>

            {/* Tombol Aksi Utama */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleToggleReview}
                aria-expanded={showReview}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{showReview ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan'}</span>
                {showReview ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={onRetryQuiz}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </button>

              <button
                type="button"
                onClick={onChooseOtherCategory}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Grid2X2 className="w-4 h-4" aria-hidden="true" />
                <span>Pilih Kategori Lain</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('belajar')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Ruang Belajar</span>
              </button>
            </div>
          </div>

          {/* Ilustrasi Apresiasi 4 Karakter */}
          <div className="lg:col-span-5">
            <figure className="rounded-3xl overflow-hidden bg-white border border-white shadow-sm">
              {!artError ? (
                <img
                  src={QUIZ_RESULT_ART.imageSrc}
                  alt={QUIZ_RESULT_ART.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setArtError(true)}
                  className="w-full aspect-video object-cover"
                />
              ) : (
                <div className="w-full aspect-video flex flex-col items-center justify-center p-6 text-center bg-[#FFF8DB]">
                  <Sparkles className="w-8 h-8 text-[#D97706] mb-2" aria-hidden="true" />
                  <p className="font-display text-lg font-bold text-[#1E3A5F]">
                    {result.predicate.label}
                  </p>
                </div>
              )}
              <figcaption className="px-4 py-3 text-xs text-slate-600 border-t border-slate-100">
                Alya, Raka, Nisa, dan Dito memberikan apresiasi atas usahamu hari ini!
              </figcaption>
            </figure>
          </div>
        </div>
      </motion.section>

      {/* APRESIASI EMPAT KARAKTER SAHABAT SEKOLAH */}
      <section aria-labelledby="apresiasi-karakter-heading" className="space-y-4">
        <h2
          id="apresiasi-karakter-heading"
          className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F]"
        >
          Pesan Apresiasi dari Sahabat Sekolah
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHARACTERS.map((character) => (
            <div
              key={character.id}
              className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
            >
              <div className="flex items-center gap-3">
                <CharacterAvatar character={character} size="sm" />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#1E3A5F]">
                    {character.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{character.role}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                &ldquo;{result.predicate.characterMessages[character.id]}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* G. PEMBAHASAN JAWABAN EDUKATIF */}
      <AnimatePresence>
        {showReview && (
          <motion.section
            ref={reviewRef}
            aria-labelledby="pembahasan-jawaban-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="scroll-mt-24 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-slate-200 pt-8">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#1D4ED8]">
                  Belajar dari Setiap Pertanyaan
                </p>
                <h2
                  id="pembahasan-jawaban-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
                >
                  Pembahasan Jawaban Kuis
                </h2>
              </div>

              {/* Filter Interaktif Pembahasan */}
              <div
                role="group"
                aria-label="Filter pembahasan soal"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => setReviewFilter('semua')}
                  aria-pressed={reviewFilter === 'semua'}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    reviewFilter === 'semua'
                      ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Semua ({result.totalQuestions})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('benar')}
                  aria-pressed={reviewFilter === 'benar'}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    reviewFilter === 'benar'
                      ? 'bg-[#059669] border-[#059669] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Benar ({result.correctCount})
                </button>
                <button
                  type="button"
                  onClick={() => setReviewFilter('salah')}
                  aria-pressed={reviewFilter === 'salah'}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    reviewFilter === 'salah'
                      ? 'bg-[#BE185D] border-[#BE185D] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Salah ({result.wrongCount})
                </button>
              </div>
            </div>

            {filteredDetails.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
                Tidak ada soal pada kategori filter ini.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDetails.map((item) => {
                  const originalNumber =
                    result.details.findIndex((d) => d.question.id === item.question.id) + 1;
                  const chosenText = item.selectedAnswer
                    ? item.question.options[item.selectedAnswer]
                    : 'Tidak dijawab';
                  const correctText = item.question.options[item.question.correctAnswer];

                  return (
                    <article
                      key={item.question.id}
                      className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                        <div className="flex flex-wrap items-center gap-2 text-slate-500">
                          <span className="text-[#1E3A5F]">Soal {originalNumber}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.question.categoryLabel}</span>
                        </div>

                        {item.isCorrect ? (
                          <span className="inline-flex items-center gap-1.5 text-[#047857]">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Benar (+10 poin)</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[#BE185D]">
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Salah (0 poin)</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold text-[#1E3A5F] leading-snug">
                        {item.question.question}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div
                          className={`rounded-2xl border p-4 space-y-1 ${
                            item.isCorrect
                              ? 'bg-[#E8F8EF] border-[#A7F3D0]'
                              : 'bg-[#FFEBF0] border-[#FBCFE8]'
                          }`}
                        >
                          <p
                            className={`text-xs font-semibold ${
                              item.isCorrect ? 'text-[#047857]' : 'text-[#BE185D]'
                            }`}
                          >
                            Jawaban yang Kamu Pilih
                          </p>
                          <p className="text-slate-800 leading-relaxed">
                            {item.selectedAnswer ? `${item.selectedAnswer}. ` : ''}
                            {chosenText}
                          </p>
                        </div>

                        <div className="rounded-2xl border bg-[#E8F8EF] border-[#A7F3D0] p-4 space-y-1">
                          <p className="text-xs font-semibold text-[#047857]">
                            Jawaban yang Benar
                          </p>
                          <p className="text-slate-800 leading-relaxed">
                            {item.question.correctAnswer}. {correctText}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#FFFDF7] border border-slate-200/80 p-4 space-y-1">
                        <p className="text-xs font-semibold text-[#1E3A5F]">
                          Penjelasan Singkat
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {item.question.explanation}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
