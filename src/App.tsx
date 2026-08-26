import { useState, useEffect } from 'react';
import type { PageView } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeStory } from './components/home/HomeStory';
import { AboutPage } from './components/pages/AboutPage';
import { DiseasesPage } from './components/pages/DiseasesPage';
import { StoriesPage } from './components/pages/StoriesPage';
import { DataHubPage } from './components/pages/DataHubPage';
import { PartnersPage } from './components/pages/PartnersPage';
import { GovernancePage } from './components/pages/GovernancePage';
import { AskIkoliModal } from './components/AskIkoliModal';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [isAskModalOpen, setIsAskModalOpen] = useState<boolean>(false);

  // Keyboard shortcut: Ctrl+K or Cmd+K opens Ask Ikoli
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsAskModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#FBF4EA] text-[#4A3225] font-sans selection:bg-terracotta selection:text-white">
      {/* Global Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenAskModal={() => setIsAskModalOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeStory
            setCurrentPage={setCurrentPage}
            onOpenAskModal={() => setIsAskModalOpen(true)}
          />
        )}
        {currentPage === 'about' && <AboutPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'diseases' && <DiseasesPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'stories' && <StoriesPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'data' && <DataHubPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'partners' && <PartnersPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'governance' && <GovernancePage setCurrentPage={setCurrentPage} />}
      </main>

      {/* Global Institutional Footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Global Ask Ikoli AI Modal */}
      <AskIkoliModal
        isOpen={isAskModalOpen}
        onClose={() => setIsAskModalOpen(false)}
        onNavigateToData={() => setCurrentPage('data')}
      />
    </div>
  );
}

export default App;
