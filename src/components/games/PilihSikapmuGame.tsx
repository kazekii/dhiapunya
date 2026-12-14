import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CHARACTER_MAP } from '../../data/characters';
import {
  PILIH_SIKAPMU_SCENARIOS,
  PilihSikapmuOption,
  getEncouragementMessage,
} from '../../data/gamesData';
import { TONE_STYLES } from '../../data/navigation';
import { playGameSound } from '../../utils/gameAudio';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface PilihSikapmuGameProps {
  soundEnabled: boolean;
  onFinishScore: (scorePercent: number) => void;
  onBackToMenu: () => void;
}

export function PilihSikapmuGame({
  soundEnabled,
  onFinishScore,
  onBackToMenu,
}: PilihSikapmuGameProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [chosenOption, setChosenOption] = useState<PilihSikapmuOption | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const guide = CHARACTER_MAP.raka;
  const total = PILIH_SIKAPMU_SCENARIOS.length;
  const scenario = PILIH_SIKAPMU_SCENARIOS[index];
  const scorePercent = Math.round((correctCount / total) * 100);
  const bestOption = scenario.options.find((opt) => opt.isBest)!;

  const handleSelectOption = (option: PilihSikapmuOption) => {
    if (chosenOption !== null) return;
    setChosenOption(option);
    if (option.isBest) {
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
      setChosenOption(null);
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
    setChosenOption(null);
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
              Hasil Akhir · Permainan 03: Pilih Sikapmu!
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
            <p className="text-xs font-medium text-[#047857]">Pilihan Tepat</p>
            <p className="font-display text-3xl font-bold text-[#059669] tabular-nums mt-1">
              {correctCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#FBCFE8] p-5 text-center">
            <p className="text-xs font-medium text-[#BE185D]">Perlu Diperbaiki</p>
            <p className="font-display text-3xl font-bold text-[#DB2777] tabular-nums mt-1">
              {wrongCount}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold transition-colors cursor-pointer"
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

  return (
    <div className="space-y-6">
      {/* HUD Ringkas */}
      <div className="rounded-2xl bg-white border border-slate-200/80 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Trophy className="w-5 h-5 text-[#7C3AED]" aria-hidden="true" />
          <span className="text-sm font-semibold text-[#1E3A5F] tabular-nums">
            Situasi {index + 1} dari {total} · {scenario.topic}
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

      {/* Kartu Situasi Cerita */}
      <motion.div
        key={scenario.id}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="rounded-3xl bg-white border border-[#DDD6FE] p-6 sm:p-8 space-y-6"
      >
        <div className="rounded-2xl bg-[#F3ECFF] border border-[#DDD6FE] p-5 sm:p-6 space-y-2">
          <p className="text-xs font-semibold text-[#6D28D9]">
            Cerita Situasi · {scenario.topic}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F] leading-snug">
            {scenario.story}
          </h2>
        </div>

        <div className="space-y-3">
          {scenario.options.map((option) => {
            const isChosen = chosenOption?.letter === option.letter;
            const revealState = chosenOption !== null;
            return (
              <button
                key={option.letter}
                type="button"
                disabled={revealState}
                onClick={() => handleSelectOption(option)}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 min-h-[60px] border-2 flex items-start gap-3.5 transition-all ${
                  !revealState
                    ? 'bg-[#FFFDF7] border-slate-200 hover:border-[#7C3AED] hover:bg-[#F9F6FF] cursor-pointer'
                    : option.isBest
                    ? 'bg-[#E8F8EF] border-[#059669] text-[#065F46]'
                    : isChosen
                    ? 'bg-[#FFEBF0] border-[#DB2777] text-[#9D174D]'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-display text-sm font-bold shrink-0 ${
                    !revealState
                      ? 'bg-[#F3ECFF] text-[#6D28D9]'
                      : option.isBest
                      ? 'bg-[#059669] text-white'
                      : isChosen
                      ? 'bg-[#DB2777] text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {option.letter}
                </span>
                <span className="text-sm sm:text-base font-medium leading-relaxed pt-0.5">
                  {option.text}
                </span>
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div
            role="status"
            className={`rounded-2xl p-5 border space-y-4 ${
              chosenOption.isBest
                ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FFF8DB] border-[#FDE68A] text-[#92400E]'
            }`}
          >
            <div className="flex items-start gap-3">
              {chosenOption.isBest ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="space-y-1.5 text-sm leading-relaxed">
                <p className="font-bold">
                  {chosenOption.isBest
                    ? `Pilihan ${chosenOption.letter} adalah sikap terbaik!`
                    : `Pilihan ${chosenOption.letter} kurang tepat.`}
                </p>
                <p>{chosenOption.explanation}</p>
                {!chosenOption.isBest && (
                  <p className="pt-1 font-medium text-[#1E3A5F]">
                    Jawaban terbaik adalah <strong>{bestOption.letter}</strong>: {bestOption.explanation}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{index + 1 < total ? 'Situasi Berikutnya' : 'Lihat Hasil Akhir'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
