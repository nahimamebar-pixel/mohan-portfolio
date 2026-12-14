import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { BentoHero } from './components/BentoHero';
import { ServicesAndTimeline } from './components/ServicesAndTimeline';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CreativeVaultSection } from './components/CreativeVaultSection';
import { InteractivePlayground } from './components/InteractivePlayground';
import { FaqAndFooter } from './components/FaqAndFooter';
import {
  CarouselModal,
  CaseStudyDrawer,
  ImageLightbox,
  VideoModal,
} from './components/Modals';
import type { CarouselDeck, CaseStudy, VideoPiece } from './data/portfolioData';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('mohan-theme');
    if (saved === 'dark' || saved === 'light') return saved === 'dark';
    return false;
  });

  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [selectedDeck, setSelectedDeck] = useState<CarouselDeck | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoPiece | null>(null);
  const [lightbox, setLightbox] = useState<{
    title: string;
    image: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('mohan-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('mohan-theme', 'light');
    }
  }, [isDark]);

  const openProof = (title: string, image: string, caption: string) => {
    setLightbox({ title, image, caption });
  };

  return (
    <div className="min-h-screen bg-white text-[#1F1F1F] transition-colors duration-300 dark:bg-[#0D0D0D] dark:text-white">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        <BentoHero />

        <ServicesAndTimeline />

        <CaseStudiesSection onSelectCaseStudy={setSelectedStudy} />

        <CreativeVaultSection
          onOpenCarousel={setSelectedDeck}
          onOpenVideo={setSelectedVideo}
          onOpenImage={openProof}
        />

        <InteractivePlayground onOpenProof={openProof} />

        <FaqAndFooter />
      </main>

      <CaseStudyDrawer
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onOpenProof={openProof}
      />

      <CarouselModal
        deck={selectedDeck}
        onClose={() => setSelectedDeck(null)}
      />

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />

      <ImageLightbox
        data={lightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}

export default App;
