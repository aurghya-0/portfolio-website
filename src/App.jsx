import React, { useState, useEffect } from 'react';
import useTheme from './hooks/useTheme';
import { DECK_SLIDES } from './data/portfolioData';
import { scrollBehavior } from './utils/motion';
import TopBar from './components/TopBar';
import IndexMenu from './components/IndexMenu';
import HeroSection from './components/HeroSection';
import OrientationSection from './components/OrientationSection';
import PublicationsSection from './components/PublicationsSection';
import TeachingSection from './components/TeachingSection';
import CoursewareSection from './components/CoursewareSection';
import ExperienceSection from './components/ExperienceSection';
import LeadershipSection from './components/LeadershipSection';
import OpenSourceSection from './components/OpenSourceSection';
import ToolkitSection from './components/ToolkitSection';
import ContactSection from './components/ContactSection';
import Toast from './components/Toast';
import CommandPalette from './components/CommandPalette';
import ScrollProgress from './components/ScrollProgress';
import CourseModal from './components/CourseModal';
import CoursewareModal from './components/CoursewareModal';
import CvModal from './components/CvModal';
import PresentationModal from './components/PresentationModal';
import PageTransitionCurtain from './components/PageTransitionCurtain';

export default function App() {
  const [activeSection, setActiveSection] = useState('cover');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedCoursewareSite, setSelectedCoursewareSite] = useState(null);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [transitionState, setTransitionState] = useState({ active: false, message: '' });
  const [theme, handleThemeChange] = useTheme();

  // Keyboard shortcut listener for Spotlight Search (Cmd + K) and Presentation Mode (Cmd + Shift + P)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        setIsPresentationOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const navigateToSlide = (id) => {
    setIsMenuOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    });
  };

  useEffect(() => {
    const sectionIds = DECK_SLIDES.map((slide) => slide.id);
    let offsets = [];
    let frame = null;

    const measure = () => {
      offsets = sectionIds.map((id) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.offsetTop : 0 };
      });
    };

    const updateActive = () => {
      const scrollPos = window.scrollY + 120;
      let current = sectionIds[0];
      for (let i = offsets.length - 1; i >= 0; i--) {
        if (scrollPos >= offsets[i].top) {
          current = offsets[i].id;
          break;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        updateActive();
      });
    };

    const handleResize = () => {
      measure();
      updateActive();
    };

    measure();
    updateActive();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <PageTransitionCurtain isTransitioning={transitionState.active} message={transitionState.message} />
      <TopBar
        activeSection={activeSection}
        onNavigate={navigateToSlide}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPresentation={() => setIsPresentationOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
        menuOpen={isMenuOpen}
        theme={theme}
        onThemeChange={handleThemeChange}
      />
      <ScrollProgress />

      <main id="main-content" tabIndex={-1}>
        <div id="cover" className="slide tone-blue">
          <HeroSection
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenPresentation={() => setIsPresentationOpen(true)}
            onOpenCv={() => setIsCvOpen(true)}
          />
        </div>

        <div id="orientation" className="slide tone-paper">
          <OrientationSection />
        </div>

        <div id="publications" className="slide tone-blue">
          <PublicationsSection onCopyBibtex={triggerToast} />
        </div>

        <div id="teaching" className="slide tone-paper">
          <TeachingSection onSelectCourse={(course) => setSelectedCourse(course)} />
        </div>

        <div id="courseware" className="slide tone-red">
          <CoursewareSection
            onSelectSite={(site) => setSelectedCoursewareSite(site)}
            onTransition={setTransitionState}
          />
        </div>

        <div id="experience" className="slide tone-paper">
          <ExperienceSection />
        </div>

        <div id="leadership" className="slide tone-blue">
          <LeadershipSection />
        </div>

        <div id="opensource" className="slide tone-paper">
          <OpenSourceSection />
        </div>

        <div id="toolkit" className="slide tone-blue">
          <ToolkitSection />
        </div>

        <div id="contact" className="slide tone-red">
          <ContactSection onToast={triggerToast} />
        </div>
      </main>

      <Toast message={toastMessage} />
      <CommandPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      <CoursewareModal site={selectedCoursewareSite} onClose={() => setSelectedCoursewareSite(null)} />
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
      <PresentationModal
        isOpen={isPresentationOpen}
        onClose={() => setIsPresentationOpen(false)}
        theme={theme}
        onThemeChange={handleThemeChange}
      />
      <IndexMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={navigateToSlide}
        onOpenPresentation={() => setIsPresentationOpen(true)}
        activeSection={activeSection}
        theme={theme}
        onThemeChange={handleThemeChange}
      />
    </div>
  );
}
