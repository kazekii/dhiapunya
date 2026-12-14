import { FormEvent, useState } from 'react';
import { CheckCircle2, Heart, Lock, MessageSquareHeart, Trash2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AppreciationNote,
  DEFAULT_APPRECIATION_NOTES,
} from '../../data/actionData';
import { TONE_STYLES } from '../../data/navigation';
import { PastelTone } from '../../types';

interface AppreciationWallSectionProps {
  personalNotes: AppreciationNote[];
  onAddNote: (message: string, tone: PastelTone) => void;
  onDeleteNote: (id: string) => void;
}

const NOTE_TONE_CHOICES: Array<{ id: PastelTone; label: string; swatch: string }> = [
  { id: 'green', label: 'Hijau Mint', swatch: 'bg-[#A7F3D0]' },
  { id: 'blue', label: 'Biru Langit', swatch: 'bg-[#BFDBFE]' },
  { id: 'yellow', label: 'Kuning Cerah', swatch: 'bg-[#FDE68A]' },
  { id: 'pink', label: 'Merah Muda', swatch: 'bg-[#FBCFE8]' },
  { id: 'purple', label: 'Ungu Pastel', swatch: 'bg-[#DDD6FE]' },
];

export function AppreciationWallSection({
  personalNotes,
  onAddNote,
  onDeleteNote,
}: AppreciationWallSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [message, setMessage] = useState('');
  const [selectedTone, setSelectedTone] = useState<PastelTone>('yellow');
  const [errorMsg, setErrorMsg] = useState('');
  const [addedNotice, setAddedNotice] = useState(false);

  const allNotes: AppreciationNote[] = [...personalNotes, ...DEFAULT_APPRECIATION_NOTES];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setErrorMsg('Tuliskan pesan apresiasi minimal 5 karakter ya.');
      return;
    }

    onAddNote(trimmed.slice(0, 180), selectedTone);
    setMessage('');
    setErrorMsg('');
    setAddedNotice(true);
    window.setTimeout(() => setAddedNotice(false), 3000);
  };

  return (
    <section
      id="dinding-apresiasi"
      aria-labelledby="dinding-apresiasi-heading"
      className="scroll-mt-24 space-y-7"
    >
      <div className="space-y-1.5 max-w-2xl">
        <p className="text-sm font-semibold text-[#BE185D]">Dinding Apresiasi</p>
        <h2
          id="dinding-apresiasi-heading"
          className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F]"
        >
          Kata-Kata Baik untuk Sahabat
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Kata-kata yang hangat bisa menguatkan hati siapa saja. Baca pesan positif di
          bawah ini atau tulis kalimat apresiasimu sendiri untuk disimpan secara pribadi
          di dinding ini.
        </p>
      </div>

      {/* Formulir Tulis Pesan Apresiasi Lokal */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-end gap-4">
          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="pesan-apresiasi-input"
                className="font-semibold text-slate-700"
              >
                Tulis Pesan Apresiasi Sederhana
              </label>
              <span className="text-slate-400 tabular-nums">{message.length}/180</span>
            </div>
            <input
              id="pesan-apresiasi-input"
              type="text"
              maxLength={180}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Contoh: Terima kasih sudah mau mendengarkan ceritaku dengan sabar hari ini!"
              className="w-full px-4 py-2.5 min-h-[46px] rounded-xl border border-slate-300 bg-[#FFFDF7] text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#DB2777] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5 shrink-0">
            <span className="block text-xs font-semibold text-slate-700">
              Pilih Warna Kartu
            </span>
            <div className="flex items-center gap-2">
              {NOTE_TONE_CHOICES.map((choice) => {
                const isSelected = selectedTone === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => setSelectedTone(choice.id)}
                    aria-label={choice.label}
                    aria-pressed={isSelected}
                    className={`w-9 h-9 rounded-xl border-2 transition-transform cursor-pointer ${
                      choice.swatch
                    } ${
                      isSelected
                        ? 'border-[#1E3A5F] scale-105'
                        : 'border-white hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[46px] rounded-2xl bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <MessageSquareHeart className="w-4 h-4" aria-hidden="true" />
            <span>Tempel Pesan</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#047857] shrink-0" aria-hidden="true" />
            <span>
              Pesan hanya tersimpan lokal di browser perangkatmu dan tidak ditampilkan
              secara publik atau dikirim ke pengguna lain.
            </span>
          </span>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-[#BE185D]">
            {errorMsg}
          </p>
        )}

        {addedNotice && (
          <p
            role="status"
            className="text-xs font-semibold text-[#047857] inline-flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Pesan positifmu sudah ditempel di Dinding Apresiasi pribadimu!</span>
          </p>
        )}
      </form>

      {/* Kumpulan Kartu Pesan Positif */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {allNotes.map((note) => {
          const tone = TONE_STYLES[note.tone];
          return (
            <motion.article
              key={note.id}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.16 }}
              className={`rounded-3xl border p-6 flex flex-col justify-between gap-5 ${tone.surface} ${tone.border}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Heart className={`w-5 h-5 ${tone.ink}`} aria-hidden="true" />
                  {note.isPersonal && (
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label="Hapus pesan apresiasi pribadimu"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 hover:bg-white border border-slate-200/80 text-xs font-semibold text-slate-600 hover:text-[#BE185D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>

                <p className="font-display text-lg font-bold text-[#1E3A5F] leading-snug">
                  &ldquo;{note.message}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-900/5">
                <span className={`font-semibold ${tone.ink}`}>{note.authorLabel}</span>
                <span>{note.isPersonal ? 'Tersimpan lokal' : 'Pesan inspirasi'}</span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
