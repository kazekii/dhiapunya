import { SITE_IDENTITY } from '../../data/foundationContent';
import { NAVIGATION_SECTIONS } from '../../data/navigation';
import { SectionId } from '../../types';

interface FooterProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

export function Footer({ activeSection, onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Kolom Identitas */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#1E3A5F]">
              {SITE_IDENTITY.name}
            </h2>
            <p className="text-sm font-semibold text-[#047857]">
              “{SITE_IDENTITY.slogan}”
            </p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              {SITE_IDENTITY.description}
            </p>
            <p className="text-xs text-slate-500 pt-2">
              {SITE_IDENTITY.theme} · {SITE_IDENTITY.audience} · Tanpa login dan berjalan langsung di browser.
            </p>
          </div>

          {/* Kolom Peta Halaman */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-sm font-bold text-slate-800 mb-4">
              Peta Halaman Sahabat Sekolah
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2.5">
              {NAVIGATION_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(section.id)}
                      className={`text-sm text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'font-semibold text-[#047857]'
                          : 'text-slate-600 hover:text-[#1E3A5F]'
                      }`}
                    >
                      0{section.order}. {section.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>
            Sahabat Sekolah — Media Edukasi Sekolah Ramah Anak untuk Siswa SMP Indonesia.
          </p>
          <p>
            Seluruh progres tersimpan opsional di perangkatmu (LocalStorage) tanpa server eksternal.
          </p>
        </div>
      </div>
    </footer>
  );
}
