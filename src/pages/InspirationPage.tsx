import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  Home,
  Lightbulb,
  Quote,
  RefreshCw,
  Sparkles,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CharacterAvatar } from '../components/common/CharacterAvatar';
import { CHARACTERS, CHARACTER_MAP } from '../data/characters';
import {
  CLOSING_CALL_TO_ACTION,
  CURATED_QUOTES,
  DAILY_INSPIRATION_MESSAGES,
  INSPIRATIONAL_STORIES,
  INSPIRATION_HERO,
  InspirationalStory,
  QUOTE_TOPICS,
  QuoteTopicId,
  REFLECTION_QUESTIONS,
  loadLocalInspirationReflections,
  saveLocalInspirationReflections,
} from '../data/inspirationProfileData';
import { TONE_STYLES } from '../data/navigation';
import { SectionId } from '../types';
import { playGameSound } from '../utils/gameAudio';

interface InspirationPageProps {
  onNavigate: (sectionId: SectionId) => void;
}

function StoryCardImage({ story }: { story: InspirationalStory }) {
  const [imgError, setImgError] = useState(false);
  const tone = TONE_STYLES[story.tone];

  return (
    <div className={`relative w-full aspect-[4/3] overflow-hidden ${tone.surface}`}>
      {!imgError ? (
        <img
          src={story.imageSrc}
          alt={story.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          role="img"
          aria-label={story.imageAlt}
        >
          <BookOpen className="w-8 h-8 text-[#1E3A5F] mb-2" aria-hidden="true" />
          <p className="font-display text-sm font-bold text-[#1E3A5F]">{story.title}</p>
        </div>
      )}
    </div>
  );
}

export function InspirationPage({ onNavigate }: InspirationPageProps) {
  const shouldReduceMotion = useReducedMotion();

  // Pesan Hari Ini: acak saat halaman dimuat ulang dan bisa diganti lewat tombol "Inspirasi Lainnya"
  const [dailyIndex, setDailyIndex] = useState<number>(() =>
    Math.floor(Math.random() * DAILY_INSPIRATION_MESSAGES.length)
  );
  const [selectedTopic, setSelectedTopic] = useState<'semua' | QuoteTopicId>('semua');
  const [expandedStoryId, setExpandedStoryId] = useState<string | null>(
    INSPIRATIONAL_STORIES[0].id
  );
  const [reflections, setReflections] = useState<Record<string, string>>(() =>
    loadLocalInspirationReflections()
  );
  const [drafts, setDrafts] = useState<Record<string, string>>(() =>
    loadLocalInspirationReflections()
  );
  const [savedReflectionId, setSavedReflectionId] = useState<string | null>(null);
  const [pledgeAccepted, setPledgeAccepted] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const currentDaily = DAILY_INSPIRATION_MESSAGES[dailyIndex];
  const dailySpeaker = CHARACTER_MAP[currentDaily.speakerId];
  const dailyTone = TONE_STYLES[currentDaily.tone];

  const handleNextInspiration = () => {
    playGameSound('click', true);
    setDailyIndex((prev) => {
      if (DAILY_INSPIRATION_MESSAGES.length <= 1) return 0;
      let next = Math.floor(Math.random() * DAILY_INSPIRATION_MESSAGES.length);
      if (next === prev) {
        next = (prev + 1) % DAILY_INSPIRATION_MESSAGES.length;
      }
      return next;
    });
  };

  const filteredQuotes =
    selectedTopic === 'semua'
      ? CURATED_QUOTES
      : CURATED_QUOTES.filter((item) => item.topicId === selectedTopic);

  const handleSaveReflection = (questionId: string) => {
    const text = (drafts[questionId] ?? '').trim();
    const updated = { ...reflections };
    if (text) {
      updated[questionId] = text.slice(0, 400);
    } else {
      delete updated[questionId];
    }
    setReflections(updated);
    saveLocalInspirationReflections(updated);
    setSavedReflectionId(questionId);
    playGameSound('correct', true);
    window.setTimeout(() => {
      setSavedReflectionId((curr) => (curr === questionId ? null : curr));
    }, 3000);
  };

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
      {/* A. HERO POJOK INSPIRASI */}
      <section aria-labelledby="pojok-inspirasi-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#92400E]">
                {INSPIRATION_HERO.kicker}
              </p>
              <h1
                id="pojok-inspirasi-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                {INSPIRATION_HERO.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#047857]">
                {INSPIRATION_HERO.slogan}
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {INSPIRATION_HERO.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  const el = document.getElementById('pesan-hari-ini');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Baca Pesan Hari Ini</span>
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('cerita-inspiratif');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFF8DB] text-[#1E3A5F] border border-slate-200 hover:border-[#FDE68A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Baca Cerita SMP</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Pesan Hari Ini · 9 kutipan inspiratif · 4 cerita pendek SMP · 4 pertanyaan
              refleksi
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
              className="w-full rounded-3xl overflow-hidden border border-[#FDE68A] bg-[#FFF8DB] flex flex-col"
            >
              <div className="relative flex-1 min-h-[250px] sm:min-h-[330px]">
                {!heroImgError ? (
                  <img
                    src={INSPIRATION_HERO.imageSrc}
                    alt={INSPIRATION_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <Sparkles
                      className="w-9 h-9 text-[#B45309] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Pojok Inspirasi Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {INSPIRATION_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {INSPIRATION_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. PESAN HARI INI (DINAMIS SAAT MUAT ULANG & TOMBOL "INSPIRASI LAINNYA") */}
      <motion.section
        id="pesan-hari-ini"
        aria-labelledby="pesan-hari-ini-heading"
        className={`scroll-mt-24 rounded-3xl border p-6 sm:p-9 transition-colors ${dailyTone.surface} ${dailyTone.border}`}
        {...revealProps}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold">
              <span className={`inline-flex items-center gap-1.5 ${dailyTone.ink}`}>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Pesan Hari Ini</span>
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="text-slate-600">{currentDaily.topic}</span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="text-slate-500 tabular-nums">
                {dailyIndex + 1} / {DAILY_INSPIRATION_MESSAGES.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentDaily.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-3"
              >
                <h2
                  id="pesan-hari-ini-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F] leading-snug"
                >
                  &ldquo;{currentDaily.message}&rdquo;
                </h2>

                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="font-semibold text-[#1E3A5F]">
                    Langkah kecil hari ini:{' '}
                  </strong>
                  {currentDaily.actionHint}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3 pt-1">
              <CharacterAvatar character={dailySpeaker} size="sm" />
              <div>
                <p className="font-display text-sm font-bold text-[#1E3A5F]">
                  {dailySpeaker.name}
                </p>
                <p className="text-xs text-slate-600">{dailySpeaker.tagline}</p>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onClick={handleNextInspiration}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Inspirasi Lainnya</span>
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* C. KATA-KATA INSPIRATIF (6 TOPIK) */}
      <motion.section
        id="kata-inspiratif"
        aria-labelledby="kata-inspiratif-heading"
        className="scroll-mt-24 space-y-7"
        {...revealProps}
      >
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Kutipan Singkat Penguat Hati
              </p>
              <h2
                id="kata-inspiratif-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
              >
                Kata-Kata Inspiratif
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Kumpulan kalimat singkat bertema persahabatan, kepedulian, keberanian,
                toleransi, saling menghargai, dan anti-perundungan.
              </p>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
              Menampilkan <strong className="text-[#1E3A5F]">{filteredQuotes.length}</strong>{' '}
              kutipan
            </p>
          </div>

          {/* Filter Topik Kutipan */}
          <div
            role="group"
            aria-label="Filter topik kata-kata inspiratif"
            className="flex flex-wrap items-center gap-2"
          >
            {QUOTE_TOPICS.map((topic) => {
              const isSelected = selectedTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredQuotes.map((quote) => {
            const speaker = CHARACTER_MAP[quote.speakerId];
            const tone = TONE_STYLES[quote.tone];

            return (
              <motion.article
                key={quote.id}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.16 }}
                className="rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${tone.ink}`}>
                      {quote.topicLabel}
                    </span>
                    <Quote className="w-4 h-4 text-slate-300" aria-hidden="true" />
                  </div>

                  <blockquote className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                    &ldquo;{quote.text}&rdquo;
                  </blockquote>
                </div>

                <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100">
                  <CharacterAvatar character={speaker} size="xs" />
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#1E3A5F]">
                      {speaker.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {speaker.role}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* D. CERITA INSPIRATIF (4 CERITA PENDEK SISWA SMP) */}
      <motion.section
        id="cerita-inspiratif"
        aria-labelledby="cerita-inspiratif-heading"
        className="scroll-mt-24 space-y-7"
        {...revealProps}
      >
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-semibold text-[#047857]">
            Kisah Nyata Sehari-Hari di SMP
          </p>
          <h2
            id="cerita-inspiratif-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Cerita Inspiratif
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Empat cerita pendek tentang membantu teman, berani membela korban perundungan,
            menghargai perbedaan, dan menjaga persahabatan lewat dialog yang tenang.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {INSPIRATIONAL_STORIES.map((story) => {
            const isExpanded = expandedStoryId === story.id;
            const guide = CHARACTER_MAP[story.guideId];
            const tone = TONE_STYLES[story.tone];

            return (
              <article
                key={story.id}
                className="group rounded-3xl bg-white border border-slate-200/80 overflow-hidden flex flex-col"
              >
                <StoryCardImage story={story} />

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${tone.ink}`}>
                      Cerita 0{story.order} · {story.themeLabel} · {story.readTime}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
                      <span>{guide.name}</span>
                      <CharacterAvatar character={guide} size="xs" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-[#1E3A5F] leading-snug">
                      {story.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {story.summary}
                    </p>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3.5 pt-3 border-t border-slate-100"
                      >
                        {story.paragraphs.map((paragraph, idx) => (
                          <p
                            key={`${story.id}-p-${idx}`}
                            className="text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}

                        <div
                          className={`rounded-2xl border p-4 space-y-1 ${tone.surface} ${tone.border}`}
                        >
                          <p className={`text-xs font-semibold ${tone.ink}`}>
                            Pesan Moral dari {guide.name}
                          </p>
                          <p className="text-sm text-slate-800 leading-relaxed">
                            {story.moralLesson}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedStoryId((prev) => (prev === story.id ? null : story.id))
                    }
                    aria-expanded={isExpanded}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-2xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isExpanded
                        ? 'bg-slate-100 hover:bg-slate-200/80 text-[#1E3A5F]'
                        : tone.button
                    }`}
                  >
                    <span>{isExpanded ? 'Tutup Cerita' : 'Baca Cerita Lengkap'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </motion.section>

      {/* E. AYO RENUNGKAN (PERTANYAAN REFLEKTIF SEDERHANA) */}
      <motion.section
        id="ayo-renungkan"
        aria-labelledby="ayo-renungkan-heading"
        className="scroll-mt-24 space-y-7"
        {...revealProps}
      >
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-semibold text-[#6D28D9] inline-flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            <span>Evaluasi Sikap Pribadi</span>
          </p>
          <h2
            id="ayo-renungkan-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Ayo Renungkan
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Luangkan waktu sebentar untuk menjawab pertanyaan reflektif berikut. Catatanmu
            bersifat pribadi dan hanya tersimpan di browser perangkatmu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REFLECTION_QUESTIONS.map((item) => {
            const guide = CHARACTER_MAP[item.guideId];
            const tone = TONE_STYLES[item.tone];
            const draftValue = drafts[item.id] ?? '';
            const savedValue = reflections[item.id] ?? '';
            const isSavedNow = savedReflectionId === item.id;

            return (
              <div
                key={item.id}
                className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${tone.ink}`}>
                      Renungan 0{item.order}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <span>{guide.name}</span>
                      <CharacterAvatar character={guide} size="xs" />
                    </div>
                  </div>

                  <label
                    htmlFor={`renungan-${item.id}`}
                    className="block font-display text-lg font-bold text-[#1E3A5F] leading-snug"
                  >
                    {item.question}
                  </label>

                  <textarea
                    id={`renungan-${item.id}`}
                    rows={3}
                    maxLength={400}
                    value={draftValue}
                    onChange={(e) =>
                      setDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder={item.promptHint}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FFFDF7] text-sm text-slate-800 placeholder:text-slate-400 leading-relaxed focus:border-[#2563EB] focus:bg-white focus:outline-none resize-y"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleSaveReflection(item.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Simpan Renungan</span>
                    </button>

                    {isSavedNow && (
                      <span
                        role="status"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]"
                      >
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Tersimpan lokal</span>
                      </span>
                    )}
                  </div>

                  {savedValue && (
                    <div
                      className={`rounded-2xl border p-3.5 flex items-start gap-2.5 ${tone.surface} ${tone.border}`}
                    >
                      <CharacterAvatar character={guide} size="xs" />
                      <p className="text-xs text-slate-700 leading-relaxed">
                        <strong className="font-semibold text-[#1E3A5F]">
                          {guide.name}:{' '}
                        </strong>
                        {item.encouragingReply}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* F. BAGIAN PENUTUP DAN AJAKAN MENJADI SAHABAT SEKOLAH */}
      <motion.section
        aria-labelledby="penutup-inspirasi-heading"
        className="rounded-3xl bg-[#E8F8EF] border border-[#A7F3D0] p-6 sm:p-10 space-y-6"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-sm font-semibold text-[#047857]">
              {CLOSING_CALL_TO_ACTION.kicker}
            </p>
            <h2
              id="penutup-inspirasi-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F] leading-tight"
            >
              {CLOSING_CALL_TO_ACTION.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {CLOSING_CALL_TO_ACTION.body}
            </p>

            <blockquote className="rounded-2xl bg-white/90 border border-[#A7F3D0] p-4 sm:p-5 font-display text-base sm:text-lg font-bold text-[#1E3A5F] leading-snug">
              &ldquo;{CLOSING_CALL_TO_ACTION.closingQuote}&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setPledgeAccepted(true);
                  playGameSound('win', true);
                }}
                aria-pressed={pledgeAccepted}
                className={`inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  pledgeAccepted
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#059669] hover:bg-[#047857] text-white'
                }`}
              >
                {pledgeAccepted ? (
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {pledgeAccepted
                    ? 'Terima Kasih, Sahabat Sekolah!'
                    : 'Saya Siap Menjadi Sahabat Sekolah'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('profil')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#A7F3D0] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Buka Halaman Profil</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#A7F3D0] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Beranda</span>
              </button>
            </div>

            {pledgeAccepted && (
              <p role="status" className="text-xs sm:text-sm font-semibold text-[#047857]">
                Alya, Raka, Nisa, dan Dito ikut tersenyum bangga! Yuk terus praktikkan
                kebaikan di sekolahmu setiap hari.
              </p>
            )}
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            {CHARACTERS.map((character) => (
              <div
                key={character.id}
                className="rounded-2xl bg-white/95 border border-[#A7F3D0] p-3.5 flex items-center gap-2.5"
              >
                <CharacterAvatar character={character} size="sm" />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#1E3A5F] truncate">
                    {character.name}
                  </p>
                  <p className="text-[11px] text-slate-600 truncate">{character.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
