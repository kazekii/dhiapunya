import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CHARACTER_MAP } from '../../data/characters';
import { NAVIGATION_SECTIONS } from '../../data/navigation';
import { CharacterId, SectionId } from '../../types';
import { CharacterAvatar } from '../common/CharacterAvatar';

interface NavbarProps {
  activeSection: SectionId;
  companionId: CharacterId;
  onNavigate: (sectionId: SectionId) => void;
}

export function Navbar({ activeSection, companionId, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const companion = CHARACTER_MAP[companionId];

  // 8 tautan utama di tengah, halaman ke-9 (Profil) sebagai tombol aksi kanan pada desktop.
  const centerLinks = NAVIGATION_SECTIONS.filter((item) => item.id !== 'profil');
  const profileSection = NAVIGATION_SECTIONS.find((item) => item.id === 'profil')!;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleSelect = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zona 1: Identitas Brand Tunggal */}
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-xl py-1 pr-2 transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          aria-label="Sahabat Sekolah — Kembali ke Beranda"
        >
          <span
            className="w-9 h-9 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <path
                d="M12 3L4 7.5V12.5C4 17.1 7.4 20.6 12 22C16.6 20.6 20 17.1 20 12.5V7.5L12 3Z"
                fill="#A7F3D0"
                fillOpacity="0.25"
                stroke="#A7F3D0"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 12.5L11.2 14.7L15.5 10"
                stroke="#FFF8DB"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#1E3A5F]">
            Sahabat Sekolah
          </span>
        </button>

        {/* Zona 2: Navigasi Teks Satu Baris (Desktop) */}
        <nav
          aria-label="Navigasi utama Sahabat Sekolah"
          className="hidden xl:flex items-center gap-4"
        >
          {centerLinks.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleSelect(section.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#1E3A5F] font-semibold'
                    : 'text-slate-600 hover:text-[#1E3A5F]'
                }`}
              >
                {section.navLabel}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 -bottom-[1px] h-0.5 rounded-full bg-[#059669]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zona 3: Aksi Utama Kanan (Bagian ke-8 di Desktop, Menu Drawer di Layar Lebih Kecil) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect(profileSection.id)}
            aria-current={activeSection === profileSection.id ? 'page' : undefined}
            className={`hidden xl:inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border ${
              activeSection === profileSection.id
                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                : 'bg-[#FFF8DB] text-[#1E3A5F] border-[#FDE68A] hover:bg-[#FEF3C7]'
            }`}
          >
            <CharacterAvatar character={companion} size="xs" />
            <span>{profileSection.navLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="navigasi-mobile-drawer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="xl:hidden inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-5 h-5" aria-hidden="true" />
                <span>Tutup</span>
              </>
            ) : (
              <>
                <Menu className="w-5 h-5" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Drawer Navigasi Responsif (Seluruh 9 Halaman) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="navigasi-mobile-drawer"
            aria-label="Menu navigasi sembilan halaman"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden border-t border-slate-200 bg-white shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {NAVIGATION_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                const guide = CHARACTER_MAP[section.guideId];
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleSelect(section.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between gap-3 px-4 py-3 min-h-[48px] rounded-2xl text-left border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E8F8EF] border-[#A7F3D0] text-[#065F46]'
                        : 'bg-white border-slate-200/80 text-slate-700 hover:bg-[#FFFDF7]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        0{section.order}. {section.title}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        Dipandu {guide.name}
                      </div>
                    </div>
                    <CharacterAvatar character={guide} size="xs" />
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
