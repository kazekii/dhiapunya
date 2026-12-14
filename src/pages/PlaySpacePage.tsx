import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  Home,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CharacterAvatar } from '../components/common/CharacterAvatar';
import { PasangkanSikapGame } from '../components/games/PasangkanSikapGame';
import { PilihSikapmuGame } from '../components/games/PilihSikapmuGame';
import { PuzzleSahabatGame } from '../components/games/PuzzleSahabatGame';
import { RodaTantanganGame } from '../components/games/RodaTantanganGame';
import { TebakPerilakuGame } from '../components/games/TebakPerilakuGame';
import { CHARACTERS, CHARACTER_MAP } from '../data/characters';
import {
  GAME_CATALOG,
  GameCatalogItem,
  GameId,
  LocalGamesProgress,
  PLAY_SPACE_HERO,
  loadLocalGamesProgress,
  saveLocalGamesProgress,
} from '../data/gamesData';
import { TONE_STYLES } from '../data/navigation';
import { SectionId } from '../types';

interface PlaySpacePageProps {
  activeGameId: GameId | null;
  onOpenGame: (gameId: GameId) => void;
  onBackToMenu: () => void;
  onNavigate: (sectionId: SectionId) => void;
}

function GameCardThumbnail({
  game,
  wide,
}: {
  game: GameCatalogItem;
  wide: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const tone = TONE_STYLES[game.tone];

  return (
    <div
      className={`relative w-full overflow-hidden ${
        wide ? 'aspect-[16/10]' : 'aspect-[4/3]'
      } ${tone.surface}`}
    >
      {!imgError ? (
        <img
          src={game.imageSrc}
          alt={game.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          role="img"
          aria-label={game.imageAlt}
        >
          <Gamepad2 className="w-8 h-8 text-[#1E3A5F] mb-2" aria-hidden="true" />
          <p className="font-display text-sm font-bold text-[#1E3A5F]">{game.title}</p>
        </div>
      )}
    </div>
  );
}

export function PlaySpacePage({
  activeGameId,
  onOpenGame,
  onBackToMenu,
  onNavigate,
}: PlaySpacePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [gamesProgress, setGamesProgress] = useState<LocalGamesProgress>(() =>
    loadLocalGamesProgress()
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);

  const activeGame = activeGameId
    ? GAME_CATALOG.find((item) => item.id === activeGameId) ?? null
    : null;

  const updateGameRecord = (
    gameId: GameId,
    updater: (
      prev: LocalGamesProgress[GameId]
    ) => NonNullable<LocalGamesProgress[GameId]>
  ) => {
    setGamesProgress((prev) => {
      const next: LocalGamesProgress = {
        ...prev,
        [gameId]: updater(prev[gameId]),
      };
      saveLocalGamesProgress(next);
      return next;
    });
  };

  const handleFinishScore = (gameId: GameId, scorePercent: number) => {
    updateGameRecord(gameId, (prev) => ({
      ...prev,
      completed: true,
      bestScore: Math.max(prev?.bestScore ?? 0, scorePercent),
    }));
  };

  const handleCompletePuzzle = () => {
    updateGameRecord('puzzle-sahabat', (prev) => ({
      ...prev,
      completed: true,
      completedCount: (prev?.completedCount ?? 0) + 1,
    }));
  };

  const handleWheelChallengeCompleted = (totalCompleted: number) => {
    updateGameRecord('roda-tantangan', (prev) => ({
      ...prev,
      completed: true,
      completedCount: Math.max(prev?.completedCount ?? 0, totalCompleted),
    }));
  };

  const completedGamesCount = GAME_CATALOG.filter(
    (game) => gamesProgress[game.id]?.completed
  ).length;

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1] as const },
      };

  // =========================================================================
  // TAMPILAN PERMAINAN AKTIF
  // =========================================================================
  if (activeGame) {
    const activeTone = TONE_STYLES[activeGame.tone];
    const activeGuide = CHARACTER_MAP[activeGame.guideId];
    const activeRecord = gamesProgress[activeGame.id];

    return (
      <div className="space-y-8 pb-12 pt-6 sm:pt-10">
        {/* Baris Navigasi Atas Arena Permainan */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToMenu}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-sm font-semibold text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Ruang Bermain</span>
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

        {/* Pemilih Cepat 5 Permainan */}
        <nav
          aria-label="Pindah permainan cepat"
          className="flex flex-wrap items-center gap-2"
        >
          {GAME_CATALOG.map((item) => {
            const isCurrent = item.id === activeGame.id;
            const isDone = Boolean(gamesProgress[item.id]?.completed);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenGame(item.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>0{item.order}.</span>
                <span>{item.title}</span>
                {isDone && (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      isCurrent ? 'text-[#6EE7B7]' : 'text-[#059669]'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Header Permainan Aktif */}
        <section
          aria-labelledby="judul-permainan-aktif"
          className={`rounded-3xl border p-6 sm:p-7 ${activeTone.surface} ${activeTone.border}`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className={`text-xs sm:text-sm font-semibold ${activeTone.ink}`}>
                Permainan 0{activeGame.order} · Tingkat {activeGame.difficulty} ·{' '}
                {activeGame.modeLabel}
              </p>
              <h1
                id="judul-permainan-aktif"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F] leading-tight"
              >
                {activeGame.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeGame.description}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white/90 border border-white px-4 py-3 shrink-0 self-start md:self-center">
              <CharacterAvatar character={activeGuide} size="sm" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#1E3A5F]">
                  Dipandu {activeGuide.name}
                </p>
                <p className="text-xs text-slate-600">
                  {activeRecord?.bestScore !== undefined
                    ? `Skor terbaikmu: ${activeRecord.bestScore}%`
                    : activeRecord?.completed
                      ? 'Sudah pernah diselesaikan'
                      : activeGuide.role}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Area Interaktif Permainan */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGame.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeGame.id === 'tebak-perilaku' && (
              <TebakPerilakuGame
                soundEnabled={soundEnabled}
                onFinishScore={(score) => handleFinishScore('tebak-perilaku', score)}
                onBackToMenu={onBackToMenu}
              />
            )}
            {activeGame.id === 'pasangkan-sikap' && (
              <PasangkanSikapGame
                soundEnabled={soundEnabled}
                onFinishScore={(score) => handleFinishScore('pasangkan-sikap', score)}
                onBackToMenu={onBackToMenu}
              />
            )}
            {activeGame.id === 'pilih-sikapmu' && (
              <PilihSikapmuGame
                soundEnabled={soundEnabled}
                onFinishScore={(score) => handleFinishScore('pilih-sikapmu', score)}
                onBackToMenu={onBackToMenu}
              />
            )}
            {activeGame.id === 'puzzle-sahabat' && (
              <PuzzleSahabatGame
                soundEnabled={soundEnabled}
                onCompletePuzzle={handleCompletePuzzle}
                onBackToMenu={onBackToMenu}
              />
            )}
            {activeGame.id === 'roda-tantangan' && (
              <RodaTantanganGame
                soundEnabled={soundEnabled}
                onChallengeCompleted={handleWheelChallengeCompleted}
                onBackToMenu={onBackToMenu}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // =========================================================================
  // TAMPILAN UTAMA (HUB RUANG BERMAIN)
  // =========================================================================
  return (
    <div className="space-y-16 sm:space-y-20 pb-10">
      {/* A. TAMPILAN UTAMA (HERO RUANG BERMAIN) */}
      <section aria-labelledby="ruang-bermain-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {PLAY_SPACE_HERO.kicker}
              </p>
              <h1
                id="ruang-bermain-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                {PLAY_SPACE_HERO.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#047857]">
                {PLAY_SPACE_HERO.slogan}
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {PLAY_SPACE_HERO.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  const el = document.getElementById('daftar-permainan');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                <span>Pilih Permainan</span>
              </motion.button>

              <button
                type="button"
                onClick={() => onOpenGame('tebak-perilaku')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#F3ECFF] text-[#1E3A5F] border border-slate-200 hover:border-[#DDD6FE] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Langsung Main 01</span>
              </button>
            </div>

            <p className="text-xs text-slate-500 tabular-nums">
              5 permainan edukasi interaktif ·{' '}
              <strong className="text-slate-700">{completedGamesCount}/5</strong>{' '}
              permainan telah diselesaikan · Langsung main di browser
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
              className="w-full rounded-3xl overflow-hidden border border-[#DDD6FE] bg-[#F3ECFF] flex flex-col"
            >
              <div className="relative flex-1 min-h-[250px] sm:min-h-[330px]">
                {!heroImgError ? (
                  <img
                    src={PLAY_SPACE_HERO.imageSrc}
                    alt={PLAY_SPACE_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <Gamepad2
                      className="w-9 h-9 text-[#6D28D9] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Ruang Bermain Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {PLAY_SPACE_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {PLAY_SPACE_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. DAFTAR LIMA PERMAINAN UTAMA */}
      <motion.section
        id="daftar-permainan"
        aria-labelledby="daftar-permainan-heading"
        className="scroll-mt-24 space-y-8"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">
              Lima Permainan Edukatif
            </p>
            <h2
              id="daftar-permainan-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Pilih Tantangan Favoritmu
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Setiap permainan dapat langsung dimainkan, memberikan umpan balik instan,
              dan bisa diulang kapan saja untuk melatih kepekaanmu.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-pressed={soundEnabled}
            className={`self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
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

        {/* Grid 6 kolom di desktop: 3 kartu baris pertama (col-span-2) + 2 kartu baris kedua (col-span-3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {GAME_CATALOG.map((game) => {
            const tone = TONE_STYLES[game.tone];
            const guide = CHARACTER_MAP[game.guideId];
            const record = gamesProgress[game.id];
            const isSecondRow = game.order >= 4;

            return (
              <motion.article
                key={game.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 overflow-hidden flex flex-col justify-between transition-colors ${
                  isSecondRow ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenGame(game.id)}
                    className="w-full block text-left cursor-pointer focus:outline-none"
                    aria-label={`Mainkan ${game.title}`}
                  >
                    <GameCardThumbnail game={game} wide={isSecondRow} />
                  </button>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-semibold ${tone.ink}`}>
                        Permainan 0{game.order} · {game.difficulty}
                      </span>
                      <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
                        <span>{guide.name}</span>
                        <CharacterAvatar character={guide} size="xs" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#1E3A5F] leading-snug">
                      {game.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {game.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 border-t border-slate-100 pt-3">
                    <span>{game.modeLabel}</span>
                    {record?.bestScore !== undefined ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#047857] tabular-nums">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Skor terbaik: {record.bestScore}%</span>
                      </span>
                    ) : record?.completed ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {game.id === 'roda-tantangan' && record.completedCount
                            ? `${record.completedCount} tantangan selesai`
                            : 'Terselesaikan'}
                        </span>
                      </span>
                    ) : (
                      <span className="text-slate-400">Belum dicoba</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenGame(game.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${tone.button}`}
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Main Sekarang</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* C. BANNER MOTIVASI SAHABAT & NAVIGASI LANJUTAN */}
      <motion.section
        aria-labelledby="ajak-main-heading"
        className="rounded-3xl bg-[#FFF8DB] border border-[#FDE68A] p-6 sm:p-10"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-sm font-semibold text-[#92400E] inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Belajar Ceria Bersama Empat Pemandu</span>
            </p>
            <h2
              id="ajak-main-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F] leading-tight"
            >
              Semakin sering berlatih, semakin siap menjaga sekolah tetap ramah!
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              Setelah bermain, kamu juga bisa memperdalam pemahaman lewat enam modul
              interaktif di Ruang Belajar atau menonton tayangan inspiratif di Ruang Video.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('belajar')}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Buka Ruang Belajar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('video')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Tonton Ruang Video</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            {CHARACTERS.map((character) => (
              <div
                key={character.id}
                className="rounded-2xl bg-white/90 border border-[#FDE68A] p-3.5 flex items-center gap-2.5"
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
        </div>
      </motion.section>
    </div>
  );
}
