import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CHARACTER_MAP } from '../../data/characters';
import { TONE_STYLES } from '../../data/navigation';
import {
  AnswerOptionKey,
  QuizCategoryInfo,
  QuizQuestion,
} from '../../data/quizData';
import { playGameSound } from '../../utils/gameAudio';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface QuizRunnerProps {
  category: QuizCategoryInfo;
  questions: QuizQuestion[];
  soundEnabled: boolean;
  onSubmitQuiz: (answers: Record<string, AnswerOptionKey>) => void;
}

const OPTION_KEYS: AnswerOptionKey[] = ['A', 'B', 'C', 'D'];

export function QuizRunner({
  category,
  questions,
  soundEnabled,
  onSubmitQuiz,
}: QuizRunnerProps) {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerOptionKey>>({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] ?? null : null;
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const allAnswered = answeredCount === total;
  const isLastQuestion = currentIndex === total - 1;
  const progressPercent = Math.round((answeredCount / total) * 100);

  const tone = TONE_STYLES[category.tone];
  const guide = CHARACTER_MAP[category.guideId];

  const handleSelectOption = (optionKey: AnswerOptionKey) => {
    if (!currentQuestion) return;
    playGameSound('click', soundEnabled);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionKey,
    }));
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      playGameSound('click', soundEnabled);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!currentAnswer) return;
    playGameSound('click', soundEnabled);
    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }
    if (allAnswered) {
      setShowConfirmModal(true);
    }
  };

  const handleJumpToQuestion = (targetIndex: number) => {
    // Siswa dapat melompat kembali ke soal sebelumnya atau soal yang sudah dijawab,
    // serta maju ke soal berikutnya bila soal sebelumnya telah dijawab.
    const canJump =
      targetIndex <= currentIndex ||
      Boolean(answers[questions[targetIndex].id]) ||
      (targetIndex > 0 && Boolean(answers[questions[targetIndex - 1].id]));
    if (!canJump) return;
    playGameSound('click', soundEnabled);
    setCurrentIndex(targetIndex);
  };

  const handleConfirmSubmit = () => {
    setShowConfirmModal(false);
    playGameSound('win', soundEnabled);
    onSubmitQuiz(answers);
  };

  if (!currentQuestion) return null;

  return (
    <div className="space-y-6">
      {/* Panel Progres Pengerjaan Kuis */}
      <section
        aria-label="Progres pengerjaan kuis"
        className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className={`text-xs sm:text-sm font-semibold ${tone.ink}`}>
              {category.title}
            </p>
            <p className="font-display text-lg sm:text-xl font-bold text-[#1E3A5F] tabular-nums">
              Soal {currentIndex + 1} dari {total}
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600 tabular-nums">
            <span>
              Terjawab:{' '}
              <strong className="font-semibold text-[#1E3A5F]">
                {answeredCount}/{total}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>Progres {progressPercent}%</span>
          </div>
        </div>

        {/* Bilah Progres */}
        <div
          role="progressbar"
          aria-valuenow={answeredCount}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label="Progres pengerjaan soal kuis"
          className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-200"
            style={{ width: `${Math.max(progressPercent, ((currentIndex + 1) / total) * 10)}%` }}
          />
        </div>

        {/* Navigasi Nomor Soal (untuk meninjau/mengubah jawaban sebelum dikirim) */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {questions.map((q, idx) => {
            const isAnswered = Boolean(answers[q.id]);
            const isCurrent = idx === currentIndex;
            const isReachable =
              idx <= currentIndex ||
              isAnswered ||
              (idx > 0 && Boolean(answers[questions[idx - 1].id]));

            return (
              <button
                key={q.id}
                type="button"
                disabled={!isReachable}
                onClick={() => handleJumpToQuestion(idx)}
                aria-label={`Soal nomor ${idx + 1}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`w-9 h-9 rounded-xl text-xs font-bold tabular-nums transition-colors flex items-center justify-center border ${
                  isCurrent
                    ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white cursor-pointer'
                    : isAnswered
                      ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#047857] hover:bg-[#D1FAE5] cursor-pointer'
                      : isReachable
                        ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer'
                        : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </section>

      {/* Kartu Pertanyaan & Empat Pilihan Jawaban */}
      <AnimatePresence mode="wait">
        <motion.section
          key={currentQuestion.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          aria-labelledby="teks-pertanyaan-kuis"
          className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <span className={tone.ink}>Soal Nomor {currentIndex + 1}</span>
              {category.id === 'campuran' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Topik: {currentQuestion.categoryLabel}</span>
                </>
              )}
              {currentQuestion.isCaseStudy && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#92400E]">Studi Kasus Sekolah</span>
                </>
              )}
            </div>

            <h2
              id="teks-pertanyaan-kuis"
              className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F] leading-snug"
            >
              {currentQuestion.question}
            </h2>
          </div>

          {/* 4 Tombol Pilihan Jawaban Besar & Mudah Diklik */}
          <div
            role="radiogroup"
            aria-labelledby="teks-pertanyaan-kuis"
            className="grid grid-cols-1 gap-3.5"
          >
            {OPTION_KEYS.map((letter) => {
              const optionText = currentQuestion.options[letter];
              const isSelected = currentAnswer === letter;

              return (
                <button
                  key={letter}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(letter)}
                  className={`w-full text-left rounded-2xl border p-4 sm:p-5 min-h-[60px] flex items-start gap-4 transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#EBF4FF] border-[#2563EB] ring-2 ring-[#2563EB]/20'
                      : 'bg-[#FFFDF7] border-slate-200 hover:border-[#93C5FD] hover:bg-white'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl font-display text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-white border border-slate-300 text-[#1E3A5F]'
                    }`}
                  >
                    {letter}
                  </span>

                  <span className="flex-1 text-sm sm:text-base text-slate-800 leading-relaxed pt-1">
                    {optionText}
                  </span>

                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] shrink-0 pt-1.5 whitespace-nowrap">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Dipilih</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Catatan Ramah & Tombol Navigasi Soal */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs text-slate-600">
              <CharacterAvatar character={guide} size="xs" />
              <span>
                {currentAnswer
                  ? 'Jawabanmu tersimpan. Kamu masih bisa mengubah pilihan sebelum mengirim hasil akhir.'
                  : 'Pilih salah satu jawaban (A, B, C, atau D) terlebih dahulu untuk melanjutkan.'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={handlePrevious}
                className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-2xl border text-sm font-semibold transition-colors whitespace-nowrap ${
                  currentIndex === 0
                    ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-[#1E3A5F] cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Soal Sebelumnya</span>
              </button>

              {!isLastQuestion ? (
                <button
                  type="button"
                  disabled={!currentAnswer}
                  onClick={handleNext}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[46px] rounded-2xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    currentAnswer
                      ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span>Soal Berikutnya</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleNext}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 min-h-[46px] rounded-2xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    allAnswered
                      ? 'bg-[#059669] hover:bg-[#047857] text-white cursor-pointer'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Selesai &amp; Kirim Jawaban</span>
                </button>
              )}
            </div>
          </div>

          {isLastQuestion && !allAnswered && (
            <div
              role="status"
              className="rounded-2xl bg-[#FFF8DB] border border-[#FDE68A] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-[#92400E]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Masih ada {total - answeredCount} soal yang belum dijawab. Gunakan tombol
                nomor soal di atas untuk melengkapinya sebelum mengirim kuis.
              </span>
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      {/* Modal Konfirmasi Penyelesaian Kuis (In-Page, tanpa window.confirm) */}
      <AnimatePresence>
        {showConfirmModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="konfirmasi-kuis-judul"
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 space-y-5 shadow-xl"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#E8F8EF] border border-[#A7F3D0] text-[#047857] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3
                    id="konfirmasi-kuis-judul"
                    className="font-display text-xl font-bold text-[#1E3A5F]"
                  >
                    Kirim Jawaban Kuis Sekarang?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Kamu telah menjawab seluruh{' '}
                    <strong className="font-semibold text-[#1E3A5F]">
                      {answeredCount} dari {total} soal
                    </strong>{' '}
                    pada kategori <strong>{category.title}</strong>. Setelah dikirim,
                    nilai akhir dan pembahasan lengkap akan langsung ditampilkan.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-sm font-semibold text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Periksa Kembali
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSubmit}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Ya, Kirim &amp; Lihat Nilai</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
