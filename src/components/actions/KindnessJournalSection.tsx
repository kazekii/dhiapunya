import { FormEvent, useState } from 'react';
import { BookHeart, Calendar, CheckCircle2, Lock, PlusCircle, Trash2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { JOURNAL_CATEGORIES, JournalEntry } from '../../data/actionData';

interface KindnessJournalSectionProps {
  entries: JournalEntry[];
  storageAvailable: boolean;
  onAddEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  onDeleteEntry: (id: string) => void;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatIndonesianDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

export function KindnessJournalSection({
  entries,
  storageAvailable,
  onAddEntry,
  onDeleteEntry,
}: KindnessJournalSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [date, setDate] = useState(() => getTodayIsoDate());
  const [category, setCategory] = useState(JOURNAL_CATEGORIES[0]);
  const [story, setStory] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = story.trim();
    if (trimmed.length < 8) {
      setErrorMsg('Tuliskan cerita singkat kebaikanmu minimal 8 karakter ya.');
      return;
    }

    onAddEntry({
      date: date || getTodayIsoDate(),
      category,
      story: trimmed.slice(0, 500),
    });

    setStory('');
    setErrorMsg('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3200);
  };

  return (
    <section
      id="jurnal-kebaikan"
      aria-labelledby="jurnal-kebaikan-heading"
      className="scroll-mt-24 space-y-7"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-sm font-semibold text-[#047857]">Jurnal Kebaikan Pribadi</p>
          <h2
            id="jurnal-kebaikan-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
          >
            Ceritakan Aksi Baikmu!
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Catat pengalaman kebaikan yang kamu lakukan di sekolah hari ini. Cukup tulis
            tanggal, kategori kegiatan, dan cerita singkatmu—tanpa perlu memasukkan data
            pribadi.
          </p>
        </div>

        <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
          Total cerita tersimpan:{' '}
          <strong className="text-[#1E3A5F]">{entries.length}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Formulir Jurnal Kebaikan */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 space-y-5"
        >
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-[#1E3A5F]">
              Tulis Catatan Kebaikan Baru
            </h3>
            <p className="text-xs text-slate-500 inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#047857] shrink-0" aria-hidden="true" />
              <span>
                {storageAvailable
                  ? 'Hanya tersimpan lokal di browser perangkatmu, tidak dikirim ke server.'
                  : 'Mode sesi sementara: catatan aktif selama halaman dibuka.'}
              </span>
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="jurnal-tanggal"
                className="block text-xs font-semibold text-slate-700"
              >
                Tanggal
              </label>
              <div className="relative">
                <Calendar
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="jurnal-tanggal"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-300 bg-[#FFFDF7] text-sm text-slate-800 focus:border-[#059669] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="jurnal-kategori"
                className="block text-xs font-semibold text-slate-700"
              >
                Kategori Kegiatan
              </label>
              <select
                id="jurnal-kategori"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-300 bg-[#FFFDF7] text-sm text-slate-800 focus:border-[#059669] focus:bg-white focus:outline-none"
              >
                {JOURNAL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="jurnal-cerita"
                  className="font-semibold text-slate-700"
                >
                  Cerita Singkat Kebaikanmu
                </label>
                <span className="text-slate-400 tabular-nums">{story.length}/500</span>
              </div>
              <textarea
                id="jurnal-cerita"
                rows={4}
                maxLength={500}
                value={story}
                onChange={(e) => {
                  setStory(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Contoh: Hari ini aku membantu teman sekelas merapikan buku perpustakaan dan meminjamkan catatan IPA untuk teman yang baru sembuh."
                className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-[#FFFDF7] text-sm text-slate-800 placeholder:text-slate-400 leading-relaxed focus:border-[#059669] focus:bg-white focus:outline-none resize-y"
              />
              <p className="text-[11px] text-slate-500">
                Demi privasi, jangan cantumkan nama lengkap, alamat rumah, atau nomor
                telepon.
              </p>
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#BE185D]">
              {errorMsg}
            </p>
          )}

          {savedNotice && (
            <p
              role="status"
              className="rounded-xl bg-[#E8F8EF] border border-[#A7F3D0] px-3.5 py-2.5 text-xs font-semibold text-[#047857] inline-flex items-center gap-2 w-full"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Cerita kebaikanmu berhasil disimpan di browser!</span>
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-2xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            <span>Simpan Cerita</span>
          </button>
        </form>

        {/* Daftar Cerita yang Sudah Disimpan */}
        <div className="lg:col-span-7 space-y-4">
          {entries.length === 0 ? (
            <div className="rounded-3xl bg-[#E8F8EF] border border-[#A7F3D0] p-8 sm:p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#A7F3D0] text-[#047857] flex items-center justify-center mx-auto">
                <BookHeart className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#1E3A5F]">
                Belum Ada Cerita di Jurnalmu
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                Yuk tuliskan aksi baik pertamamu di formulir sebelah! Sekecil apa pun
                kebaikan yang kamu lakukan hari ini sangat layak diapresiasi.
              </p>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {entries.map((entry) => {
                const isConfirming = pendingDeleteId === entry.id;
                return (
                  <motion.article
                    key={entry.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                        <span className="text-[#047857]">{entry.category}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="text-slate-500">
                          {formatIndonesianDate(entry.date)}
                        </span>
                      </div>

                      {!isConfirming ? (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(entry.id)}
                          aria-label={`Hapus cerita tanggal ${formatIndonesianDate(entry.date)}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-xl border border-slate-200 bg-white hover:bg-[#FFEBF0] hover:border-[#FBCFE8] text-xs font-semibold text-slate-600 hover:text-[#BE185D] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hapus</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-medium text-slate-600 mr-1">
                            Hapus cerita?
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteEntry(entry.id);
                              setPendingDeleteId(null);
                            }}
                            className="px-3 py-1.5 min-h-[34px] rounded-lg bg-[#DB2777] hover:bg-[#BE185D] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(null)}
                            className="px-3 py-1.5 min-h-[34px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold cursor-pointer whitespace-nowrap"
                          >
                            Batal
                          </button>
                        </div>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                      {entry.story}
                    </p>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
