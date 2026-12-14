import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  HandHeart,
  Heart,
  MessageCircleHeart,
  RefreshCw,
  Scale,
  School,
  ShieldBan,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CHARACTERS, CHARACTER_MAP, HERO_ILLUSTRATION } from '../data/characters';
import {
  FUN_ACTIVITIES,
  INSPIRATION_QUOTES,
  LEARNING_TOPICS,
  SCHOOL_PILLARS,
  SITE_IDENTITY,
  SRA_INTRO_ILLUSTRATION,
} from '../data/foundationContent';
import { TONE_STYLES } from '../data/navigation';
import {
  CharacterId,
  LearningIconName,
  LocalProgress,
  SectionId,
} from '../types';
import { CharacterAvatar } from '../components/common/CharacterAvatar';

interface HomePageProps {
  progress: LocalProgress;
  onNavigate: (sectionId: SectionId) => void;
  onOpenLearningTopic: (topicId: string) => void;
  onSelectCompanion: (characterId: CharacterId) => void;
}

const LEARNING_ICONS: Record<LearningIconName, typeof School> = {
  school: School,
  'shield-ban': ShieldBan,
  users: Users,
  'hand-heart': HandHeart,
  'message-circle-heart': MessageCircleHeart,
  scale: Scale,
};

const PILLAR_ICONS = {
  shield: ShieldCheck,
  heart: Heart,
  users: Users,
  sparkles: Sparkles,
};

function IllustratedImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  fallbackBg,
  aspectClass = 'aspect-[4/3]',
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
  fallbackBg: string;
  aspectClass?: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden ${aspectClass} ${fallbackBg}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <BookOpen className="w-7 h-7 text-[#1E3A5F] mb-2" aria-hidden="true" />
          <p className="font-display text-base font-bold text-[#1E3A5F]">
            {fallbackTitle}
          </p>
          <p className="text-xs text-slate-600 mt-1 max-w-xs">{fallbackSubtitle}</p>
        </div>
      )}
    </div>
  );
}

