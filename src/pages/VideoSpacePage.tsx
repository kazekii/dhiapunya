import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ExternalLink,
  Film,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CharacterAvatar } from '../components/common/CharacterAvatar';
import { CHARACTER_MAP } from '../data/characters';
import { TONE_STYLES } from '../data/navigation';
import {
  EducationalVideoItem,
  VIDEO_CATALOG,
  VIDEO_CATEGORIES,
  VIDEO_CATEGORY_MAP,
  VIDEO_EDUCATIONAL_BANNER,
  VIDEO_SPACE_HERO,
  VideoCategoryId,
  getYouTubeThumbnailUrl,
} from '../data/videoLibrary';
import { SectionId } from '../types';

interface VideoSpacePageProps {
  onNavigate: (sectionId: SectionId) => void;
}

function VideoThumbnail({ video }: { video: EducationalVideoItem }) {
  const [ytThumbError, setYtThumbError] = useState(false);
  const [fallbackImgError, setFallbackImgError] = useState(false);
  const category = VIDEO_CATEGORY_MAP[video.categoryId];
  const tone = TONE_STYLES[category.tone];

  useEffect(() => {
    setYtThumbError(false);
    setFallbackImgError(false);
  }, [video.youtubeId]);

  const useYouTubeThumb = Boolean(video.youtubeId && !ytThumbError);

  return (
    <div className={`relative w-full aspect-video overflow-hidden ${tone.surface}`}>
      {useYouTubeThumb ? (
        <img
          src={getYouTubeThumbnailUrl(video.youtubeId)}
          alt={`Thumbnail YouTube untuk ${video.title}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setYtThumbError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : !fallbackImgError ? (
        <img
          src={video.thumbnailSrc}
          alt={video.thumbnailAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFallbackImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
          role="img"
          aria-label={video.thumbnailAlt}
        >
          <Film className="w-8 h-8 text-[#1E3A5F] mb-2" aria-hidden="true" />
          <p className="font-display text-sm font-bold text-[#1E3A5F]">{video.title}</p>
        </div>
      )}

      {/* Scrim tipis + ikon tombol putar tengah */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent flex items-center justify-center">
        <span
          className="w-12 h-12 rounded-full bg-white/95 text-[#1E3A5F] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        >
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </span>
      </div>

      {/* Keterangan status di sudut bawah atas scrim gelap */}
      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-xs font-medium text-white">
        <span className="truncate">Siap diputar · YouTube</span>
      </div>
    </div>
  );
}

export function VideoSpacePage({ onNavigate }: VideoSpacePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'semua' | VideoCategoryId>('semua');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [embedLoadError, setEmbedLoadError] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [bannerImgError, setBannerImgError] = useState(false);

  const playerSectionRef = useRef<HTMLElement | null>(null);

  const activeVideo = activeVideoId
    ? VIDEO_CATALOG.find((item) => item.id === activeVideoId) ?? null
    : null;

  const filteredVideos =
    selectedCategory === 'semua'
      ? VIDEO_CATALOG
      : VIDEO_CATALOG.filter((video) => video.categoryId === selectedCategory);

  const recommendedVideos = VIDEO_CATALOG.filter((video) => video.isRecommended);

  const handleOpenVideo = (videoId: string) => {
    setActiveVideoId(videoId);
    setEmbedLoadError(false);
    window.setTimeout(() => {
      playerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleClosePlayer = () => {
    setActiveVideoId(null);
    setEmbedLoadError(false);
  };

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div className="space-y-16 sm:space-y-20 pb-10">
      {/* A. TAMPILAN UTAMA (HERO RUANG VIDEO) */}
      <section aria-labelledby="ruang-video-heading" className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#BE185D]">
                {VIDEO_SPACE_HERO.kicker}
              </p>
              <h1
                id="ruang-video-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1E3A5F] leading-[1.12]"
              >
                {VIDEO_SPACE_HERO.title}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#047857]">
                {VIDEO_SPACE_HERO.slogan}
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {VIDEO_SPACE_HERO.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  const el = document.getElementById('daftar-video-edukasi');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Pilih Video Edukasi</span>
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('rekomendasi-sahabat');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFEBF0] text-[#1E3A5F] border border-slate-200 hover:border-[#FBCFE8] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Lihat Rekomendasi</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              6 video edukasi YouTube terhubung langsung · 6 kategori Sekolah Ramah Anak · Tanpa login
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
              className="w-full rounded-3xl overflow-hidden border border-[#FBCFE8] bg-[#FFEBF0] flex flex-col"
            >
              <div className="relative flex-1 min-h-[250px] sm:min-h-[330px]">
                {!heroImgError ? (
                  <img
                    src={VIDEO_SPACE_HERO.imageSrc}
                    alt={VIDEO_SPACE_HERO.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <Film className="w-8 h-8 text-[#BE185D] mb-2" aria-hidden="true" />
                    <p className="font-display text-lg font-bold text-[#1E3A5F]">
                      Ruang Video Sahabat Sekolah
                    </p>
                    <p className="text-sm text-slate-600 mt-1 max-w-sm">
                      {VIDEO_SPACE_HERO.caption}
                    </p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-slate-100 text-xs text-slate-600">
                {VIDEO_SPACE_HERO.caption}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. PEMUTAR VIDEO YOUTUBE EMBED (TERBUKA SAAT SISWA KLIK "TONTON SEKARANG") */}
      <AnimatePresence>
        {activeVideo && (
          <motion.section
            ref={playerSectionRef}
            aria-labelledby="pemutar-video-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 space-y-6"
          >
            {/* Baris Atas Pemutar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600">
                <span className={TONE_STYLES[VIDEO_CATEGORY_MAP[activeVideo.categoryId].tone].ink}>
                  {activeVideo.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>Pendamping: {CHARACTER_MAP[activeVideo.guideId].name}</span>
                {activeVideo.source && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500">Sumber: {activeVideo.source}</span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={handleClosePlayer}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[42px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Tutup Pemutar</span>
              </button>
            </div>

            {/* Area 16:9 YouTube Embed Responsif */}
            <div className="space-y-3">
              {!embedLoadError ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200">
                  <iframe
                    key={activeVideo.id}
                    src={activeVideo.embedUrl}
                    title={activeVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    onError={() => setEmbedLoadError(true)}
                  />
                </div>
              ) : (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#FBCFE8] bg-[#FFEBF0] p-6 sm:p-8 text-center space-y-3"
                >
                  <AlertCircle
                    className="w-8 h-8 text-[#BE185D] mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold text-[#1E3A5F]">
                    Video Tidak Dapat Diputar Melalui Embed
                  </h3>
                  <p className="text-sm text-slate-700 max-w-lg mx-auto leading-relaxed">
                    Video ini mungkin sedang tidak tersedia sementara atau pemutaran di luar
                    YouTube dibatasi oleh pemilik video. Klik tombol di bawah untuk menontonnya
                    langsung di YouTube.
                  </p>
                  <div className="pt-1">
                    <a
                      href={activeVideo.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Tonton di YouTube</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {/* Pesan Bantuan & Tombol Alternatif "Tonton di YouTube" */}
              <div className="rounded-2xl bg-[#FFFDF7] border border-slate-200/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
                <span className="leading-relaxed">
                  Apabila video tidak muncul, tidak tersedia, atau pemutaran embed dibatasi oleh
                  pemilik video, kamu tetap bisa menontonnya langsung di YouTube.
                </span>
                <a
                  href={activeVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-[#1E3A5F] hover:bg-[#162C49] text-white font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Tonton di YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Judul, Deskripsi, dan Pesan Pemandu di Bawah Pemutar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-slate-100 items-start">
              <div className="lg:col-span-8 space-y-2">
                <h2
                  id="pemutar-video-heading"
                  className="font-display text-2xl font-bold text-[#1E3A5F] leading-snug"
                >
                  {activeVideo.title}
                </h2>
                {activeVideo.source && (
                  <p className="text-xs font-semibold text-slate-500">
                    Sumber video: {activeVideo.source}
                  </p>
                )}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-[#E8F8EF] border border-[#A7F3D0] p-4 flex items-start gap-3">
                <CharacterAvatar character={CHARACTER_MAP[activeVideo.guideId]} size="sm" />
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold text-[#047857]">
                    Pelajaran dari {CHARACTER_MAP[activeVideo.guideId].name}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {activeVideo.takeaway}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleClosePlayer}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#FFF8DB] border border-[#FDE68A] hover:bg-[#FEF3C7] text-sm font-semibold text-[#1E3A5F] transition-colors cursor-pointer"
              >
                <span>Kembali ke Daftar Video</span>
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* B & C. FILTER 6 KATEGORI VIDEO + DAFTAR 6 KARTU VIDEO */}
      <motion.section
        id="daftar-video-edukasi"
        aria-labelledby="kategori-video-heading"
        className="scroll-mt-24 space-y-8"
        {...revealProps}
      >
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Enam Kategori Edukasi
              </p>
              <h2
                id="kategori-video-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
              >
                Pilih Kategori Video
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
              Menampilkan <strong className="text-slate-800">{filteredVideos.length}</strong> video
            </p>
          </div>

          {/* Tombol Filter 6 Kategori */}
          <div
            role="group"
            aria-label="Filter kategori video edukasi"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('semua')}
              aria-pressed={selectedCategory === 'semua'}
              className={`px-4 py-2 min-h-[42px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'semua'
                  ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Semua Kategori ({VIDEO_CATALOG.length})
            </button>

            {VIDEO_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`px-4 py-2 min-h-[42px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  0{category.order}. {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid 6 Kartu Video */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => {
            const category = VIDEO_CATEGORY_MAP[video.categoryId];
            const guide = CHARACTER_MAP[video.guideId];
            const tone = TONE_STYLES[category.tone];
            const isPlaying = activeVideoId === video.id;

            return (
              <motion.article
                key={video.id}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-3xl bg-white border overflow-hidden flex flex-col justify-between transition-colors ${
                  isPlaying
                    ? 'border-[#1E3A5F] ring-2 ring-[#1E3A5F]/15'
                    : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => handleOpenVideo(video.id)}
                    className="w-full block text-left cursor-pointer focus:outline-none"
                    aria-label={`Tonton ${video.title}`}
                  >
                    <VideoThumbnail video={video} />
                  </button>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-semibold truncate ${tone.ink}`}>
                        {video.categoryLabel}
                      </span>
                      <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
                        <span>{guide.name}</span>
                        <CharacterAvatar character={guide} size="xs" />
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#1E3A5F] leading-snug">
                      {video.title}
                    </h3>

                    {video.source && (
                      <p className="text-xs font-medium text-slate-500">
                        Sumber: {video.source}
                      </p>
                    )}

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleOpenVideo(video.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-2xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${tone.button}`}
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>{isPlaying ? 'Sedang Diputar' : 'Tonton Sekarang'}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* E. REKOMENDASI UNTUK SAHABAT */}
      <motion.section
        id="rekomendasi-sahabat"
        aria-labelledby="rekomendasi-heading"
        className="scroll-mt-24 space-y-7"
        {...revealProps}
      >
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#047857] inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Pilihan Utama Pemandu</span>
          </p>
          <h2
            id="rekomendasi-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Rekomendasi untuk Sahabat
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Empat video pilihan tentang menjaga lingkungan sekolah, mencegah perundungan,
            menghargai perbedaan, dan menjalin persahabatan sehat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recommendedVideos.map((video) => {
            const category = VIDEO_CATEGORY_MAP[video.categoryId];
            const tone = TONE_STYLES[category.tone];

            return (
              <motion.article
                key={`rec-${video.id}`}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-3xl p-4 border flex flex-col justify-between gap-4 ${tone.surface} ${tone.border}`}
              >
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => handleOpenVideo(video.id)}
                    aria-label={`Tonton ${video.title}`}
                    className="w-full block text-left rounded-2xl overflow-hidden border border-white/80 cursor-pointer focus:outline-none"
                  >
                    <VideoThumbnail video={video} />
                  </button>
                  <div className="space-y-1">
                    <p className={`text-xs font-semibold ${tone.ink}`}>
                      {video.recommendedLabel}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#1E3A5F] leading-snug">
                      {video.title}
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {video.takeaway}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenVideo(video.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-white hover:bg-[#1E3A5F] text-[#1E3A5F] hover:text-white border border-slate-200/80 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Tonton Sekarang</span>
                </button>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* F. BAGIAN PESAN EDUKATIF */}
      <motion.section
        aria-labelledby="pesan-edukatif-video-heading"
        className="rounded-3xl bg-[#FFF8DB] border border-[#FDE68A] p-6 sm:p-10"
        {...revealProps}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-[#92400E]">
              {VIDEO_EDUCATIONAL_BANNER.kicker}
            </p>
            <h2
              id="pesan-edukatif-video-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A5F] leading-tight"
            >
              {VIDEO_EDUCATIONAL_BANNER.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              {VIDEO_EDUCATIONAL_BANNER.message}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => onNavigate('belajar')}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-2xl bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Lanjut ke Ruang Belajar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-2xl bg-white hover:bg-[#FFFDF7] border border-[#FDE68A] text-[#1E3A5F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-2xl overflow-hidden border border-[#FDE68A] bg-white">
              {!bannerImgError ? (
                <img
                  src={VIDEO_EDUCATIONAL_BANNER.imageSrc}
                  alt={VIDEO_EDUCATIONAL_BANNER.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setBannerImgError(true)}
                  className="w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="w-full aspect-[4/3] flex flex-col items-center justify-center p-6 text-center bg-[#FFFDF7]">
                  <Sparkles className="w-8 h-8 text-[#B45309] mb-2" aria-hidden="true" />
                  <p className="font-display text-base font-bold text-[#1E3A5F]">
                    Diskusi Sahabat Sekolah
                  </p>
                </div>
              )}
              <figcaption className="px-4 py-3 text-xs text-slate-600 border-t border-slate-100 leading-relaxed">
                {VIDEO_EDUCATIONAL_BANNER.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
