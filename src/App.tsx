import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { GAME_CATALOG, GameId } from './data/gamesData';
import { LEARNING_MATERIAL_MAP } from './data/learningMaterials';
import { SECTION_MAP } from './data/navigation';
import {
  ALL_QUIZ_CATEGORIES,
  QUIZ_CATEGORY_MAP,
  QuizCategoryId,
} from './data/quizData';
import { AboutPage } from './pages/AboutPage';
import { ActionPage } from './pages/ActionPage';
import { HomePage } from './pages/HomePage';
import { InspirationPage } from './pages/InspirationPage';
import { LearningSpacePage } from './pages/LearningSpacePage';
import { PlaySpacePage } from './pages/PlaySpacePage';
import { ProfilePage } from './pages/ProfilePage';
import { QuizPage } from './pages/QuizPage';
import { VideoSpacePage } from './pages/VideoSpacePage';
import { CharacterId, LocalProgress, SectionId } from './types';
import { loadLocalProgress, saveLocalProgress } from './utils/storage';

const VALID_SECTION_IDS: SectionId[] = [
  'beranda',
  'tentang',
  'belajar',
  'video',
  'bermain',
  'kuis',
  'aksi',
  'inspirasi',
  'profil',
];

const VALID_GAME_IDS: GameId[] = GAME_CATALOG.map((item) => item.id);
const VALID_QUIZ_CATEGORY_IDS: QuizCategoryId[] = ALL_QUIZ_CATEGORIES.map(
  (item) => item.id
);

