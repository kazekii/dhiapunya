import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
  Trophy,
  XCircle,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CHARACTER_MAP } from '../../data/characters';
import {
  TEBAK_PERILAKU_ITEMS,
  getEncouragementMessage,
} from '../../data/gamesData';
import { TONE_STYLES } from '../../data/navigation';
import { playGameSound } from '../../utils/gameAudio';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface TebakPerilakuGameProps {
  soundEnabled: boolean;
  onFinishScore: (scorePercent: number) => void;
  onBackToMenu: () => void;
}

export function TebakPerilakuGame({
  soundEnabled,
  onFinishScore,
  onBackToMenu,
}: TebakPerilakuGameProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<'baik' | 'tidak-baik' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const guide = CHARACTER_MAP.alya;
  const total = TEBAK_PERILAKU_ITEMS.length;
  const current = TEBAK_PERILAKU_ITEMS[index];
  const scorePercent = Math.round((correctCount / total) * 100);

  const handleChoose = (choice: 'baik' | 'tidak-baik') => {
    if (selectedChoice !== null) return;
    setSelectedChoice(choice);
    const isCorrect = choice === current.category;
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      playGameSound('correct', soundEnabled);
    } else {
      setWrongCount((prev) => prev + 1);
      playGameSound('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    if (index + 1 < total) {
      setIndex((prev) => prev + 1);
      setSelectedChoice(null);
      playGameSound('click', soundEnabled);
    } else {
      const finalScore = Math.round((correctCount / total) * 100);
      setFinished(true);
      onFinishScore(finalScore);
      playGameSound('win', soundEnabled);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelectedChoice(null);
    setCorrectCount(0);
    setWrongCount(0);
    setFinished(false);
    playGameSound('click', soundEnabled);
  };

  if (finished) {
    const result = getEncouragementMessage(scorePercent);
    const tone = TONE_STYLES[result.tone];

    return (
      <div className={`rounded-3xl border p-6 sm:p-10 space-y-6 ${tone.surface} ${tone.border}`}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <CharacterAvatar character={guide} size="lg" />
          <div className="space-y-2 text-center sm:text-left">
            <p className={`text-xs font-semibold ${tone.ink}`}>
              Hasil Akhir · Permainan 01: Tebak Perilaku
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]">
              {result.headline}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl">
              {result.subtext}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 text-center">
            <p className="text-xs font-medium text-slate-500">Skor Akhir</p>
            <p className="font-display text-3xl font-bold text-[#1E3A5F] tabular-nums mt-1">
              {scorePercent}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#A7F3D0] p-5 text-center">
            <p className="text-xs font-medium text-[#047857]">Jawaban Benar</p>
            <p className="font-display text-3xl font-bold text-[#059669] tabular-nums mt-1">
              {correctCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#FBCFE8] p-5 text-center">
            <p className="text-xs font-medium text-[#BE185D]">Jawaban Salah</p>
            <p className="font-display text-3xl font-bold text-[#DB2777] tabular-nums mt-1">
              {wrongCount}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Bermain Kembali</span>
          </button>
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Pilih Permainan Lain</span>
          </button>
        </div>
      </div>
    );
  }

  const isAnswerCorrect = selectedChoice !== null && selectedChoice === current.category;

  return (
    <div className="space-y-6">
      {/* HUD Ringkas */}
      <div className="rounded-2xl bg-white border border-slate-200/80 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Trophy className="w-5 h-5 text-[#059669]" aria-hidden="true" />
          <span className="text-sm font-semibold text-[#1E3A5F] tabular-nums">
            Pernyataan {index + 1} dari {total}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold tabular-nums">
          <span className="text-[#1E3A5F]">Skor: {scorePercent}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-[#047857]">Benar: {correctCount}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-[#BE185D]">Salah: {wrongCount}</span>
        </div>
      </div>

      {/* Kartu Pernyataan */}
      <motion.div
        key={current.id}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="rounded-3xl bg-white border border-[#A7F3D0] p-6 sm:p-10 space-y-8"
      >
        <div className="space-y-3 text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-[#047857]">
            Kelompokkan Perilaku Berikut
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F] leading-snug">
            “{current.statement}”
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <button
            type="button"
            disabled={selectedChoice !== null}
            onClick={() => handleChoose('baik')}
            className={`rounded-2xl p-5 min-h-[72px] border-2 flex items-center justify-center gap-3 text-base font-bold transition-all duration-150 ${
              selectedChoice === null
                ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5] hover:-translate-y-0.5 cursor-pointer'
                : current.category === 'baik'
                ? 'bg-[#E8F8EF] border-[#059669] text-[#065F46]'
                : selectedChoice === 'baik'
                ? 'bg-[#FFEBF0] border-[#DB2777] text-[#9D174D]'
                : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            <ThumbsUp className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Perilaku Baik</span>
          </button>

          <button
            type="button"
            disabled={selectedChoice !== null}
            onClick={() => handleChoose('tidak-baik')}
            className={`rounded-2xl p-5 min-h-[72px] border-2 flex items-center justify-center gap-3 text-base font-bold transition-all duration-150 ${
              selectedChoice === null
                ? 'bg-[#FFEBF0] border-[#FBCFE8] text-[#9D174D] hover:bg-[#FCE7F3] hover:-translate-y-0.5 cursor-pointer'
                : current.category === 'tidak-baik'
                ? 'bg-[#E8F8EF] border-[#059669] text-[#065F46]'
                : selectedChoice === 'tidak-baik'
                ? 'bg-[#FFEBF0] border-[#DB2777] text-[#9D174D]'
                : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            <ThumbsDown className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Perilaku Tidak Baik</span>
          </button>
        </div>

        {/* Umpan Balik Instan */}
        {selectedChoice !== null && (
          <div
            role="status"
            className={`rounded-2xl p-5 border max-w-2xl mx-auto space-y-4 ${
              isAnswerCorrect
                ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FFF8DB] border-[#FDE68A] text-[#92400E]'
            }`}
          >
            <div className="flex items-start gap-3">
              {isAnswerCorrect ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="space-y-1 text-sm leading-relaxed">
                <p className="font-bold">
                  {isAnswerCorrect
                    ? 'Benar sekali!'
                    : `Kurang tepat. Jawaban yang benar: ${
                        current.category === 'baik' ? 'Perilaku Baik' : 'Perilaku Tidak Baik'
                      }.`}
                </p>
                <p>{current.explanation}</p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{index + 1 < total ? 'Pernyataan Selanjutnya' : 'Lihat Hasil Akhir'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
