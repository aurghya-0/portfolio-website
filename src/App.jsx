import React, { useState, useEffect } from 'react';
import useTheme from './hooks/useTheme';
import MobileHeader from './components/MobileHeader';
import SidebarNav from './components/SidebarNav';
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
  const [activeSection, setActiveSection] = useState('orientation');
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

  useEffect(() => {
    const sectionIds = ['orientation', 'publications', 'teaching', 'courseware', 'experience', 'leadership', 'opensource', 'toolkit', 'contact'];
    let offsets = [];
    let frame = null;

    const measure = () => {
      offsets = sectionIds.map((id) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.offsetTop : 0 };
      });
    };

    const updateActive = () => {
      const scrollPos = window.scrollY + 180;
      let current = 'orientation';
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
    <div className="app-container relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent-solid)] focus:text-[var(--accent-solid-ink)] focus:font-mono focus:text-xs focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>
      <PageTransitionCurtain isTransitioning={transitionState.active} message={transitionState.message} />
      <ScrollProgress />
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none"></div>

      <MobileHeader 
        isOpen={isMenuOpen} 
        toggleMenu={() => setIsMenuOpen(!isMenuOpen)} 
        theme={theme}
        onThemeChange={handleThemeChange}
      />

      <div className="shell">
        <SidebarNav 
          activeSection={activeSection} 
          isOpen={isMenuOpen} 
          closeMenu={() => setIsMenuOpen(false)} 
          theme={theme}
          onThemeChange={handleThemeChange}
          onOpenPresentation={() => setIsPresentationOpen(true)}
        />

        <main id="main-content" tabIndex={-1}>
          <HeroSection 
            onOpenSearch={() => setIsSearchOpen(true)} 
            onOpenPresentation={() => setIsPresentationOpen(true)}
            onOpenCv={() => setIsCvOpen(true)}
          />
          <OrientationSection />
          <PublicationsSection onCopyBibtex={triggerToast} />
          <TeachingSection onSelectCourse={(course) => setSelectedCourse(course)} />
          <CoursewareSection 
            onSelectSite={(site) => setSelectedCoursewareSite(site)} 
            onTransition={setTransitionState}
          />
          <ExperienceSection />
          <LeadershipSection />
          <OpenSourceSection />
          <ToolkitSection />
          <ContactSection onToast={triggerToast} />
        </main>
      </div>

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
    </div>
  );
}
