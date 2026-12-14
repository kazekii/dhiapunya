import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, GripVertical, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { CHARACTER_MAP } from '../../data/characters';
import {
  PASANGKAN_SIKAP_PAIRS,
  PasangkanSikapPair,
  getEncouragementMessage,
} from '../../data/gamesData';
import { TONE_STYLES } from '../../data/navigation';
import { playGameSound } from '../../utils/gameAudio';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface PasangkanSikapGameProps {
  soundEnabled: boolean;
  onFinishScore: (scorePercent: number) => void;
  onBackToMenu: () => void;
}

function shuffleItems<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function PasangkanSikapGame({
  soundEnabled,
  onFinishScore,
  onBackToMenu,
}: PasangkanSikapGameProps) {
  const [shuffledValues, setShuffledValues] = useState<PasangkanSikapPair[]>(() =>
    shuffleItems(PASANGKAN_SIKAP_PAIRS)
  );
  const [selectedActionId, setSelectedActionId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    message: string;
  } | null>(null);
  const [finished, setFinished] = useState(false);
  const finishTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (finishTimeoutRef.current !== null) {
        window.clearTimeout(finishTimeoutRef.current);
      }
    };
  }, []);

  const guide = CHARACTER_MAP.nisa;
  const totalPairs = PASANGKAN_SIKAP_PAIRS.length;
  const attempts = correctCount + wrongCount;
  const scorePercent =
    attempts === 0 ? 0 : Math.max(0, Math.round((correctCount / Math.max(totalPairs, attempts)) * 100));

  const evaluateMatch = (actionId: string, valueId: string) => {
    if (matchedIds.includes(actionId) || matchedIds.includes(valueId)) return;

    const actionItem = PASANGKAN_SIKAP_PAIRS.find((p) => p.id === actionId);
    const valueItem = PASANGKAN_SIKAP_PAIRS.find((p) => p.id === valueId);
    if (!actionItem || !valueItem) return;

    if (actionId === valueId) {
      const nextMatched = [...matchedIds, actionId];
      const nextCorrect = correctCount + 1;
      setMatchedIds(nextMatched);
      setCorrectCount(nextCorrect);
      setSelectedActionId(null);
      setFeedback({
        isCorrect: true,
        message: `Benar! "${actionItem.action}" cocok dengan nilai ${valueItem.valueLabel}. ${actionItem.explanation}`,
      });

      if (nextMatched.length === totalPairs) {
        const finalAttempts = nextCorrect + wrongCount;
        const finalScore = Math.max(
          0,
          Math.round((nextCorrect / Math.max(totalPairs, finalAttempts)) * 100)
        );
        onFinishScore(finalScore);
        playGameSound('win', soundEnabled);
        finishTimeoutRef.current = window.setTimeout(() => {
          finishTimeoutRef.current = null;
          setFinished(true);
        }, 450);
      } else {
        playGameSound('correct', soundEnabled);
      }
    } else {
      setWrongCount((prev) => prev + 1);
      setFeedback({
        isCorrect: false,
        message: `Belum cocok. "${actionItem.action}" bukan pasangan "${valueItem.valueLabel}". Yuk coba pasangkan lagi!`,
      });
      playGameSound('wrong', soundEnabled);
    }
  };

  const handleRestart = () => {
    if (finishTimeoutRef.current !== null) {
      window.clearTimeout(finishTimeoutRef.current);
      finishTimeoutRef.current = null;
    }
    setShuffledValues(shuffleItems(PASANGKAN_SIKAP_PAIRS));
    setSelectedActionId(null);
    setMatchedIds([]);
    setCorrectCount(0);
    setWrongCount(0);
    setFeedback(null);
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
              Hasil Akhir · Permainan 02: Pasangkan Sikap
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
            <p className="text-xs font-medium text-slate-500">Skor Akurasi</p>
            <p className="font-display text-3xl font-bold text-[#1E3A5F] tabular-nums mt-1">
              {scorePercent}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#A7F3D0] p-5 text-center">
            <p className="text-xs font-medium text-[#047857]">Pasangan Benar</p>
            <p className="font-display text-3xl font-bold text-[#059669] tabular-nums mt-1">
              {correctCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#FBCFE8] p-5 text-center">
            <p className="text-xs font-medium text-[#BE185D]">Percobaan Salah</p>
            <p className="font-display text-3xl font-bold text-[#DB2777] tabular-nums mt-1">
              {wrongCount}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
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
          <Trophy className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
          <span className="text-sm font-semibold text-[#1E3A5F] tabular-nums">
            Terpasang: {matchedIds.length} dari {totalPairs}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold tabular-nums">
          <span className="text-[#047857]">Benar: {correctCount}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-[#BE185D]">Salah: {wrongCount}</span>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Acak Ulang</span>
          </button>
        </div>
      </div>

      {/* Petunjuk Cara Main */}
      <p className="text-sm text-slate-600 bg-[#EBF4FF] border border-[#BFDBFE] rounded-2xl px-4 py-3">
        <strong className="font-semibold text-[#1E3A5F]">Cara main: </strong>
        Klik satu kartu <strong>Tindakan</strong> di kiri lalu klik pasangan{' '}
        <strong>Nilai Karakter</strong> di kanan (atau seret kartu Tindakan ke kartu Nilai
        Karakter).
      </p>

      {/* Papan 2 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kolom Kiri: Tindakan */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-[#1E3A5F]">
            1. Kartu Tindakan
          </h3>
          <div className="space-y-3">
            {PASANGKAN_SIKAP_PAIRS.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedActionId === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  draggable={!isMatched}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', pair.id);
                    setSelectedActionId(pair.id);
                  }}
                  disabled={isMatched}
                  onClick={() => {
                    setSelectedActionId(isSelected ? null : pair.id);
                    playGameSound('click', soundEnabled);
                  }}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-2xl px-4 py-3.5 min-h-[58px] border-2 flex items-center justify-between gap-3 text-sm font-semibold transition-all ${
                    isMatched
                      ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46] cursor-default'
                      : isSelected
                      ? 'bg-[#EBF4FF] border-[#2563EB] text-[#1E40AF] -translate-y-0.5 cursor-pointer'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-[#93C5FD] cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {!isMatched && (
                      <GripVertical className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                    <span>{pair.action}</span>
                  </div>
                  {isMatched && (
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kolom Kanan: Nilai Karakter */}
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-[#1E3A5F]">
            2. Kartu Nilai Karakter
          </h3>
          <div className="space-y-3">
            {shuffledValues.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              return (
                <button
                  key={`val-${pair.id}`}
                  type="button"
                  disabled={isMatched}
                  onDragOver={(e) => {
                    if (!isMatched) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedActionId = e.dataTransfer.getData('text/plain');
                    if (draggedActionId) {
                      evaluateMatch(draggedActionId, pair.id);
                    }
                  }}
                  onClick={() => {
                    if (!selectedActionId) {
                      setFeedback({
                        isCorrect: false,
                        message: 'Pilih dulu satu kartu Tindakan di kolom kiri ya!',
                      });
                      return;
                    }
                    evaluateMatch(selectedActionId, pair.id);
                  }}
                  className={`w-full text-left rounded-2xl px-4 py-3.5 min-h-[58px] border-2 flex items-center justify-between gap-3 text-sm font-bold transition-all ${
                    isMatched
                      ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46] cursor-default'
                      : selectedActionId
                      ? 'bg-[#FFFDF7] border-[#BFDBFE] text-[#1E3A5F] hover:bg-[#EBF4FF] hover:border-[#2563EB] cursor-pointer'
                      : 'bg-white border-slate-200 text-[#1E3A5F] hover:border-slate-300 cursor-pointer'
                  }`}
                >
                  <span>{pair.valueLabel}</span>
                  {isMatched ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Cocok
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-400">
                      {selectedActionId ? 'Klik untuk pasangkan' : 'Pilih tindakan dulu'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Umpan Balik */}
      {feedback && (
        <div
          role="status"
          className={`rounded-2xl p-4 border flex items-start gap-3 text-sm leading-relaxed ${
            feedback.isCorrect
              ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FFF8DB] border-[#FDE68A] text-[#92400E]'
          }`}
        >
          {feedback.isCorrect ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <XCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <p>{feedback.message}</p>
        </div>
      )}
    </div>
  );
}
