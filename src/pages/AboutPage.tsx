import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  HandHelping,
  HeartHandshake,
  MessageSquareHeart,
  Scale,
  School,
  ShieldBan,
  ShieldCheck,
  Sparkles,
  Sprout,
  Umbrella,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ABOUT_CLOSING_CTA,
  ABOUT_DEFINITION,
  ABOUT_GOALS,
  ABOUT_HERO,
  ABOUT_PRINCIPLES,
  ABOUT_STUDENT_ROLES,
  AboutGoalIconName,
  AboutPrincipleIconName,
} from '../data/aboutContent';
import { CHARACTER_MAP } from '../data/characters';
import { TONE_STYLES } from '../data/navigation';
import { CharacterId, LocalProgress, SectionId } from '../types';
import { CharacterAvatar } from '../components/common/CharacterAvatar';

interface AboutPageProps {
  progress: LocalProgress;
  onNavigate: (sectionId: SectionId) => void;
  onSelectCompanion: (characterId: CharacterId) => void;
}

const GOAL_ICONS: Record<AboutGoalIconName, typeof ShieldCheck> = {
  'shield-check': ShieldCheck,
  'shield-ban': ShieldBan,
  'heart-handshake': HeartHandshake,
  users: Users,
  sparkles: Sparkles,
};

const PRINCIPLE_ICONS: Record<AboutPrincipleIconName, typeof Scale> = {
  scale: Scale,
  compass: Compass,
  sprout: Sprout,
  'message-square-heart': MessageSquareHeart,
  umbrella: Umbrella,
  'hand-helping': HandHelping,
};