export function HomePage({
  progress,
  onNavigate,
  onOpenLearningTopic,
  onSelectCompanion,
}: HomePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [focusedCharacterId, setFocusedCharacterId] = useState<CharacterId>(
    progress.companionId
  );
  const [heroImgError, setHeroImgError] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(() => {
    const dayIndex = new Date().getDate();
    return dayIndex % INSPIRATION_QUOTES.length;
  });

  const focusedCharacter = CHARACTER_MAP[focusedCharacterId];
  const currentQuote = INSPIRATION_QUOTES[quoteIndex];
  const quoteSpeaker = CHARACTER_MAP[currentQuote.speakerId];

  const greetingPrefix = progress.studentName
    ? `Halo, ${progress.studentName}${progress.grade ? ` (Kelas ${progress.grade})` : ''}!`
    : 'Halo, Sobat SMP!';

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
      };

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % INSPIRATION_QUOTES.length);
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-10">
      {/* B. HERO SECTION */}
      <section aria-labelledby="hero-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Kolom Kiri: Judul Besar, Deskripsi, dan 2 Tombol Utama */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3.5">
              <p className="text-sm font-semibold text-[#047857]">
                {greetingPrefix} · {SITE_IDENTITY.theme} · {SITE_IDENTITY.audience}
              </p>
              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                SEKOLAH AMAN, TEMAN NYAMAN!
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Yuk, belajar menjadi sahabat yang baik dan ciptakan lingkungan sekolah yang
                aman, nyaman, serta menyenangkan untuk semua!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onNavigate('belajar')}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Mulai Belajar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onNavigate('tentang')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFF8DB] text-[#1E3A5F] border border-slate-200 hover:border-[#FDE68A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Kenali Sahabat Sekolah</span>
              </motion.button>
            </div>

            {/* Strip mini 4 karakter pemandu beranimasi ringan */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div className="flex items-center -space-x-2">
                {CHARACTERS.map((char, index) => (
                  <motion.button
                    key={char.id}
                    type="button"
                    onClick={() => {
                      setFocusedCharacterId(char.id);
                      const el = document.getElementById('kenali-pemandu');
                      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    title={`Lihat profil ${char.name}`}
                    aria-label={`Lihat profil ${char.name}`}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [0, -3, 0] }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            duration: 2.8,
                            repeat: Infinity,
                            delay: index * 0.35,
                            ease: 'easeInOut',
                          }
                    }
                    className="rounded-full ring-2 ring-[#FFFDF7] transition-transform hover:scale-110 hover:z-10 cursor-pointer"
                  >
                    <CharacterAvatar character={char} size="xs" />
                  </motion.button>
                ))}
              </div>
              <p className="text-xs text-slate-600">
                Dipandu bersama <strong className="text-slate-800">Alya, Raka, Nisa, dan Dito</strong> ·{' '}
                <span className="tabular-nums">{progress.visitedSections.length}/8 ruang dijelajahi</span>
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Ilustrasi 4 Karakter Utama di Lingkungan Sekolah */}
          <div className="lg:col-span-6 flex">
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="w-full rounded-3xl overflow-hidden border border-slate-200/80 bg-[#E8F8EF] flex flex-col"
            >
              <div className="relative flex-1 min-h-[260px] sm:min-h-[340px]">
                {!heroImgError ? (
                  <img
                    src={HERO_ILLUSTRATION.src}
                    alt={HERO_ILLUSTRATION.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E8F8EF] via-[#EBF4FF] to-[#FFF8DB]">
                    <p className="font-display text-xl font-bold text-[#1E3A5F]">
                      Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      Alya, Raka, Nisa, dan Dito berinteraksi ceria di halaman sekolah SMP.
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>
                  <strong className="text-slate-800">Alya, Raka, Nisa, dan Dito</strong> siap menemanimu belajar
                </span>
                <span className="text-[#047857] font-medium">
                  Seragam SMP Indonesia
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* C. PENGENALAN SINGKAT: APA ITU SEKOLAH RAMAH ANAK? */}
      <motion.section
        id="apa-itu-sra"
        aria-labelledby="sra-intro-heading"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Ilustrasi Pendukung */}
          <div className="lg:col-span-5 group rounded-2xl overflow-hidden border border-[#A7F3D0]">
            <IllustratedImage
              src={SRA_INTRO_ILLUSTRATION.src}
              alt={SRA_INTRO_ILLUSTRATION.alt}
              fallbackTitle="Sekolah Ramah Anak"
              fallbackSubtitle="Lingkungan belajar yang aman, hangat, inklusif, dan saling melindungi."
              fallbackBg="bg-[#E8F8EF]"
              aspectClass="aspect-[4/3]"
            />
          </div>

          {/* Penjelasan Singkat & 4 Nilai Inti */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Pengenalan Singkat · Nilai Dasar Sahabat Sekolah
              </p>
              <h2
                id="sra-intro-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
              >
                Apa Itu Sekolah Ramah Anak?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <strong className="font-semibold text-slate-800">Sekolah Ramah Anak</strong> adalah
                lingkungan belajar yang aman, bersih, sehat, bebas dari segala bentuk kekerasan
                dan perundungan, menghargai perbedaan, serta melindungi hak setiap siswa untuk
                tumbuh, berpendapat, dan berkembang dengan gembira.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {SCHOOL_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.iconName];
                const tone = TONE_STYLES[pillar.tone];
                return (
                  <div
                    key={pillar.id}
                    className={`rounded-2xl p-4 border ${tone.surface} ${tone.border} flex items-start gap-3`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tone.iconBg}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <h3 className="font-display text-sm font-bold text-[#1E3A5F]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {pillar.exampleAction}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('tentang')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] transition-colors cursor-pointer"
              >
                <span>Baca selengkapnya di halaman Tentang Kami</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* D. JELAJAHI PEMBELAJARAN (6 KARTU MATERI) */}
      <motion.section
        id="jelajahi-pembelajaran"
        aria-labelledby="pembelajaran-heading"
        className="space-y-8"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">
              Materi Edukasi SMP · 6 Topik Utama
            </p>
            <h2
              id="pembelajaran-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Jelajahi Pembelajaran
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Pilih topik yang ingin kamu pelajari hari ini. Setiap materi disusun ringkas,
              dekat dengan keseharian siswa SMP, dan langsung terhubung ke Ruang Belajar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('belajar')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
          >
            <span>Lihat semua di Ruang Belajar</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LEARNING_TOPICS.map((topic) => {
            const Icon = LEARNING_ICONS[topic.iconName];
            const tone = TONE_STYLES[topic.tone];
            const guide = CHARACTER_MAP[topic.guideId];

            return (
              <motion.article
                key={topic.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${tone.iconBg}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-500">
                        {guide.name}
                      </span>
                      <CharacterAvatar character={guide} size="xs" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className={`text-xs font-semibold tabular-nums ${tone.ink}`}>
                      Materi 0{topic.order}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#1E3A5F]">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenLearningTopic(topic.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${tone.button}`}
                  >
                    <span>Pelajari</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* E. AKTIVITAS MENYENANGKAN (3 KARTU: RUANG VIDEO, RUANG BERMAIN, KUIS CERIA) */}
      <motion.section
        id="aktivitas-menyenangkan"
        aria-labelledby="aktivitas-heading"
        className="space-y-8"
        {...revealProps}
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#6D28D9]">
            Belajar Sambil Seru-Seruan
          </p>
          <h2
            id="aktivitas-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Aktivitas Menyenangkan
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Bukan cuma membaca! Kamu bisa menonton cerita singkat, bermain skenario
            empati, hingga mencoba Kuis Ceria bareng keempat karakter Sahabat Sekolah.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FUN_ACTIVITIES.map((activity) => {
            const guide = CHARACTER_MAP[activity.guideId];
            const tone = TONE_STYLES[activity.tone];

            return (
              <motion.article
                key={activity.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <IllustratedImage
                    src={activity.imageSrc}
                    alt={activity.imageAlt}
                    fallbackTitle={activity.title}
                    fallbackSubtitle={`Dipandu oleh ${guide.name}`}
                    fallbackBg={tone.surface}
                    aspectClass="aspect-[4/3]"
                  />

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <CharacterAvatar character={guide} size="xs" />
                      <span>Dipandu {guide.name}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1E3A5F]">
                      {activity.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {activity.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(activity.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${tone.button}`}
                  >
                    <span>{activity.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* KENALI EMPAT KARAKTER PEMANDU (INTERAKTIF & KONSISTEN) */}
      <motion.section
        id="kenali-pemandu"
        aria-labelledby="karakter-heading"
        className="scroll-mt-24 space-y-7"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#BE185D]">
              Empat Pemandu Sahabat Sekolah
            </p>
            <h2
              id="karakter-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Temui Alya, Raka, Nisa, dan Dito
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Klik salah satu karakter untuk membaca pesannya dan menjadikannya teman
              pendampingmu di Sahabat Sekolah.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Pendamping aktif:{' '}
            <strong className="text-slate-800">{CHARACTER_MAP[progress.companionId].name}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CHARACTERS.map((char) => {
            const isFocused = focusedCharacterId === char.id;
            const isCompanion = progress.companionId === char.id;
            return (
              <motion.button
                key={char.id}
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setFocusedCharacterId(char.id)}
                aria-pressed={isFocused}
                className={`text-left rounded-3xl p-4 border transition-colors cursor-pointer flex flex-col gap-3.5 ${
                  isFocused
                    ? `${char.theme.surface} ${char.theme.border} ring-2 ring-[#1E3A5F]/15`
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <CharacterAvatar character={char} size="card" />
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {char.name}
                    </h3>
                    {isCompanion && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${char.theme.accent}`}
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Pendamping
                      </span>
                    )}
                  </div>
                  <p className={`text-sm font-medium ${char.theme.accentText}`}>
                    {char.tagline}
                  </p>
                  <p className="text-xs text-slate-500">{char.role}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div
          className={`rounded-3xl p-6 sm:p-7 border ${focusedCharacter.theme.surfaceSoft} ${focusedCharacter.theme.border}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2.5">
              <p className={`text-xs font-semibold ${focusedCharacter.theme.accent}`}>
                {focusedCharacter.name} · {focusedCharacter.role}
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {focusedCharacter.personality}
              </p>
              <p className="text-sm italic text-slate-700">
                “{focusedCharacter.quote}”
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2.5 md:items-end">
              <button
                type="button"
                onClick={() => onSelectCompanion(focusedCharacter.id)}
                disabled={progress.companionId === focusedCharacter.id}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-2xl text-sm font-semibold transition-colors whitespace-nowrap ${
                  progress.companionId === focusedCharacter.id
                    ? 'bg-white text-slate-600 border border-slate-200 cursor-default'
                    : `${focusedCharacter.theme.buttonBg} ${focusedCharacter.theme.buttonHover} text-white cursor-pointer`
                }`}
              >
                {progress.companionId === focusedCharacter.id ? (
                  <>
                    <Check className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                    <span>Pendamping Aktif</span>
                  </>
                ) : (
                  <span>Pilih {focusedCharacter.name} Jadi Pendamping</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('aksi')}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-2xl bg-white border border-slate-200 text-slate-700 hover:text-[#1E3A5F] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Lihat Aksi Sahabat</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* F. BAGIAN PESAN POSITIF: PESAN HARI INI */}
      <motion.section
        aria-labelledby="pesan-hari-ini-heading"
        className="rounded-3xl bg-[#FFF8DB] border border-[#FDE68A] p-6 sm:p-10"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#92400E]">
              <span>Pesan Hari Ini</span>
              <span aria-hidden="true">·</span>
              <span>Topik: {currentQuote.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {quoteIndex + 1}/{INSPIRATION_QUOTES.length}
              </span>
            </div>

            <h2
              id="pesan-hari-ini-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Pesan Hari Ini untuk Sahabat Sekolah
            </h2>

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={currentQuote.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white border border-[#FDE68A] p-5 sm:p-6 text-base sm:text-lg font-medium text-slate-800 leading-relaxed"
              >
                “{currentQuote.text}”
                <footer className="mt-3 text-xs sm:text-sm font-semibold text-[#047857]">
                  — {quoteSpeaker.name}, {quoteSpeaker.tagline}
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleNextQuote}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Pesan Lainnya</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('inspirasi')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Buka Pojok Inspirasi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <motion.div
              key={quoteSpeaker.id}
              animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="w-40 sm:w-48"
            >
              <CharacterAvatar character={quoteSpeaker} size="card" />
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
