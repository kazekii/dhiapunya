import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { CHARACTER_MAP } from '../../data/characters';
import { RODA_TANTANGAN_ITEMS, RodaTantanganItem } from '../../data/gamesData';
import { playGameSound } from '../../utils/gameAudio';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface RodaTantanganGameProps {
  soundEnabled: boolean;
  onChallengeCompleted: (totalCompleted: number) => void;
  onBackToMenu: () => void;
}

const SEGMENT_COUNT = RODA_TANTANGAN_ITEMS.length;
const SEGMENT_ANGLE = 360 / SEGMENT_COUNT;

function describeSlicePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const startRad = ((startDeg - 90) * Math.PI) / 180;
  const endRad = ((endDeg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(startRad);
  const y1 = cy + r * Math.sin(startRad);
  const x2 = cx + r * Math.cos(endRad);
  const y2 = cy + r * Math.sin(endRad);
  const largeArc = endDeg - startDeg <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

export function RodaTantanganGame({
  soundEnabled,
  onChallengeCompleted,
  onBackToMenu,
}: RodaTantanganGameProps) {
  const shouldReduceMotion = useReducedMotion();
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [activeChallenge, setActiveChallenge] = useState<RodaTantanganItem | null>(null);
  const [answerDraft, setAnswerDraft] = useState('');
  const [showSampleAnswer, setShowSampleAnswer] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const spinTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current !== null) {
        window.clearTimeout(spinTimeoutRef.current);
      }
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning) return;

    const remainingIndexes = RODA_TANTANGAN_ITEMS.map((item, idx) =>
      completedIds.includes(item.id) ? -1 : idx
    ).filter((idx) => idx !== -1);

    const candidateIndexes =
      remainingIndexes.length > 0
        ? remainingIndexes
        : RODA_TANTANGAN_ITEMS.map((_, idx) => idx);

    const nonRepeatingPool =
      activeChallenge && candidateIndexes.length > 1
        ? candidateIndexes.filter((idx) => RODA_TANTANGAN_ITEMS[idx].id !== activeChallenge.id)
        : candidateIndexes;

    const chosenIndex =
      nonRepeatingPool[Math.floor(Math.random() * nonRepeatingPool.length)];
    const chosenItem = RODA_TANTANGAN_ITEMS[chosenIndex];
    const targetSliceCenter = chosenIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;

    // Sudut rotasi agar pusat segmen terpilih berhenti tepat di bawah jarum penunjuk atas (0 derajat).
    const desiredMod = (360 - targetSliceCenter) % 360;
    const currentMod = ((rotationDeg % 360) + 360) % 360;
    const delta = (desiredMod - currentMod + 360) % 360;
    const extraSpins = shouldReduceMotion ? 0 : 4 * 360;
    const nextRotation = rotationDeg + extraSpins + delta;

    setShowSampleAnswer(false);
    setAnswerDraft('');
    playGameSound('spin', soundEnabled);

    if (shouldReduceMotion) {
      setRotationDeg(nextRotation);
      setActiveChallenge(chosenItem);
      return;
    }

    setIsSpinning(true);
    setRotationDeg(nextRotation);
    spinTimeoutRef.current = window.setTimeout(() => {
      spinTimeoutRef.current = null;
      setIsSpinning(false);
      setActiveChallenge(chosenItem);
      playGameSound('correct', soundEnabled);
    }, 2900);
  };

  const handleResetChallenges = () => {
    if (spinTimeoutRef.current !== null) {
      window.clearTimeout(spinTimeoutRef.current);
      spinTimeoutRef.current = null;
    }
    setIsSpinning(false);
    setCompletedIds([]);
    setActiveChallenge(null);
    setAnswerDraft('');
    setShowSampleAnswer(false);
    playGameSound('click', soundEnabled);
  };

  const handleMarkComplete = () => {
    if (!activeChallenge) return;
    if (completedIds.includes(activeChallenge.id)) return;
    const next = [...completedIds, activeChallenge.id];
    setCompletedIds(next);
    onChallengeCompleted(next.length);
    playGameSound(next.length === SEGMENT_COUNT ? 'win' : 'correct', soundEnabled);
  };

  const guide = activeChallenge ? CHARACTER_MAP[activeChallenge.guideId] : CHARACTER_MAP.dito;

  return (
    <div className="space-y-6">
      {/* HUD Progres Tantangan */}
      <div className="rounded-2xl bg-white border border-slate-200/80 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1E3A5F]">
          <Sparkles className="w-5 h-5 text-[#D97706]" aria-hidden="true" />
          <span className="tabular-nums">
            Tantangan diselesaikan: {completedIds.length} dari {SEGMENT_COUNT}
          </span>
        </div>

        <button
          type="button"
          onClick={onBackToMenu}
          className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#1E3A5F] transition-colors cursor-pointer"
        >
          Pilih Permainan Lain
        </button>
      </div>

      {/* Arena Roda Putar + Kartu Tantangan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Kiri: Roda Putar SVG */}
        <div className="lg:col-span-6 rounded-3xl bg-white border border-[#FDE68A] p-6 sm:p-8 flex flex-col items-center gap-6">
          <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center">
            {/* Penunjuk Segitiga Atas */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 z-20"
              aria-hidden="true"
            >
              <svg width="28" height="28" viewBox="0 0 28 28">
                <polygon
                  points="14,26 2,4 26,4"
                  fill="#1E3A5F"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Roda SVG */}
            <div
              className="w-full h-full"
              style={{
                transform: `rotate(${rotationDeg}deg)`,
                transition: isSpinning
                  ? 'transform 2.85s cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'none',
              }}
            >
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full drop-shadow-sm"
                role="img"
                aria-label="Roda Tantangan Sekolah Ramah Anak dengan 8 topik"
              >
                <circle cx="160" cy="160" r="154" fill="#FFFFFF" stroke="#1E3A5F" strokeWidth="6" />
                {RODA_TANTANGAN_ITEMS.map((item, idx) => {
                  const startDeg = idx * SEGMENT_ANGLE;
                  const endDeg = startDeg + SEGMENT_ANGLE;
                  const midDeg = startDeg + SEGMENT_ANGLE / 2;
                  const labelRad = ((midDeg - 90) * Math.PI) / 180;
                  const labelX = 160 + 102 * Math.cos(labelRad);
                  const labelY = 160 + 102 * Math.sin(labelRad);

                  return (
                    <g key={item.id}>
                      <path
                        d={describeSlicePath(160, 160, 148, startDeg, endDeg)}
                        fill={item.wheelFill}
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        fill={item.wheelText}
                        fontSize="11"
                        fontWeight="700"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${midDeg}, ${labelX}, ${labelY})`}
                      >
                        {item.shortLabel}
                      </text>
                    </g>
                  );
                })}
                <circle cx="160" cy="160" r="24" fill="#1E3A5F" stroke="#FFFFFF" strokeWidth="4" />
                <circle cx="160" cy="160" r="8" fill="#FFF8DB" />
              </svg>
            </div>
          </div>

          <button
            type="button"
            disabled={isSpinning}
            onClick={handleSpin}
            className={`inline-flex items-center justify-center gap-2.5 px-8 py-3.5 min-h-[50px] rounded-2xl text-base font-bold transition-all whitespace-nowrap ${
              isSpinning
                ? 'bg-slate-200 text-slate-500 cursor-wait'
                : 'bg-[#D97706] hover:bg-[#B45309] text-white hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer'
            }`}
          >
            <RotateCw
              className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{isSpinning ? 'Roda Sedang Berputar...' : 'Putar Roda'}</span>
          </button>
        </div>

        {/* Kanan: Panel Tantangan Terpilih */}
        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-5">
          {!activeChallenge ? (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4">
                <CharacterAvatar character={guide} size="md" />
                <div>
                  <p className="text-xs font-semibold text-[#92400E]">
                    Roda Tantangan · Siap Diputar
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#1E3A5F]">
                    Tekan “Putar Roda” untuk Memulai!
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Roda akan berhenti secara acak pada salah satu dari delapan topik Sekolah
                Ramah Anak. Kamu bisa langsung menuliskan jawabanmu di browser dan
                membandingkannya dengan contoh jawaban dari Sahabat Sekolah!
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CharacterAvatar character={guide} size="sm" />
                  <div>
                    <p className="text-xs font-semibold text-[#92400E]">
                      Topik: {activeChallenge.topic} · Dipandu {guide.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Tantangan acak dari Roda Sahabat
                    </p>
                  </div>
                </div>
                {completedIds.includes(activeChallenge.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Selesai
                  </span>
                )}
              </div>

              <div className="rounded-2xl bg-[#FFF8DB] border border-[#FDE68A] p-5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F] leading-snug">
                  {activeChallenge.prompt}
                </h3>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="jawaban-roda-tantangan"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Jawabanmu (opsional, langsung di browser):
                </label>
                <textarea
                  id="jawaban-roda-tantangan"
                  rows={3}
                  value={answerDraft}
                  onChange={(e) => setAnswerDraft(e.target.value)}
                  placeholder="Tuliskan jawaban atau idemu di sini..."
                  className="w-full rounded-2xl border border-slate-300 bg-[#FFFDF7] px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowSampleAnswer((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-[#1E3A5F] cursor-pointer whitespace-nowrap"
                >
                  {showSampleAnswer ? (
                    <>
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                      <span>Sembunyikan Contoh Jawaban</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Tampilkan Contoh Jawaban</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleMarkComplete}
                  disabled={completedIds.includes(activeChallenge.id)}
                  className={`inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    completedIds.includes(activeChallenge.id)
                      ? 'bg-[#E8F8EF] border border-[#A7F3D0] text-[#065F46] cursor-default'
                      : 'bg-[#059669] hover:bg-[#047857] text-white cursor-pointer'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {completedIds.includes(activeChallenge.id)
                      ? 'Tantangan Tercatat Selesai'
                      : 'Tandai Tantangan Selesai'}
                  </span>
                </button>
              </div>

              {showSampleAnswer && (
                <div
                  role="status"
                  className="rounded-2xl bg-[#E8F8EF] border border-[#A7F3D0] p-4 text-sm text-[#065F46] leading-relaxed"
                >
                  <strong className="font-semibold">Contoh Jawaban ({guide.name}): </strong>
                  {activeChallenge.sampleAnswer}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {completedIds.length === SEGMENT_COUNT && (
        <div
          role="status"
          className="rounded-2xl bg-[#E8F8EF] border border-[#A7F3D0] p-5 text-center space-y-3"
        >
          <div className="space-y-1">
            <p className="font-display text-lg font-bold text-[#065F46]">
              Hebat! Kamu telah menyelesaikan seluruh 8 tantangan di Roda Tantangan!
            </p>
            <p className="text-sm text-[#047857]">
              Kamu bisa memutar roda lagi atau memulai ulang progres tantangan bersama teman-teman sekelasmu.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleResetChallenges}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Mulai Ulang Tantangan</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
