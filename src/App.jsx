import React, { useState, useEffect, useRef } from 'react';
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
  const toastTimer = useRef(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'system';
  });

  // Apply Theme & Listen to System Color Scheme Changes
  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => {
      root.classList.remove('dark', 'light', 'sepia');

      if (theme === 'sepia') {
        root.classList.add('sepia');
      } else if (theme === 'light') {
        root.classList.add('light');
      } else if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.classList.add(isSystemDark ? 'dark' : 'light');
      }
    };

    applyTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      if (theme === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [theme]);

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

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const triggerToast = (msg) => {
    window.clearTimeout(toastTimer.current);
    setToastMessage(msg);
    toastTimer.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['orientation', 'publications', 'teaching', 'courseware', 'experience', 'leadership', 'opensource', 'toolkit', 'contact'];
      const scrollPos = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container relative">
      <PageTransitionCurtain isTransitioning={transitionState.active} message={transitionState.message} />
      <ScrollProgress />
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none" aria-hidden="true"></div>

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

        <main>
          <HeroSection 
            onOpenSearch={() => setIsSearchOpen(true)} 
            onOpenPresentation={() => setIsPresentationOpen(true)}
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
