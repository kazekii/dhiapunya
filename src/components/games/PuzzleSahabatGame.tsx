import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, Sparkles } from 'lucide-react';
import { CHARACTER_MAP } from '../../data/characters';
import { PUZZLE_IMAGES } from '../../data/gamesData';
import { playGameSound } from '../../utils/gameAudio';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface PuzzleSahabatGameProps {
  soundEnabled: boolean;
  onCompletePuzzle: () => void;
  onBackToMenu: () => void;
}

type GridSize = 2 | 3;

function createShuffledBoard(size: GridSize): number[] {
  const total = size * size;
  const solved = Array.from({ length: total }, (_, idx) => idx);
  let board = [...solved];
  let attempts = 0;

  while (attempts < 20) {
    for (let i = board.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [board[i], board[j]] = [board[j], board[i]];
    }
    const isAlreadySolved = board.every((tile, pos) => tile === pos);
    if (!isAlreadySolved) break;
    attempts += 1;
  }

  if (board.every((tile, pos) => tile === pos)) {
    [board[0], board[1]] = [board[1], board[0]];
  }
  return board;
}

export function PuzzleSahabatGame({
  soundEnabled,
  onCompletePuzzle,
  onBackToMenu,
}: PuzzleSahabatGameProps) {
  const [gridSize, setGridSize] = useState<GridSize>(2);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [tiles, setTiles] = useState<number[]>(() => createShuffledBoard(2));
  const [selectedPos, setSelectedPos] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [isSolved, setIsSolved] = useState(false);

  const guide = CHARACTER_MAP.dito;
  const currentImage = PUZZLE_IMAGES[selectedImageIdx];
  const totalTiles = gridSize * gridSize;
  const correctTilesCount = tiles.filter((tileId, pos) => tileId === pos).length;

  const resetBoard = (nextSize: GridSize, nextImageIdx = selectedImageIdx) => {
    setGridSize(nextSize);
    setSelectedImageIdx(nextImageIdx);
    setTiles(createShuffledBoard(nextSize));
    setSelectedPos(null);
    setMoves(0);
    setIsSolved(false);
    playGameSound('click', soundEnabled);
  };

  const swapPositions = (posA: number, posB: number) => {
    if (isSolved || posA === posB) return;
    const next = [...tiles];
    [next[posA], next[posB]] = [next[posB], next[posA]];
    setTiles(next);
    setMoves((prev) => prev + 1);
    setSelectedPos(null);

    const solvedNow = next.every((tileId, index) => tileId === index);
    if (solvedNow) {
      setIsSolved(true);
      onCompletePuzzle();
      playGameSound('win', soundEnabled);
    } else {
      playGameSound('click', soundEnabled);
    }
  };

  const handleTileClick = (pos: number) => {
    if (isSolved) return;
    if (selectedPos === null) {
      setSelectedPos(pos);
      playGameSound('click', soundEnabled);
      return;
    }
    if (selectedPos === pos) {
      setSelectedPos(null);
      return;
    }
    swapPositions(selectedPos, pos);
  };

  return (
    <div className="space-y-6">
      {/* Kontrol Tingkat Kesulitan & Gambar */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1">Tingkat:</span>
          <button
            type="button"
            onClick={() => resetBoard(2)}
            aria-pressed={gridSize === 2}
            className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              gridSize === 2
                ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Sederhana (2×2)
          </button>
          <button
            type="button"
            onClick={() => resetBoard(3)}
            aria-pressed={gridSize === 3}
            className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              gridSize === 3
                ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Menengah (3×3)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold tabular-nums">
          <span className="text-[#1E3A5F]">Langkah: {moves}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-[#047857]">
            Tepat: {correctTilesCount}/{totalTiles}
          </span>
          <button
            type="button"
            onClick={() => resetBoard(gridSize)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mulai Ulang</span>
          </button>
        </div>
      </div>

      {/* Pilihan Gambar Puzzle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Pilih Gambar:</span>
          {PUZZLE_IMAGES.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => resetBoard(gridSize, idx)}
              aria-pressed={selectedImageIdx === idx}
              className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedImageIdx === idx
                  ? 'bg-[#FFEBF0] border-[#FBCFE8] text-[#9D174D]'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {img.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowPreview((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer whitespace-nowrap"
        >
          {showPreview ? (
            <>
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sembunyikan Panduan</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lihat Gambar Utuh</span>
            </>
          )}
        </button>
      </div>

      {/* Pesan Kemenangan */}
      {isSolved && (
        <div
          role="status"
          className="rounded-3xl bg-[#E8F8EF] border border-[#A7F3D0] p-6 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div className="flex items-center gap-4">
            <CharacterAvatar character={guide} size="md" />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#047857] inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Puzzle Sahabat Selesai!</span>
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E3A5F]">
                Hebat! Kamu berhasil menyusun gambar dalam {moves} langkah!
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {gridSize === 2 && (
              <button
                type="button"
                onClick={() => resetBoard(3)}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#DB2777] hover:bg-[#BE185D] text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                Coba Level Menengah (3×3)
              </button>
            )}
            <button
              type="button"
              onClick={() => resetBoard(gridSize)}
              className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-[#A7F3D0] text-[#065F46] text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Main Lagi
            </button>
          </div>
        </div>
      )}

      {/* Papan Puzzle + Pratinjau Panduan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-3xl bg-white border border-[#FBCFE8] p-4 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600">
            <strong className="font-semibold text-[#1E3A5F]">Cara menyusun: </strong>
            Klik satu potongan lalu klik potongan lain untuk menukar posisinya (atau geser
            potongan ke posisi tujuan).
          </p>

          <div
            className={`w-full max-w-[520px] mx-auto aspect-[4/3] grid gap-1.5 p-2 rounded-2xl bg-[#FFFDF7] border border-slate-200 ${
              gridSize === 2 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {tiles.map((tileId, pos) => {
              const sourceRow = Math.floor(tileId / gridSize);
              const sourceCol = tileId % gridSize;
              const bgPosX = (sourceCol / (gridSize - 1)) * 100;
              const bgPosY = (sourceRow / (gridSize - 1)) * 100;
              const isSelected = selectedPos === pos;
              const isCorrectSpot = tileId === pos;

              return (
                <button
                  key={`slot-${pos}`}
                  type="button"
                  draggable={!isSolved}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', String(pos));
                    setSelectedPos(pos);
                  }}
                  onDragOver={(e) => {
                    if (!isSolved) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const fromPos = Number(e.dataTransfer.getData('text/plain'));
                    if (!Number.isNaN(fromPos)) {
                      swapPositions(fromPos, pos);
                    }
                  }}
                  onClick={() => handleTileClick(pos)}
                  aria-label={`Potongan puzzle posisi ${pos + 1}, bagian gambar ${tileId + 1}`}
                  aria-pressed={isSelected}
                  style={{
                    backgroundImage: `url(${currentImage.imageSrc})`,
                    backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                    backgroundPosition: `${bgPosX}% ${bgPosY}%`,
                  }}
                  className={`relative w-full h-full rounded-xl overflow-hidden transition-transform duration-150 focus:outline-none ${
                    isSolved
                      ? 'ring-2 ring-[#059669] cursor-default'
                      : isSelected
                      ? 'ring-4 ring-[#DB2777] scale-[0.97] z-10 cursor-pointer'
                      : 'ring-1 ring-slate-300/90 hover:ring-2 hover:ring-[#2563EB] cursor-pointer'
                  }`}
                >
                  {/* Nomor kecil di sudut untuk membantu aksesibilitas */}
                  {!isSolved && (
                    <span
                      className={`absolute top-1.5 left-1.5 w-6 h-6 rounded-lg text-[11px] font-bold tabular-nums flex items-center justify-center ${
                        isCorrectSpot
                          ? 'bg-[#059669]/90 text-white'
                          : 'bg-slate-900/65 text-white'
                      }`}
                    >
                      {tileId + 1}
                    </span>
                  )}
                  {isSolved && pos === 0 && (
                    <span className="sr-only">Puzzle selesai</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kolom Panduan Gambar Utuh */}
        <div className="lg:col-span-4 space-y-4">
          {showPreview && (
            <div className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1E3A5F]">
                  Gambar Panduan Utuh
                </span>
                {isSolved && (
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                )}
              </div>
              <img
                src={currentImage.imageSrc}
                alt={currentImage.title}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 space-y-1">
                <p className="font-display text-sm font-bold text-[#1E3A5F]">
                  {currentImage.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentImage.subtitle}
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onBackToMenu}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#1E3A5F] transition-colors cursor-pointer"
          >
            <span>Pilih Permainan Lain</span>
          </button>
        </div>
      </div>
    </div>
  );
}
