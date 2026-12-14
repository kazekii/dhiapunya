import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HandHeart,
  HeartHandshake,
  Home,
  Leaf,
  Lock,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AppreciationWallSection } from '../components/actions/AppreciationWallSection';
import { KindnessJournalSection } from '../components/actions/KindnessJournalSection';
import { CharacterAvatar } from '../components/common/CharacterAvatar';
import { CHARACTER_MAP } from '../data/characters';
import {
  ACTION_HERO,
  BadgeDomainId,
  JournalEntry,
  KINDNESS_CHALLENGES,
  LocalActionState,
  WEEKLY_MISSIONS,
  WeeklyMission,
  computeBadgesProgress,
  loadLocalActionState,
  saveLocalActionState,
} from '../data/actionData';
import { TONE_STYLES } from '../data/navigation';
import { CharacterId, PastelTone, SectionId } from '../types';
import { playGameSound } from '../utils/gameAudio';

interface ActionPageProps {
  onNavigate: (sectionId: SectionId) => void;
}

type ChallengeFilter = 'semua' | 'belum' | 'sudah';

interface AppreciationBanner {
  title: string;
  message: string;
  guideId: CharacterId;
  tone: PastelTone;
}

function BadgeIcon({
  domain,
  className = 'w-6 h-6',
}: {
  domain: BadgeDomainId;
  className?: string;
}) {
  switch (domain) {
    case 'peduli':
      return <HandHeart className={className} aria-hidden="true" />;
    case 'toleransi':
      return <Users className={className} aria-hidden="true" />;
    case 'antibullying':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'kebersihan':
      return <Leaf className={className} aria-hidden="true" />;
    case 'inspiratif':
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

function MissionThumbnail({
  mission,
  wide,
}: {
  mission: WeeklyMission;
  wide: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const tone = TONE_STYLES[mission.tone];

  return (
    <div
      className={`relative w-full overflow-hidden ${
        wide ? 'aspect-[16/10]' : 'aspect-[4/3]'
      } ${tone.surface}`}
    >
      {!imgError ? (
        <img
          src={mission.imageSrc}
          alt={mission.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          role="img"
          aria-label={mission.imageAlt}
        >
          <BadgeIcon domain={mission.domain} className="w-8 h-8 text-[#1E3A5F] mb-2" />
          <p className="font-display text-sm font-bold text-[#1E3A5F]">{mission.title}</p>
        </div>
      )}
    </div>
  );
}

export function ActionPage({ onNavigate }: ActionPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [initialLoad] = useState(() => loadLocalActionState());
  const [actionState, setActionState] = useState<LocalActionState>(initialLoad.state);
  const [storageAvailable] = useState<boolean>(initialLoad.storageAvailable);
  const [challengeFilter, setChallengeFilter] = useState<ChallengeFilter>('semua');
  const [banner, setBanner] = useState<AppreciationBanner | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const persistActionState = (updater: (prev: LocalActionState) => LocalActionState) => {
    setActionState((prev) => {
      const next = updater(prev);
      saveLocalActionState(next);
      return next;
    });
  };

  const handleToggleChallenge = (challengeId: string) => {
    const challenge = KINDNESS_CHALLENGES.find((item) => item.id === challengeId);
    if (!challenge) return;

    const alreadyDone = actionState.completedChallenges.includes(challengeId);
    persistActionState((prev) => ({
      ...prev,
      completedChallenges: alreadyDone
        ? prev.completedChallenges.filter((id) => id !== challengeId)
        : [...prev.completedChallenges, challengeId],
    }));

    if (!alreadyDone) {
      playGameSound('correct', true);
      setBanner({
        title: `Aksi Selesai: ${challenge.title}`,
        message: challenge.appreciationMessage,
        guideId: challenge.guideId,
        tone: challenge.tone,
      });
    } else {
      playGameSound('click', true);
    }
  };

  const handleToggleMission = (mission: WeeklyMission) => {
    const alreadyDone = actionState.completedMissions.includes(mission.id);
    persistActionState((prev) => ({
      ...prev,
      completedMissions: alreadyDone
        ? prev.completedMissions.filter((id) => id !== mission.id)
        : [...prev.completedMissions, mission.id],
    }));

    if (!alreadyDone) {
      playGameSound('win', true);
      setBanner({
        title: `Selamat! ${mission.title} Tercapai!`,
        message: `${CHARACTER_MAP[mission.guideId].name} bangga padamu! Kamu telah menyelesaikan "${mission.subtitle}" dan semakin dekat meraih semua Lencana Sahabat.`,
        guideId: mission.guideId,
        tone: mission.tone,
      });
    } else {
      playGameSound('click', true);
    }
  };

  const handleAddJournalEntry = (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    const newEntry: JournalEntry = {
      ...entry,
      id: `journal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: Date.now(),
    };
    persistActionState((prev) => ({
      ...prev,
      journalEntries: [newEntry, ...prev.journalEntries],
    }));
    playGameSound('correct', true);
  };

  const handleDeleteJournalEntry = (id: string) => {
    persistActionState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((entry) => entry.id !== id),
    }));
    playGameSound('click', true);
  };

  const handleAddAppreciationNote = (message: string, tone: PastelTone) => {
    const newNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      message,
      tone,
      authorLabel: 'Pesan Pribadimu',
      isPersonal: true,
    };
    persistActionState((prev) => ({
      ...prev,
      personalNotes: [newNote, ...prev.personalNotes],
    }));
    playGameSound('correct', true);
  };

  const handleDeleteAppreciationNote = (id: string) => {
    persistActionState((prev) => ({
      ...prev,
      personalNotes: prev.personalNotes.filter((note) => note.id !== id),
    }));
    playGameSound('click', true);
  };

  const badgesProgress = computeBadgesProgress(actionState);
  const unlockedBadgesCount = badgesProgress.filter((item) => item.unlocked).length;
  const completedChallengesCount = actionState.completedChallenges.length;
  const completedMissionsCount = actionState.completedMissions.length;
  const challengePercent = Math.round(
    (completedChallengesCount / KINDNESS_CHALLENGES.length) * 100
  );

  const filteredChallenges = KINDNESS_CHALLENGES.filter((item) => {
    const isDone = actionState.completedChallenges.includes(item.id);
    if (challengeFilter === 'sudah') return isDone;
    if (challengeFilter === 'belum') return !isDone;
    return true;
  });

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 },
        transition: { duration: 0.36, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div className="space-y-16 sm:space-y-20 pb-10">
      {/* A. TAMPILAN UTAMA (HERO AKSI SAHABAT) */}
      <section aria-labelledby="aksi-sahabat-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#047857]">{ACTION_HERO.kicker}</p>
              <h1
                id="aksi-sahabat-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                {ACTION_HERO.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#1D4ED8]">
                {ACTION_HERO.slogan}
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {ACTION_HERO.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  const el = document.getElementById('tantangan-kebaikan');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                <span>Mulai Tantangan Hari Ini</span>
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('jurnal-kebaikan');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#E8F8EF] text-[#1E3A5F] border border-slate-200 hover:border-[#A7F3D0] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Tulis Jurnal Kebaikan</span>
              </button>
            </div>

            <p className="text-xs text-slate-500 tabular-nums">
              <strong className="text-slate-700">
                {completedChallengesCount}/{KINDNESS_CHALLENGES.length}
              </strong>{' '}
              tantangan dilakukan ·{' '}
              <strong className="text-slate-700">
                {completedMissionsCount}/{WEEKLY_MISSIONS.length}
              </strong>{' '}
              misi selesai ·{' '}
              <strong className="text-slate-700">
                {unlockedBadgesCount}/{badgesProgress.length}
              </strong>{' '}
              lencana diraih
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
              className="w-full rounded-3xl overflow-hidden border border-[#A7F3D0] bg-[#E8F8EF] flex flex-col"
            >
              <div className="relative flex-1 min-h-[250px] sm:min-h-[330px]">
                {!heroImgError ? (
                  <img
                    src={ACTION_HERO.imageSrc}
                    alt={ACTION_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <HeartHandshake
                      className="w-9 h-9 text-[#047857] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Aksi Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {ACTION_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {ACTION_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NOTIFIKASI APRESIASI POSITIF SAAT MENYELESAIKAN TANTANGAN / MISI */}
      <AnimatePresence>
        {banner && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={`rounded-3xl border p-5 sm:p-6 flex items-start justify-between gap-4 ${
              TONE_STYLES[banner.tone].surface
            } ${TONE_STYLES[banner.tone].border}`}
          >
            <div className="flex items-start gap-3.5">
              <CharacterAvatar character={CHARACTER_MAP[banner.guideId]} size="sm" />
              <div className="space-y-1">
                <p
                  className={`font-display text-base sm:text-lg font-bold text-[#1E3A5F]`}
                >
                  {banner.title}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{banner.message}&rdquo; —{' '}
                  <strong className="font-semibold text-[#1E3A5F]">
                    {CHARACTER_MAP[banner.guideId].name}
                  </strong>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBanner(null)}
              aria-label="Tutup pesan apresiasi"
              className="p-2 rounded-xl bg-white/80 hover:bg-white border border-slate-200/80 text-slate-600 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* B. TANTANGAN KEBAIKAN HARI INI (15 TANTANGAN) */}
      <motion.section
        id="tantangan-kebaikan"
        aria-labelledby="tantangan-kebaikan-heading"
        className="scroll-mt-24 space-y-7"
        {...revealProps}
      >
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-semibold text-[#047857]">
                15 Aksi Positif Sederhana
              </p>
              <h2
                id="tantangan-kebaikan-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
              >
                Tantangan Kebaikan Hari Ini
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Pilih kebaikan yang sudah kamu lakukan hari ini lalu tekan tombol{' '}
                <strong>&ldquo;Saya Melakukannya&rdquo;</strong> untuk menerima apresiasi
                dan menambah progres lencanamu.
              </p>
            </div>

            {/* Filter Interaktif Status Tantangan */}
            <div
              role="group"
              aria-label="Filter tantangan kebaikan"
              className="flex flex-wrap items-center gap-2 shrink-0"
            >
              <button
                type="button"
                onClick={() => setChallengeFilter('semua')}
                aria-pressed={challengeFilter === 'semua'}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  challengeFilter === 'semua'
                    ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Semua ({KINDNESS_CHALLENGES.length})
              </button>
              <button
                type="button"
                onClick={() => setChallengeFilter('belum')}
                aria-pressed={challengeFilter === 'belum'}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  challengeFilter === 'belum'
                    ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Belum ({KINDNESS_CHALLENGES.length - completedChallengesCount})
              </button>
              <button
                type="button"
                onClick={() => setChallengeFilter('sudah')}
                aria-pressed={challengeFilter === 'sudah'}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  challengeFilter === 'sudah'
                    ? 'bg-[#059669] border-[#059669] text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Sudah ({completedChallengesCount})
              </button>
            </div>
          </div>

          {/* Bilah Progres Harian */}
          <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-[#1E3A5F]">
                Progres Tantangan Kebaikanmu
              </span>
              <span className="font-semibold text-[#047857] tabular-nums">
                {completedChallengesCount} dari {KINDNESS_CHALLENGES.length} aksi (
                {challengePercent}%)
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={completedChallengesCount}
              aria-valuemin={0}
              aria-valuemax={KINDNESS_CHALLENGES.length}
              aria-label="Progres tantangan kebaikan hari ini"
              className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden"
            >
              <div
                className="h-full rounded-full bg-[#059669] transition-all duration-300"
                style={{ width: `${challengePercent}%` }}
              />
            </div>
          </div>
        </div>

        {filteredChallenges.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-600">
            {challengeFilter === 'sudah'
              ? 'Belum ada tantangan yang ditandai selesai. Yuk pilih satu kebaikan kecil untuk dimulai!'
              : 'Luar biasa! Kamu sudah menyelesaikan seluruh 15 Tantangan Kebaikan Hari Ini!'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredChallenges.map((challenge) => {
              const isDone = actionState.completedChallenges.includes(challenge.id);
              const tone = TONE_STYLES[challenge.tone];
              const guide = CHARACTER_MAP[challenge.guideId];

              return (
                <motion.article
                  key={challenge.id}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.16 }}
                  className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
                    isDone
                      ? 'bg-[#E8F8EF] border-[#A7F3D0]'
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-semibold tabular-nums ${
                          isDone ? 'text-[#047857]' : tone.ink
                        }`}
                      >
                        Aksi {String(challenge.order).padStart(2, '0')} ·{' '}
                        {challenge.domainLabel}
                      </span>
                      <CharacterAvatar character={guide} size="xs" />
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#1E3A5F] leading-snug">
                      {challenge.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {challenge.tip}
                    </p>

                    {isDone && (
                      <p className="text-xs font-medium text-[#047857] leading-relaxed pt-1">
                        &ldquo;{challenge.appreciationMessage}&rdquo;
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleChallenge(challenge.id)}
                    aria-pressed={isDone}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                      isDone
                        ? 'bg-[#059669] hover:bg-[#047857] text-white'
                        : 'bg-[#FFFDF7] hover:bg-[#1E3A5F] text-[#1E3A5F] hover:text-white border border-slate-300 hover:border-[#1E3A5F]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{isDone ? 'Sudah Dilakukan' : 'Saya Melakukannya'}</span>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </motion.section>

      {/* C. MISI SAHABAT MINGGU INI (5 MISI SEKOLAH RAMAH ANAK) */}
      <motion.section
        id="misi-minggu-ini"
        aria-labelledby="misi-minggu-heading"
        className="scroll-mt-24 space-y-7"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Misi Sekolah Ramah Anak
            </p>
            <h2
              id="misi-minggu-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Misi Sahabat Minggu Ini
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Lima misi utama untuk melatih kebiasaan positif sepanjang minggu.
              Menyelesaikan setiap misi langsung membuka Lencana Sahabat yang sesuai!
            </p>
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
            Misi tercapai:{' '}
            <strong className="text-[#1E3A5F]">
              {completedMissionsCount}/{WEEKLY_MISSIONS.length}
            </strong>
          </p>
        </div>

        {/* Grid 6 kolom di desktop: 3 kartu baris pertama (col-span-2) + 2 kartu baris kedua (col-span-3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {WEEKLY_MISSIONS.map((mission) => {
            const isDone = actionState.completedMissions.includes(mission.id);
            const tone = TONE_STYLES[mission.tone];
            const guide = CHARACTER_MAP[mission.guideId];
            const isSecondRow = mission.order >= 4;

            return (
              <motion.article
                key={mission.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-3xl border overflow-hidden flex flex-col justify-between transition-colors ${
                  isSecondRow ? 'lg:col-span-3' : 'lg:col-span-2'
                } ${
                  isDone
                    ? 'bg-[#E8F8EF] border-[#A7F3D0]'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <MissionThumbnail mission={mission} wide={isSecondRow} />

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          isDone ? 'text-[#047857]' : tone.ink
                        }`}
                      >
                        Misi 0{mission.order} · {isDone ? 'Selesai' : 'Aktif Minggu Ini'}
                      </span>
                      <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
                        <span>{guide.name}</span>
                        <CharacterAvatar character={guide} size="xs" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold text-[#1E3A5F]">
                        {mission.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600">
                        {mission.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {mission.description}
                    </p>

                    <p className="text-xs text-slate-600 pt-2 border-t border-slate-900/5 leading-relaxed">
                      <strong className="font-semibold text-[#1E3A5F]">Tips: </strong>
                      {mission.actionIdea}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => handleToggleMission(mission)}
                    aria-pressed={isDone}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                      isDone
                        ? 'bg-[#059669] hover:bg-[#047857] text-white'
                        : tone.button
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{isDone ? 'Misi Telah Selesai!' : 'Tandai Misi Selesai'}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* D. JURNAL KEBAIKAN */}
      <motion.div {...revealProps}>
        <KindnessJournalSection
          entries={actionState.journalEntries}
          storageAvailable={storageAvailable}
          onAddEntry={handleAddJournalEntry}
          onDeleteEntry={handleDeleteJournalEntry}
        />
      </motion.div>

      {/* E. DINDING APRESIASI */}
      <motion.div {...revealProps}>
        <AppreciationWallSection
          personalNotes={actionState.personalNotes}
          onAddNote={handleAddAppreciationNote}
          onDeleteNote={handleDeleteAppreciationNote}
        />
      </motion.div>

      {/* F. LENCANA SAHABAT (5 PENGHARGAAN VIRTUAL) */}
      <motion.section
        id="lencana-sahabat"
        aria-labelledby="lencana-sahabat-heading"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 p-6 sm:p-9 space-y-7"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-sm font-semibold text-[#6D28D9] inline-flex items-center gap-1.5">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Penghargaan Virtual Pribadi</span>
            </p>
            <h2
              id="lencana-sahabat-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Lencana Sahabat
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Kumpulkan kelima Lencana Sahabat dengan menyelesaikan tantangan kebaikan,
              misi mingguan, menulis jurnal, atau berbagi pesan positif.
            </p>
          </div>

          <p className="text-sm font-semibold text-[#1E3A5F] tabular-nums">
            Perolehan:{' '}
            <span className="text-[#047857]">
              {unlockedBadgesCount} / {badgesProgress.length} Lencana
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {badgesProgress.map((item) => {
            const tone = TONE_STYLES[item.badge.tone];
            const guide = CHARACTER_MAP[item.badge.guideId];

            return (
              <motion.article
                key={item.badge.id}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.16 }}
                className={`rounded-3xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  item.unlocked
                    ? `${tone.surface} ${tone.border}`
                    : 'bg-[#FFFDF7] border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                        item.unlocked
                          ? `bg-white ${tone.border} ${tone.ink}`
                          : 'bg-slate-100 border-slate-200 text-slate-400'
                      }`}
                    >
                      <BadgeIcon domain={item.badge.id} className="w-6 h-6" />
                    </span>

                    <CharacterAvatar character={guide} size="xs" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-[#1E3A5F]">
                      {item.badge.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.badge.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-900/5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    {item.unlocked ? (
                      <span className="inline-flex items-center gap-1 text-[#047857]">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Diraih</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Lock className="w-3 h-3" aria-hidden="true" />
                        <span>Dalam Progres</span>
                      </span>
                    )}
                    <span className="tabular-nums text-slate-700">{item.percent}%</span>
                  </div>

                  <div
                    role="progressbar"
                    aria-valuenow={item.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Progres lencana ${item.badge.title}`}
                    className="w-full h-2 rounded-full bg-white/80 border border-slate-200/70 overflow-hidden"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.unlocked ? 'bg-[#059669]' : 'bg-[#2563EB]'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-600 leading-snug">
                    {item.statusNote}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* NAVIGASI LANJUTAN */}
      <motion.section
        aria-labelledby="lanjut-aksi-heading"
        className="rounded-3xl bg-[#FFF8DB] border border-[#FDE68A] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        {...revealProps}
      >
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-semibold text-[#92400E]">Terus Tebarkan Kebaikan</p>
          <h2
            id="lanjut-aksi-heading"
            className="font-display text-2xl font-bold text-[#1E3A5F]"
          >
            Setiap kebaikan kecilmu menjadikan SMP tempat paling nyaman!
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Ingin menguji pemahamanmu lagi atau membaca ulang materi? Lanjutkan ke Kuis
            Ceria atau Ruang Belajar kapan saja.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('inspirasi')}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Pojok Inspirasi</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('kuis')}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            <span>Kuis Ceria</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('belajar')}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Ruang Belajar</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Beranda</span>
          </button>
        </div>
      </motion.section>
    </div>
  );
}