export function AboutPage({
  progress,
  onNavigate,
  onSelectCompanion,
}: AboutPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [heroImgError, setHeroImgError] = useState(false);
  const [defImgError, setDefImgError] = useState(false);
  const [committedRoles, setCommittedRoles] = useState<CharacterId[]>([]);

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as const },
      };

  const toggleRoleCommitment = (characterId: CharacterId) => {
    setCommittedRoles((prev) =>
      prev.includes(characterId)
        ? prev.filter((id) => id !== characterId)
        : [...prev, characterId]
    );
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-10">
      {/* A. BAGIAN PEMBUKA (HERO SECTION) */}
      <section aria-labelledby="tentang-hero-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#047857]">
              {ABOUT_HERO.kicker}
            </p>
            <h1
              id="tentang-hero-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
            >
              {ABOUT_HERO.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {ABOUT_HERO.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  const target = document.getElementById('apa-itu-sra-tentang');
                  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Mulai Mengenal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onNavigate('belajar')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#EBF4FF] text-[#1E3A5F] border border-slate-200 hover:border-[#BFDBFE] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Ke Ruang Belajar</span>
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="w-full rounded-3xl overflow-hidden border border-[#A7F3D0] bg-[#E8F8EF] flex flex-col"
            >
              <div className="relative flex-1 min-h-[250px] sm:min-h-[330px]">
                {!heroImgError ? (
                  <img
                    src={ABOUT_HERO.imageSrc}
                    alt={ABOUT_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E8F8EF] via-[#FFF8DB] to-[#FFEBF0]">
                    <School className="w-8 h-8 text-[#047857] mb-2" aria-hidden="true" />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Sahabat Sekolah SMP
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {ABOUT_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {ABOUT_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. PENGERTIAN SEKOLAH RAMAH ANAK */}
      <motion.section
        id="apa-itu-sra-tentang"
        aria-labelledby="pengertian-sra-heading"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#BFDBFE] bg-[#EBF4FF]">
            {!defImgError ? (
              <img
                src={ABOUT_DEFINITION.imageSrc}
                alt={ABOUT_DEFINITION.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setDefImgError(true)}
                className="w-full aspect-[4/3] object-cover"
              />
            ) : (
              <div className="w-full aspect-[4/3] flex flex-col items-center justify-center p-6 text-center">
                <School className="w-8 h-8 text-[#1D4ED8] mb-2" aria-hidden="true" />
                <p className="font-display text-base font-bold text-[#1E3A5F]">
                  Suasana Sekolah Menyenangkan
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Aman, bersih, sehat, inklusif, dan penuh keakraban.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                {ABOUT_DEFINITION.kicker}
              </p>
              <h2
                id="pengertian-sra-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
              >
                {ABOUT_DEFINITION.title}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {ABOUT_DEFINITION.explanation}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#047857]">
              {ABOUT_DEFINITION.highlights.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* C. TUJUAN SEKOLAH RAMAH ANAK (5 KARTU) */}
      <motion.section
        aria-labelledby="tujuan-sra-heading"
        className="space-y-8"
        {...revealProps}
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#047857]">
            Lima Tujuan Utama
          </p>
          <h2
            id="tujuan-sra-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Tujuan Sekolah Ramah Anak
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Setiap langkah di Sekolah Ramah Anak diarahkan agar seluruh siswa SMP bisa
            belajar, berteman, dan berkembang dengan rasa aman dan bahagia.
          </p>
        </div>

        {/* Grid 6 kolom di desktop: 3 kartu di baris atas (col-span-2), 2 kartu di baris bawah (col-span-3) agar seimbang penuh */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {ABOUT_GOALS.map((goal, index) => {
            const Icon = GOAL_ICONS[goal.iconName];
            const tone = TONE_STYLES[goal.tone];
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <motion.article
                key={goal.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`${spanClass} rounded-3xl bg-white border border-slate-200/80 hover:border-slate-300 p-6 flex flex-col gap-4 transition-colors`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${tone.iconBg}`}
                    aria-hidden="true"
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`font-display text-sm font-bold tabular-nums ${tone.ink}`}>
                    0{goal.order}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#1E3A5F] leading-snug">
                    {goal.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {goal.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* D. PRINSIP SEKOLAH RAMAH ANAK (6 PRINSIP) */}
      <motion.section
        aria-labelledby="prinsip-sra-heading"
        className="space-y-8"
        {...revealProps}
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#6D28D9]">
            Enam Pegangan Utama
          </p>
          <h2
            id="prinsip-sra-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Prinsip yang Membuat Sekolah Lebih Ramah
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Keenam prinsip ini menjadi dasar bagaimana sekolah memperlakukan, melindungi,
            dan melibatkan setiap siswa setiap hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ABOUT_PRINCIPLES.map((principle) => {
            const Icon = PRINCIPLE_ICONS[principle.iconName];
            const tone = TONE_STYLES[principle.tone];

            return (
              <motion.article
                key={principle.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-3xl p-6 border ${tone.surface} ${tone.border} flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 bg-white/90 ${tone.ink}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`font-display text-xs font-bold tabular-nums ${tone.ink}`}>
                      Prinsip 0{principle.order}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-[#1E3A5F] leading-snug">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-700 bg-white/85 rounded-2xl px-4 py-3 leading-relaxed">
                  <strong className="font-semibold text-[#1E3A5F]">Contoh di sekolah: </strong>
                  {principle.example}
                </p>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* E. PERAN SISWA: AKU JUGA BISA MENJADI SAHABAT SEKOLAH! */}
      <motion.section
        aria-labelledby="peran-siswa-heading"
        className="space-y-8"
        {...revealProps}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#BE185D]">
              Peran Siswa SMP · Aksi Sederhana Setiap Hari
            </p>
            <h2
              id="peran-siswa-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
            >
              Aku Juga Bisa Menjadi Sahabat Sekolah!
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Mulai dari hal sederhana, kita bisa menciptakan sekolah yang lebih baik!
              Klik kartu aksi di bawah untuk menandai kebiasaan baik yang siap kamu coba
              minggu ini.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-600 tabular-nums">
            Aksi yang kamu pilih: <strong className="text-[#047857]">{committedRoles.length}/4</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ABOUT_STUDENT_ROLES.map((item) => {
            const char = CHARACTER_MAP[item.characterId];
            const isCommitted = committedRoles.includes(item.characterId);
            const isCompanion = progress.companionId === item.characterId;

            return (
              <motion.article
                key={item.characterId}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-3xl p-5 border flex flex-col justify-between gap-4 transition-colors ${
                  isCommitted
                    ? `${char.theme.surface} ${char.theme.border}`
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <CharacterAvatar character={char} size="card" />

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#1E3A5F]">
                        {char.name}
                      </h3>
                      <span className={`text-xs font-semibold ${char.theme.accent}`}>
                        {char.tagline.split(' ')[1]}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 leading-snug">
                      {item.action}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.example}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-200/70">
                  {isCommitted && (
                    <p className={`text-xs font-medium leading-relaxed ${char.theme.accentText}`}>
                      {item.encouragement}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleRoleCommitment(item.characterId)}
                    aria-pressed={isCommitted}
                    className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                      isCommitted
                        ? `${char.theme.buttonBg} ${char.theme.buttonHover} text-white`
                        : 'bg-[#FFFDF7] border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {isCommitted ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Siap Aku Lakukan!</span>
                      </>
                    ) : (
                      <span>Tandai Aksi Ini</span>
                    )}
                  </button>

                  {!isCompanion && (
                    <button
                      type="button"
                      onClick={() => onSelectCompanion(item.characterId)}
                      className="w-full text-center text-xs font-medium text-slate-500 hover:text-[#1E3A5F] py-1 transition-colors cursor-pointer"
                    >
                      Jadikan {char.name} pendampingku
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[#FFF8DB] border border-[#FDE68A] px-6 py-4 text-center">
          <p className="font-display text-base sm:text-lg font-bold text-[#1E3A5F]">
            “Mulai dari hal sederhana, kita bisa menciptakan sekolah yang lebih baik!”
          </p>
        </div>
      </motion.section>

      {/* F. BAGIAN AJAKAN PENUTUP */}
      <motion.section
        aria-labelledby="ajakan-penutup-heading"
        className="rounded-3xl bg-[#1E3A5F] text-white p-8 sm:p-12"
        {...revealProps}
      >
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <p className="text-sm font-semibold text-[#A7F3D0]">
            Sahabat Sekolah · Sekolah Aman, Teman Nyaman!
          </p>
          <h2
            id="ajakan-penutup-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight"
          >
            {ABOUT_CLOSING_CTA.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            {ABOUT_CLOSING_CTA.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.15 }}
              onClick={() => onNavigate('belajar')}
              className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-2xl bg-[#FFF8DB] hover:bg-[#FEF3C7] text-[#1E3A5F] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{ABOUT_CLOSING_CTA.primaryButtonLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.15 }}
              onClick={() => onNavigate('beranda')}
              className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Kembali ke Beranda</span>
            </motion.button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