function parseHashRoute(): {
  section: SectionId;
  materialId: string | null;
  gameId: GameId | null;
  quizCategoryId: QuizCategoryId | null;
} {
  if (typeof window === 'undefined') {
    return {
      section: 'beranda',
      materialId: null,
      gameId: null,
      quizCategoryId: null,
    };
  }
  const cleaned = window.location.hash.replace(/^#\/?/, '').trim();
  const [rawSection, rawSub] = cleaned.split('/');
  const section: SectionId = VALID_SECTION_IDS.includes(rawSection as SectionId)
    ? (rawSection as SectionId)
    : 'beranda';

  if (section === 'belajar' && rawSub && LEARNING_MATERIAL_MAP[rawSub]) {
    return {
      section: 'belajar',
      materialId: rawSub,
      gameId: null,
      quizCategoryId: null,
    };
  }
  if (section === 'bermain' && rawSub && VALID_GAME_IDS.includes(rawSub as GameId)) {
    return {
      section: 'bermain',
      materialId: null,
      gameId: rawSub as GameId,
      quizCategoryId: null,
    };
  }
  if (
    section === 'kuis' &&
    rawSub &&
    VALID_QUIZ_CATEGORY_IDS.includes(rawSub as QuizCategoryId)
  ) {
    return {
      section: 'kuis',
      materialId: null,
      gameId: null,
      quizCategoryId: rawSub as QuizCategoryId,
    };
  }
  return { section, materialId: null, gameId: null, quizCategoryId: null };
}

export default function App() {
  const [initialState] = useState(() => loadLocalProgress());
  const [progress, setProgress] = useState<LocalProgress>(initialState.progress);
  const [storageAvailable] = useState<boolean>(initialState.storageAvailable);
  const [initialRoute] = useState(() => parseHashRoute());
  const [activeSection, setActiveSection] = useState<SectionId>(initialRoute.section);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(
    initialRoute.materialId
  );
  const [selectedGameId, setSelectedGameId] = useState<GameId | null>(
    initialRoute.gameId
  );
  const [selectedQuizCategoryId, setSelectedQuizCategoryId] =
    useState<QuizCategoryId | null>(initialRoute.quizCategoryId);

  const persistProgress = useCallback((updater: (prev: LocalProgress) => LocalProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveLocalProgress(next);
      return next;
    });
  }, []);

  const markVisited = useCallback(
    (sectionId: SectionId) => {
      persistProgress((prev) => {
        if (prev.visitedSections.includes(sectionId)) return prev;
        return {
          ...prev,
          visitedSections: [...prev.visitedSections, sectionId],
        };
      });
    },
    [persistProgress]
  );

  const markMaterialVisited = useCallback(
    (materialId: string) => {
      persistProgress((prev) => {
        if (prev.visitedMaterials.includes(materialId)) return prev;
        return {
          ...prev,
          visitedMaterials: [...prev.visitedMaterials, materialId],
        };
      });
    },
    [persistProgress]
  );

  // Sinkronisasi navigasi hash agar tombol Back/Forward browser bekerja mulus tanpa backend.
  useEffect(() => {
    markVisited(activeSection);
    if (activeSection === 'belajar' && selectedTopicId && LEARNING_MATERIAL_MAP[selectedTopicId]) {
      markMaterialVisited(selectedTopicId);
      const material = LEARNING_MATERIAL_MAP[selectedTopicId];
      document.title = `Materi 0${material.order}: ${material.title} · Ruang Belajar · Sahabat Sekolah`;
      return;
    }

    if (activeSection === 'bermain' && selectedGameId) {
      const activeGame = GAME_CATALOG.find((item) => item.id === selectedGameId);
      if (activeGame) {
        document.title = `${activeGame.title} · Ruang Bermain · Sahabat Sekolah`;
        return;
      }
    }

    if (activeSection === 'kuis' && selectedQuizCategoryId) {
      const activeQuiz = QUIZ_CATEGORY_MAP[selectedQuizCategoryId];
      if (activeQuiz) {
        document.title = `${activeQuiz.title} · Kuis Ceria · Sahabat Sekolah`;
        return;
      }
    }

    const currentSection = SECTION_MAP[activeSection];
    document.title =
      activeSection === 'beranda'
        ? 'Sahabat Sekolah — Sekolah Aman, Teman Nyaman!'
        : `${currentSection.title} · Sahabat Sekolah`;
  }, [
    activeSection,
    selectedTopicId,
    selectedGameId,
    selectedQuizCategoryId,
    markVisited,
    markMaterialVisited,
  ]);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setActiveSection(parsed.section);
      setSelectedTopicId(parsed.materialId);
      setSelectedGameId(parsed.gameId);
      setSelectedQuizCategoryId(parsed.quizCategoryId);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    setSelectedTopicId(null);
    setSelectedGameId(null);
    setSelectedQuizCategoryId(null);
    const targetHash = `#/${sectionId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLearningTopic = useCallback((topicId: string) => {
    if (!LEARNING_MATERIAL_MAP[topicId]) return;
    setActiveSection('belajar');
    setSelectedTopicId(topicId);
    setSelectedGameId(null);
    setSelectedQuizCategoryId(null);
    const targetHash = `#/belajar/${topicId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToLearningList = useCallback(() => {
    handleNavigate('belajar');
  }, [handleNavigate]);

  const handleOpenGame = useCallback((gameId: GameId) => {
    if (!VALID_GAME_IDS.includes(gameId)) return;
    setActiveSection('bermain');
    setSelectedTopicId(null);
    setSelectedGameId(gameId);
    setSelectedQuizCategoryId(null);
    const targetHash = `#/bermain/${gameId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToPlayMenu = useCallback(() => {
    handleNavigate('bermain');
  }, [handleNavigate]);

  const handleStartQuizCategory = useCallback((categoryId: QuizCategoryId) => {
    if (!VALID_QUIZ_CATEGORY_IDS.includes(categoryId)) return;
    setActiveSection('kuis');
    setSelectedTopicId(null);
    setSelectedGameId(null);
    setSelectedQuizCategoryId(categoryId);
    const targetHash = `#/kuis/${categoryId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToQuizCategories = useCallback(() => {
    handleNavigate('kuis');
  }, [handleNavigate]);

  const handleSaveReflection = useCallback(
    (materialId: string, note: string) => {
      persistProgress((prev) => {
        const nextNotes = { ...prev.reflectionNotes };
        if (note.trim()) {
          nextNotes[materialId] = note.slice(0, 1000);
        } else {
          delete nextNotes[materialId];
        }
        return {
          ...prev,
          reflectionNotes: nextNotes,
        };
      });
    },
    [persistProgress]
  );

  const handleSelectCompanion = useCallback(
    (characterId: CharacterId) => {
      persistProgress((prev) => ({ ...prev, companionId: characterId }));
    },
    [persistProgress]
  );

  const transitionKey =
    activeSection === 'belajar'
      ? `belajar:${selectedTopicId ?? 'list'}`
      : activeSection === 'bermain'
        ? `bermain:${selectedGameId ?? 'menu'}`
        : activeSection === 'kuis'
          ? `kuis:${selectedQuizCategoryId ?? 'categories'}`
          : activeSection;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-slate-800">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#1E3A5F] focus:text-white focus:text-sm focus:font-semibold"
      >
        Langsung ke konten utama
      </a>

      <Navbar
        activeSection={activeSection}
        companionId={progress.companionId}
        onNavigate={handleNavigate}
      />

      <main id="konten-utama" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={transitionKey}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'beranda' ? (
              <HomePage
                progress={progress}
                onNavigate={handleNavigate}
                onOpenLearningTopic={handleOpenLearningTopic}
                onSelectCompanion={handleSelectCompanion}
              />
            ) : activeSection === 'tentang' ? (
              <AboutPage
                progress={progress}
                onNavigate={handleNavigate}
                onSelectCompanion={handleSelectCompanion}
              />
            ) : activeSection === 'belajar' ? (
              <LearningSpacePage
                activeMaterialId={selectedTopicId}
                progress={progress}
                storageAvailable={storageAvailable}
                onOpenMaterial={handleOpenLearningTopic}
                onBackToList={handleBackToLearningList}
                onSaveReflection={handleSaveReflection}
              />
            ) : activeSection === 'video' ? (
              <VideoSpacePage onNavigate={handleNavigate} />
            ) : activeSection === 'bermain' ? (
              <PlaySpacePage
                activeGameId={selectedGameId}
                onOpenGame={handleOpenGame}
                onBackToMenu={handleBackToPlayMenu}
                onNavigate={handleNavigate}
              />
            ) : activeSection === 'kuis' ? (
              <QuizPage
                activeCategoryId={selectedQuizCategoryId}
                onStartCategory={handleStartQuizCategory}
                onBackToCategories={handleBackToQuizCategories}
                onNavigate={handleNavigate}
              />
            ) : activeSection === 'aksi' ? (
              <ActionPage onNavigate={handleNavigate} />
            ) : activeSection === 'inspirasi' ? (
              <InspirationPage onNavigate={handleNavigate} />
            ) : (
              <ProfilePage
                progress={progress}
                onNavigate={handleNavigate}
                onSelectCompanion={handleSelectCompanion}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer activeSection={activeSection} onNavigate={handleNavigate} />
    </div>
  );
}
