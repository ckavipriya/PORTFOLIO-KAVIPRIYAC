import { useEffect, useState, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion
} from 'motion/react';
import {
  Mail,
  Github,
  Linkedin,
  X,
  ExternalLink,
  Atom,
  Server,
  Database,
  Sun,
  Moon,
  Phone,
  FileText,
  Menu,
  Check,
  Copy,
  Award,
  GraduationCap,
  Briefcase,
  Sparkles,
  MapPin,
  Calendar,
  Activity,
  MessageSquare,
  RefreshCw,
  Brain,
  Users,
  CheckCircle2,
  Search,
  Palette,
  Code2,
  Cpu,
  Wrench,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Layers,
  Bookmark,
  ArrowRight
} from 'lucide-react';

import {
  personalInfo,
  skillCategories,
  projects,
  internships,
  educationList,
  achievementsList,
  certificationsList,
  symposiaList,
  softSkillsList
} from './data/portfolioData';
import { ResumeModal } from './components/ResumeModal';
import { WelcomeModal } from './components/WelcomeModal';
import { HeroCinematicReveal } from './components/HeroCinematicReveal';
import { ProjectCard } from './components/ProjectCard';
import { RadialEntranceOverlay } from './components/RadialEntranceOverlay';
import { AttractivePreloader } from './components/AttractivePreloader';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { InteractiveContactCard } from './components/InteractiveContactCard';
import { ThemeCustomizer } from './components/ThemeCustomizer';
import { RecruiterQuickToolkit } from './components/RecruiterQuickToolkit';
import { AmbientParticles } from './components/AmbientParticles';

interface BookChapter {
  id: string;
  navLabel: string;
  chapterCode: string;
  title: string;
  subtitle: string;
  folio: string;
}

const BOOK_CHAPTERS: BookChapter[] = [
  {
    id: 'cover',
    navLabel: 'Cover',
    chapterCode: 'Cover',
    title: 'Portrait & Introduction',
    subtitle: 'Personal Monograph · Edition 2026',
    folio: '01 / 08'
  },
  {
    id: 'about',
    navLabel: 'About',
    chapterCode: 'Chapter I',
    title: 'About & Core Strengths',
    subtitle: 'Engineering philosophy, academic overview & interpersonal strengths',
    folio: '02 / 08'
  },
  {
    id: 'skills',
    navLabel: 'Skills',
    chapterCode: 'Chapter II',
    title: 'Technical Toolkit',
    subtitle: 'Core languages, backend systems, databases & developer tools',
    folio: '03 / 08'
  },
  {
    id: 'projects',
    navLabel: 'Projects',
    chapterCode: 'Chapter III',
    title: 'Selected Works',
    subtitle: 'Production platforms, visual previews & system architectures',
    folio: '04 / 08'
  },
  {
    id: 'career',
    navLabel: 'Career',
    chapterCode: 'Chapter IV',
    title: 'Experience & Education',
    subtitle: 'Industry internships & academic engineering milestones',
    folio: '05 / 08'
  },
  {
    id: 'achievements',
    navLabel: 'Milestones',
    chapterCode: 'Chapter V',
    title: 'Achievements & Milestones',
    subtitle: '39,000+ Salesforce Trailhead points, 104 badges & engineering honors',
    folio: '06 / 08'
  },
  {
    id: 'certifications',
    navLabel: 'Certifications',
    chapterCode: 'Chapter VI',
    title: 'Certifications',
    subtitle: 'NPTEL, AWS, SAP ABAP Cloud, Salesforce & Prompt Engineering',
    folio: '07 / 08'
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    chapterCode: 'Chapter VII',
    title: 'Correspondence & Dossier',
    subtitle: 'Direct channels & recruiter evaluation dossier',
    folio: '08 / 08'
  }
];

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const [introPhase, setIntroPhase] = useState<'preloader' | 'welcome' | 'transitioning' | 'revealed'>('revealed');
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [turnDirection, setTurnDirection] = useState<1 | -1>(1);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState<number | 'all'>(0);
  const [isTocOpen, setIsTocOpen] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [showRadialWipe, setShowRadialWipe] = useState(false);
  const [activeContact, setActiveContact] = useState<null | 'email' | 'github' | 'linkedin' | 'phone'>(null);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isThemeStudioOpen, setIsThemeStudioOpen] = useState(false);
  const [activeAccent, setActiveAccent] = useState<'violet' | 'cyan' | 'indigo' | 'emerald' | 'amber'>('violet');
  const [expandedArchId, setExpandedArchId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string>('all');
  const [skillSearchQuery, setSkillSearchQuery] = useState('');

  // Subtle ambient cursor glow on desktop
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const smoothCursorX = useSpring(cursorX, { stiffness: 180, damping: 28 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 180, damping: 28 });
  const cursorSpotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(139, 92, 246, 0.10), rgba(59, 130, 246, 0.05) 45%, transparent 75%)`;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY, prefersReducedMotion]);

  const goToPage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(0, Math.min(BOOK_CHAPTERS.length - 1, targetPage));
      setIsTocOpen(false);
      if (clamped === currentPage) return;
      setTurnDirection(clamped > currentPage ? 1 : -1);
      setCurrentPage(clamped);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    },
    [currentPage, prefersReducedMotion]
  );

  // Map legacy section IDs & Command Palette items to exact book chapters
  const navigateToSection = useCallback(
    (sectionId: string) => {
      const map: Record<string, number> = {
        hero: 0,
        cover: 0,
        about: 1,
        'soft-skills': 1,
        skills: 2,
        projects: 3,
        experience: 4,
        education: 4,
        career: 4,
        achievements: 5,
        certs: 6,
        certifications: 6,
        credentials: 6,
        contact: 7
      };
      const target = map[sectionId] ?? 0;
      goToPage(target);
    },
    [goToPage]
  );

  // Keyboard shortcuts: Cmd/Ctrl+K and Left/Right arrow page turning
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
        return;
      }

      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;
      if (isResumeOpen || isCommandPaletteOpen || isThemeStudioOpen || activeContact) return;
      if (document.querySelector('[data-lightbox-open="true"]')) return;
      if (introPhase !== 'revealed') return;

      if (e.key === 'ArrowRight') {
        goToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft') {
        goToPage(currentPage - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, goToPage, introPhase, isResumeOpen, isCommandPaletteOpen, isThemeStudioOpen, activeContact]);

  useEffect(() => {
    const handleLoad = () => setIsPageLoaded(true);
    if (document.readyState === 'complete') {
      setIsPageLoaded(true);
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  useEffect(() => {
    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', activeAccent);
  }, [activeAccent]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    showToast(`Copied ${label} to clipboard`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleGetStarted = (targetSection?: string) => {
    setIntroPhase('transitioning');
    setShowRadialWipe(true);
    if (targetSection) {
      setTimeout(() => {
        setIntroPhase('revealed');
        navigateToSection(targetSection);
      }, 450);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        setIntroPhase('revealed');
      }, 450);
    }
  };

  const handleReplayIntro = () => {
    setShowRadialWipe(false);
    setIntroPhase('preloader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getProficiencyInfo = (level: string) => {
    const l = level.toLowerCase();
    if (l.includes('advanced') || l.includes('core strength')) {
      return {
        rank: 1,
        percent: 94,
        textColor: 'text-blue-500 dark:text-blue-400',
        barGradient: 'from-blue-500 to-violet-500'
      };
    }
    if (l.includes('proficient')) {
      return {
        rank: 2,
        percent: 84,
        textColor: 'text-violet-500 dark:text-violet-400',
        barGradient: 'from-indigo-500 to-violet-500'
      };
    }
    return {
      rank: 3,
      percent: 74,
      textColor: 'text-slate-500 dark:text-slate-300',
      barGradient: 'from-sky-500 to-indigo-500'
    };
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'languages':
        return <Code2 size={16} className="text-blue-400" />;
      case 'concepts':
        return <Cpu size={16} className="text-violet-400" />;
      case 'frontend':
        return <Atom size={16} className="text-sky-400" />;
      case 'backend':
        return <ShieldCheck size={16} className="text-indigo-400" />;
      case 'databases':
        return <Database size={16} className="text-violet-400" />;
      case 'tools':
        return <Wrench size={16} className="text-blue-400" />;
      default:
        return <Sparkles size={16} className="text-[var(--signal)]" />;
    }
  };

  // Fast, Crisp 3D Page-Flip Variants
  const pageTurnVariants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? 48 : -48,
            rotateY: dir > 0 ? 12 : -12,
            scale: 0.985,
            transformPerspective: 2400
          },
    center: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      scale: 1,
      transformPerspective: 2400,
      transition: prefersReducedMotion
        ? { duration: 0.01 }
        : {
            duration: 0.3,
            ease: [0.16, 1, 0.3, 1]
          }
    },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir > 0 ? -48 : 48,
            rotateY: dir > 0 ? -12 : 12,
            scale: 0.985,
            transformPerspective: 2400,
            transition: {
              duration: 0.18,
              ease: [0.4, 0, 1, 1]
            }
          }
  };

  const contactContent = {
    email: {
      title: 'Email Me',
      desc: 'Feel free to reach out directly for full-stack opportunities, project inquiries, or collaborations.',
      action: 'Send an Email',
      link: `mailto:${personalInfo.email}`,
      value: personalInfo.email
    },
    phone: {
      title: 'Call Direct',
      desc: 'Available during standard business hours for recruitment discussions and technical screenings.',
      action: 'Call Now',
      link: `tel:${personalInfo.rawPhone}`,
      value: personalInfo.phone
    },
    github: {
      title: 'GitHub Profile',
      desc: 'Explore my source repositories, algorithmic solutions, and production architectures.',
      action: 'Open GitHub Profile',
      link: personalInfo.github,
      value: personalInfo.githubUsername
    },
    linkedin: {
      title: 'LinkedIn Profile',
      desc: 'Connect professionally on LinkedIn to review recommendations and career updates.',
      action: 'Connect on LinkedIn',
      link: personalInfo.linkedin,
      value: personalInfo.linkedinName
    }
  };

  const activeChapter = BOOK_CHAPTERS[currentPage];
  const bookProgress = ((currentPage + 1) / BOOK_CHAPTERS.length) * 100;

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Top Book Reading Progress Ribbon */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--line)] z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500"
          animate={{ width: `${bookProgress}%` }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Ambient Particle Field in Dark Mode */}
      {isDarkTheme && (
        <div className="fixed inset-0 pointer-events-none z-0 opacity-65">
          <AmbientParticles count={32} />
        </div>
      )}

      {/* Subtle Desktop Cursor Glow */}
      {!prefersReducedMotion && isDarkTheme && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-0 hidden lg:block"
          style={{ background: cursorSpotlight }}
        />
      )}

      {/* Subtle Perspective Grid Texture */}
      <div className="texture" />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 16, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-50 px-5 py-2.5 rounded-xl bg-[var(--ink)] text-[var(--paper)] text-xs font-mono font-medium shadow-2xl flex items-center gap-2 border border-[var(--line)]"
          >
            <Check size={14} className="text-blue-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Dialog Modal */}
      <AnimatePresence>
        {activeContact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
            onClick={() => setActiveContact(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              className="bg-[var(--paper-2)] rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative border border-[var(--line)]"
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 p-2 text-[var(--slate)] hover:text-[var(--ink)] hover:bg-[var(--paper-3)] rounded-full transition-colors cursor-pointer"
                onClick={() => setActiveContact(null)}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[var(--signal-dim)] text-[var(--signal)]">
                  {activeContact === 'email' && <Mail size={22} />}
                  {activeContact === 'phone' && <Phone size={22} />}
                  {activeContact === 'github' && <Github size={22} />}
                  {activeContact === 'linkedin' && <Linkedin size={22} />}
                </div>
                <div>
                  <h2 className="text-xl font-bold font-display text-[var(--ink)]">
                    {contactContent[activeContact].title}
                  </h2>
                  <span className="text-xs font-mono text-[var(--signal)]">Verified Direct Channel</span>
                </div>
              </div>

              <p className="text-[var(--slate)] mb-5 text-sm leading-relaxed">
                {contactContent[activeContact].desc}
              </p>

              <div className="flex items-center justify-between bg-[var(--paper-3)] p-3.5 rounded-xl border border-[var(--line)] font-mono text-sm mb-6 text-[var(--ink)]">
                <span className="truncate mr-2 select-all">{contactContent[activeContact].value}</span>
                <button
                  onClick={() => handleCopy(contactContent[activeContact].value, activeContact)}
                  className="p-1.5 rounded-lg text-[var(--slate)] hover:text-[var(--signal)] hover:bg-[var(--paper-2)] transition-colors cursor-pointer shrink-0"
                  title="Copy value"
                >
                  {copiedKey === activeContact ? <Check size={16} className="text-blue-400" /> : <Copy size={16} />}
                </button>
              </div>

              <a
                href={contactContent[activeContact].link}
                target={activeContact === 'email' || activeContact === 'phone' ? '_self' : '_blank'}
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all shadow-md text-sm"
              >
                <span>{contactContent[activeContact].action}</span>
                <ExternalLink size={15} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resume Viewer Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Developer Command Palette Modal (Cmd+K) */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigateSection={navigateToSection}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={type => setActiveContact(type)}
        isDarkTheme={isDarkTheme}
        onToggleTheme={() => setIsDarkTheme(!isDarkTheme)}
        onOpenThemeStudio={() => setIsThemeStudioOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      {/* Portfolio Design Studio & Accent Customizer */}
      <ThemeCustomizer
        isOpen={isThemeStudioOpen}
        onClose={() => setIsThemeStudioOpen(false)}
        isDarkTheme={isDarkTheme}
        onToggleTheme={() => setIsDarkTheme(!isDarkTheme)}
        activeAccent={activeAccent}
        onChangeAccent={accent => {
          setActiveAccent(accent);
          showToast(`Applied ${accent.toUpperCase()} accent palette`);
        }}
      />

      {/* Replayable Cinematic Preloader & Welcome Flow */}
      <AnimatePresence>
        {introPhase === 'preloader' && (
          <AttractivePreloader
            isPageLoaded={isPageLoaded}
            onComplete={() => setIntroPhase('welcome')}
            onSkip={() => handleGetStarted()}
          />
        )}
      </AnimatePresence>

      <WelcomeModal
        isOpen={introPhase === 'welcome'}
        onStart={handleGetStarted}
        isPageLoaded={isPageLoaded}
        onViewResume={() => {
          handleGetStarted();
          setTimeout(() => setIsResumeOpen(true), 500);
        }}
      />

      <RadialEntranceOverlay
        isActive={showRadialWipe || introPhase === 'transitioning'}
        isPageLoaded={isPageLoaded}
        onComplete={() => setShowRadialWipe(false)}
      />

      {/* Floating Glassmorphic Book Bookmark Navbar */}
      <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 lg:px-10 pointer-events-none">
        <div className="max-w-7xl mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-2.5 rounded-2xl glass-panel transition-all">
            {/* Left: Monograph Title */}
            <button
              onClick={() => goToPage(0)}
              className="flex items-center gap-2.5 cursor-pointer group whitespace-nowrap shrink-0 text-left"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white font-display font-bold text-xs flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                KC
              </span>
              <span className="font-display font-semibold text-sm sm:text-[15px] text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors">
                {personalInfo.name}
              </span>
            </button>

            {/* Right: Book Chapter Tabs + Theme + Resume */}
            <div className="flex items-center gap-3 sm:gap-4">
              <nav className="hidden lg:flex items-center gap-0.5" aria-label="Book Chapter Navigation">
                {BOOK_CHAPTERS.map((chapter, idx) => {
                  const active = currentPage === idx;
                  return (
                    <button
                      key={chapter.id}
                      onClick={() => goToPage(idx)}
                      className={`relative px-2.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active ? 'text-[var(--ink)]' : 'text-[var(--slate)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{chapter.navLabel}</span>
                      {active && (
                        <motion.span
                          layoutId="bookBookmark"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-semibold transition-all shadow-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileText size={14} />
                  <span>Resume</span>
                </button>

                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 rounded-xl border border-[var(--line)] text-[var(--ink)] cursor-pointer"
                  aria-label="Toggle Chapter Index"
                >
                  {isMobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Chapter Index Drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="lg:hidden mt-2 p-3 rounded-2xl glass-panel shadow-2xl space-y-2"
              >
                <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
                  {BOOK_CHAPTERS.map((chapter, idx) => (
                    <button
                      key={chapter.id}
                      onClick={() => {
                        goToPage(idx);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`py-2 px-3 rounded-xl text-left transition-colors cursor-pointer flex items-center justify-between ${
                        currentPage === idx
                          ? 'bg-[var(--signal-dim)] text-[var(--signal)] font-bold'
                          : 'text-[var(--slate)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{chapter.navLabel}</span>
                      <span className="text-[10px] opacity-70">0{idx + 1}</span>
                    </button>
                  ))}
                </div>
                <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2 text-xs font-mono">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsCommandPaletteOpen(true);
                    }}
                    className="flex-1 py-2 px-3 rounded-xl border border-[var(--line)] text-[var(--slate)] hover:text-[var(--ink)] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Search size={13} />
                    <span>Commands (⌘K)</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsThemeStudioOpen(true);
                    }}
                    className="flex-1 py-2 px-3 rounded-xl border border-[var(--line)] text-[var(--slate)] hover:text-[var(--ink)] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Palette size={13} />
                    <span>Theme Studio</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* INTERACTIVE 3D EDITORIAL BOOK STAGE */}
      <main
        className={`relative z-10 flex-1 pt-20 pb-10 px-3 sm:px-6 lg:px-10 transition-opacity duration-500 ${
          introPhase === 'welcome' || introPhase === 'preloader'
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100'
        }`}
      >
        <div className="max-w-[1360px] mx-auto relative flex items-center">
          {/* Desktop Left Side Page-Turn Arrow */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 0}
            aria-label="Previous Book Page"
            title="Previous Page (←)"
            className={`hidden xl:flex items-center justify-center w-11 h-11 rounded-full glass-panel mr-5 shrink-0 transition-all ${
              currentPage === 0
                ? 'opacity-20 cursor-not-allowed'
                : 'hover:border-[var(--signal)] hover:text-[var(--signal)] hover:-translate-x-0.5 cursor-pointer shadow-lg'
            }`}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Bound Hardcover Book Shell + Physical Edge Tabs */}
          <div className="flex-1 min-w-0 book-perspective relative">
            {/* Silk Bookmark Ribbon hanging from Top Binding Seam */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-2 left-10 lg:left-1/2 lg:-translate-x-1/2 z-30 pointer-events-none"
            >
              <div className="w-6 h-10 bg-gradient-to-b from-blue-600 via-indigo-600 to-violet-600 shadow-lg relative flex items-start justify-center pt-1.5 rounded-t-sm">
                <div className="w-px h-5 bg-white/30" />
                <div
                  className="absolute -bottom-2 left-0 right-0 h-2.5"
                  style={{
                    background: 'var(--paper-2)',
                    clipPath: 'polygon(0 100%, 50% 0, 100% 100%)'
                  }}
                />
              </div>
            </div>

            {/* Stepped Physical Book-Edge Chapter Tabs (Right Margin on Desktop) */}
            <div
              className="hidden 2xl:flex flex-col gap-1.5 absolute -right-[46px] top-20 z-20"
              aria-label="Physical Chapter Index Tabs"
            >
              {BOOK_CHAPTERS.map((chap, idx) => {
                const isActive = currentPage === idx;
                return (
                  <button
                    key={chap.id}
                    onClick={() => goToPage(idx)}
                    title={`${chap.chapterCode}: ${chap.title}`}
                    className={`group flex items-center gap-1.5 pl-3 pr-2.5 py-2 rounded-r-xl border border-l-0 text-[11px] font-mono transition-all cursor-pointer shadow-md ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent translate-x-1 font-bold'
                        : 'bg-[var(--paper-2)] text-[var(--slate)] border-[var(--line)] hover:text-[var(--ink)] hover:translate-x-1'
                    }`}
                  >
                    <span className="tabular-nums">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="book-cover-frame">
              <div className="book-shell overflow-hidden">
                {/* Running Monograph Header Bar */}
                <div className="relative z-20 px-5 sm:px-8 lg:px-10 py-3.5 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[var(--slate)] bg-[var(--paper-3)]/55">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen size={14} className="text-[var(--signal)] shrink-0" />
                    <span className="uppercase tracking-wider font-semibold text-[var(--ink)] whitespace-nowrap">
                      {activeChapter.chapterCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-editorial italic text-sm text-[var(--ink)]/90 truncate">
                      {activeChapter.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-2.5 tabular-nums">
                    <button
                      onClick={() => setIsTocOpen(prev => !prev)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isTocOpen
                          ? 'bg-[var(--signal-dim)] border-[var(--signal)]/50 text-[var(--signal)] font-semibold'
                          : 'border-[var(--line)] hover:border-[var(--signal)]/40 text-[var(--slate)] hover:text-[var(--ink)] bg-[var(--paper-2)]/70'
                      }`}
                    >
                      <Bookmark size={12} className="text-[var(--signal)]" />
                      <span>Contents</span>
                    </button>

                    <button
                      onClick={() => setIsDarkTheme(!isDarkTheme)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--line)] hover:border-[var(--signal)]/40 text-[var(--slate)] hover:text-[var(--ink)] bg-[var(--paper-2)]/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      aria-label="Toggle Dark/Light Paper"
                      title={isDarkTheme ? 'Switch to Ivory Light Paper' : 'Switch to Midnight Dark Paper'}
                    >
                      {isDarkTheme ? <Sun size={12} className="text-amber-300" /> : <Moon size={12} className="text-indigo-500" />}
                      <span className="hidden md:inline">{isDarkTheme ? 'Midnight' : 'Ivory'}</span>
                    </button>

                    <button
                      onClick={() => setIsCommandPaletteOpen(true)}
                      className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--line)] hover:border-[var(--signal)]/40 text-[var(--slate)] hover:text-[var(--ink)] bg-[var(--paper-2)]/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      title="Open Command Console (⌘K)"
                    >
                      <Search size={11} />
                      <span>⌘K</span>
                    </button>

                    <span className="font-semibold text-blue-500 dark:text-blue-400 pl-1 whitespace-nowrap">
                      Folio {activeChapter.folio}
                    </span>
                  </div>
                </div>

                {/* Expandable Monograph Table of Contents Drawer */}
                <AnimatePresence>
                  {isTocOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-b border-[var(--line)] bg-[var(--paper-3)]/80 backdrop-blur-xl"
                    >
                      <div className="p-5 sm:p-7">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--signal)] font-semibold">
                              Monograph Directory
                            </div>
                            <h3 className="text-lg font-display font-bold text-[var(--ink)]">
                              Table of Contents
                            </h3>
                          </div>
                          <button
                            onClick={() => setIsTocOpen(false)}
                            className="p-1.5 rounded-lg text-[var(--slate)] hover:text-[var(--ink)] hover:bg-[var(--paper-2)] cursor-pointer"
                            aria-label="Close Contents"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                          {BOOK_CHAPTERS.map((chap, idx) => {
                            const active = currentPage === idx;
                            return (
                              <button
                                key={chap.id}
                                onClick={() => goToPage(idx)}
                                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                                  active
                                    ? 'bg-[var(--signal-dim)] border-[var(--signal)] shadow-sm'
                                    : 'bg-[var(--paper-2)] border-[var(--line)] hover:border-[var(--signal)]/50'
                                }`}
                              >
                                <div className="flex items-center justify-between text-[10px] font-mono">
                                  <span className={active ? 'text-[var(--signal)] font-bold' : 'text-[var(--slate)]'}>
                                    {chap.chapterCode}
                                  </span>
                                  <span className="text-[var(--slate)] tabular-nums">{chap.folio}</span>
                                </div>
                                <div className="font-display font-bold text-xs text-[var(--ink)]">
                                  {chap.title}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Animated 3D Page Flip Container */}
                <AnimatePresence mode="wait" custom={turnDirection}>
                  <motion.div
                    key={activeChapter.id}
                    custom={turnDirection}
                    variants={pageTurnVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full relative"
                  >
                    {/* Subtle Specular Page-Turn Light Sweep */}
                    {!prefersReducedMotion && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: turnDirection > 0 ? '45%' : '-45%', opacity: 0.36 }}
                        animate={{ x: turnDirection > 0 ? '-100%' : '100%', opacity: 0 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-y-0 w-1/2 pointer-events-none z-20"
                        style={{
                          background:
                            'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%)'
                        }}
                      />
                    )}

                    {/* ==================== PAGE 01: DUAL-LEAF COLLECTOR'S MONOGRAPH COVER ==================== */}
                    {currentPage === 0 && (
                      <HeroCinematicReveal
                        isRevealed={introPhase === 'revealed' || introPhase === 'transitioning'}
                        onExploreWork={() => goToPage(3)}
                        onViewResume={() => setIsResumeOpen(true)}
                        onContactMe={() => goToPage(7)}
                        onOpenContact={type => setActiveContact(type)}
                        onOpenCommands={() => setIsCommandPaletteOpen(true)}
                        chapters={BOOK_CHAPTERS}
                        onSelectChapter={goToPage}
                      />
                    )}

                    {/* ==================== PAGE 02: CHAPTER I — ABOUT & SOFT SKILLS (2-PAGE SPREAD) ==================== */}
                    {currentPage === 1 && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 book-spine-gutter">
                        {/* Left Page: Engineering Focus, Core Pillars & Academic Overview */}
                        <div className="p-6 sm:p-8 lg:p-11 flex flex-col justify-between gap-6 border-b lg:border-b-0 border-[var(--line)]">
                          <div className="space-y-6">
                            <div>
                              <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-medium mb-1">
                                p. 02 · Chapter I
                              </div>
                              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                                About &amp; <span className="font-editorial italic font-semibold text-gradient-electric">Engineering Focus</span>
                              </h2>
                              <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
                            </div>

                            <div className="space-y-4 text-sm sm:text-[15px] text-[var(--slate)] leading-relaxed">
                              <p className="editorial-dropcap">
                                I am a final-year <strong className="text-[var(--ink)]">Computer &amp; Communication Engineering</strong> undergraduate at <strong className="text-[var(--ink)]">VSB Engineering College, Karur</strong> (CGPA: 7.5), passionate about building production-grade, reliable software systems.
                              </p>
                              <p>
                                My technical foundation centers on <strong className="text-[var(--ink)]">Node.js &amp; Express.js</strong>, <strong className="text-[var(--ink)]">REST API engineering</strong>, <strong className="text-[var(--ink)]">SQL / MySQL databases</strong>, and interactive <strong className="text-[var(--ink)]">React.js web applications</strong>. I focus on writing modular, well-structured backend logic, designing normalized relational schemas, and delivering clean, responsive user interfaces.
                              </p>
                              <p>
                                I have gained real-world software engineering experience through internships at <strong className="text-[var(--ink)]">Infosys (WasteZero Platform - Internship 6.0)</strong> and <strong className="text-[var(--ink)]">Next Logic Software Co.</strong> Additionally, I have solved 150+ algorithmic problems on LeetCode, achieved 39,000+ Salesforce Trailhead points (104 badges), and earned certifications including NPTEL Programming in Java and AWS Cloud Foundations.
                              </p>
                            </div>

                            {/* 3 Core Engineering Pillars */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="surface-card p-4">
                                <div className="w-8 h-8 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center mb-2.5">
                                  <Server size={16} />
                                </div>
                                <h3 className="font-display font-bold text-xs text-[var(--ink)] mb-1">Robust Backend</h3>
                                <p className="text-[11px] text-[var(--slate)] leading-relaxed">
                                  Node.js &amp; Express.js runtime and modular RESTful APIs.
                                </p>
                              </div>
                              <div className="surface-card p-4">
                                <div className="w-8 h-8 rounded-lg bg-violet-500/15 text-violet-400 flex items-center justify-center mb-2.5">
                                  <Database size={16} />
                                </div>
                                <h3 className="font-display font-bold text-xs text-[var(--ink)] mb-1">Optimized Data</h3>
                                <p className="text-[11px] text-[var(--slate)] leading-relaxed">
                                  Normalized relational schemas &amp; SQL indexing.
                                </p>
                              </div>
                              <div className="surface-card p-4">
                                <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center mb-2.5">
                                  <Atom size={16} />
                                </div>
                                <h3 className="font-display font-bold text-xs text-[var(--ink)] mb-1">Modern UI</h3>
                                <p className="text-[11px] text-[var(--slate)] leading-relaxed">
                                  Interactive React components &amp; responsive layouts.
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Academic Overview Colophon Box */}
                          <div className="p-5 rounded-2xl bg-[var(--paper-3)]/70 border border-[var(--line)] space-y-3">
                            <div className="flex items-center justify-between text-xs font-mono pb-2.5 border-b border-[var(--line)]">
                              <span className="font-bold uppercase tracking-wider text-[var(--signal)]">Academic Overview</span>
                              <span className="font-bold text-gradient-electric tabular-nums">CGPA: 7.5 / 10</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                              <div>
                                <span className="text-[10px] font-mono uppercase text-[var(--slate)]">Degree</span>
                                <div className="font-semibold text-[var(--ink)] mt-0.5">{personalInfo.department}</div>
                              </div>
                              <div>
                                <span className="text-[10px] font-mono uppercase text-[var(--slate)]">Institution</span>
                                <div className="font-semibold text-[var(--ink)] mt-0.5">{personalInfo.college}</div>
                              </div>
                              <div>
                                <span className="text-[10px] font-mono uppercase text-[var(--slate)]">Location</span>
                                <div className="font-semibold text-[var(--ink)] mt-0.5">{personalInfo.location}</div>
                              </div>
                              <div>
                                <span className="text-[10px] font-mono uppercase text-[var(--slate)]">Languages</span>
                                <div className="font-semibold text-[var(--ink)] mt-0.5">English (Professional), Tamil (Native)</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Page: Soft Skills & Core Strengths */}
                        <div className="p-6 sm:p-8 lg:p-11 flex flex-col justify-between gap-6">
                          <div className="space-y-5">
                            <div>
                              <div className="text-xs font-mono text-violet-500 dark:text-violet-400 font-medium mb-1">
                                p. 03 · Core Strengths
                              </div>
                              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                                Soft Skills &amp; <span className="font-editorial italic font-semibold text-gradient-electric">Synergy</span>
                              </h2>
                              <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full" />
                            </div>

                            <div className="space-y-4">
                              {softSkillsList.map((skill, idx) => {
                                const icon =
                                  skill.iconType === 'communication' ? (
                                    <MessageSquare size={17} className="text-[var(--signal)]" />
                                  ) : skill.iconType === 'adaptability' ? (
                                    <RefreshCw size={17} className="text-[var(--signal)]" />
                                  ) : skill.iconType === 'problemSolving' ? (
                                    <Brain size={17} className="text-[var(--signal)]" />
                                  ) : (
                                    <Users size={17} className="text-[var(--signal)]" />
                                  );

                                return (
                                  <div key={idx} className="surface-card p-5 space-y-2.5">
                                    <div className="flex items-center gap-3">
                                      <div className="p-2 rounded-xl bg-[var(--signal-dim)] shrink-0">
                                        {icon}
                                      </div>
                                      <div>
                                        <h3 className="font-display font-bold text-sm sm:text-base text-[var(--ink)]">
                                          {skill.name}
                                        </h3>
                                        <div className="text-[11px] font-mono text-[var(--slate)]">
                                          {skill.category}
                                        </div>
                                      </div>
                                    </div>
                                    <p className="text-xs text-[var(--slate)] leading-relaxed">
                                      {skill.summary}
                                    </p>
                                    <ul className="space-y-1 text-xs text-[var(--slate)] pt-2 border-t border-[var(--line)]">
                                      {skill.bulletPoints.map((bp, bIdx) => (
                                        <li key={bIdx} className="flex items-start gap-2">
                                          <span className="text-[var(--signal)] font-bold">•</span>
                                          <span>{bp}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3 pt-2">
                            <button
                              onClick={() => setIsResumeOpen(true)}
                              className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-mono font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <FileText size={14} />
                              <span>View Verified Resume</span>
                            </button>
                            <button
                              onClick={() => goToPage(7)}
                              className="flex-1 py-2.5 px-4 rounded-xl bg-[var(--paper-3)] hover:border-[var(--signal)] text-[var(--ink)] border border-[var(--line)] text-xs font-mono font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <Mail size={14} className="text-[var(--signal)]" />
                              <span>Open Contact Page</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ==================== PAGE 03: CHAPTER II — TECHNICAL TOOLKIT ==================== */}
                    {currentPage === 2 && (
                      <div className="p-6 sm:p-8 lg:p-12 space-y-7">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
                          <div>
                            <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-medium mb-1">
                              p. 04 – 05 · Chapter II
                            </div>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[var(--ink)]">
                              Technical Toolkit &amp; <span className="font-editorial italic font-semibold text-gradient-electric">Skills</span>
                            </h2>
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--slate)] max-w-md md:text-right">
                            Core languages, backend systems, database layers &amp; developer tools
                          </p>
                        </div>

                        {/* Domain Filter Bar + Search */}
                        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                          <div className="flex items-center gap-1.5 flex-wrap bg-[var(--paper-3)]/80 p-1.5 rounded-2xl border border-[var(--line)]">
                            {[
                              { id: 'all', label: 'All Domains' },
                              { id: 'languages', label: 'Languages' },
                              { id: 'backend', label: 'Backend & Security' },
                              { id: 'frontend', label: 'Frontend' },
                              { id: 'databases', label: 'Databases' },
                              { id: 'concepts', label: 'Concepts' },
                              { id: 'tools', label: 'Tools' }
                            ].map(tab => (
                              <button
                                key={tab.id}
                                onClick={() => setSelectedSkillFilter(tab.id)}
                                className={`text-xs font-mono px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                                  selectedSkillFilter === tab.id
                                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-sm'
                                    : 'text-[var(--slate)] hover:text-[var(--ink)]'
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>

                          <div className="relative min-w-[230px]">
                            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--slate)]" />
                            <input
                              type="text"
                              value={skillSearchQuery}
                              onChange={e => setSkillSearchQuery(e.target.value)}
                              placeholder="Filter skills (e.g. Node, SQL)..."
                              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[var(--paper-3)] border border-[var(--line)] text-xs text-[var(--ink)] placeholder-[var(--slate)] focus:outline-hidden focus:border-[var(--signal)] font-mono"
                            />
                          </div>
                        </div>

                        {/* Categorized Technology Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                          {skillCategories
                            .map(cat => {
                              if (selectedSkillFilter !== 'all' && cat.category !== selectedSkillFilter) {
                                return null;
                              }
                              const q = skillSearchQuery.toLowerCase().trim();
                              if (!q) return cat;
                              const matchingSkills = cat.skills.filter(
                                s =>
                                  s.name.toLowerCase().includes(q) ||
                                  s.description.toLowerCase().includes(q) ||
                                  s.level.toLowerCase().includes(q)
                              );
                              if (matchingSkills.length === 0) return null;
                              return { ...cat, skills: matchingSkills };
                            })
                            .filter((cat): cat is typeof skillCategories[0] => cat !== null)
                            .map((cat, idx) => {
                              const sortedSkills = [...cat.skills].sort(
                                (a, b) => getProficiencyInfo(a.level).rank - getProficiencyInfo(b.level).rank
                              );

                              return (
                                <div key={idx} className="surface-card p-5 sm:p-6 flex flex-col justify-between">
                                  <div>
                                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--line)]">
                                      <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-lg bg-[var(--signal-dim)] flex items-center justify-center">
                                          {getCategoryIcon(cat.category)}
                                        </div>
                                        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--ink)]">
                                          {cat.title}
                                        </h3>
                                      </div>
                                      <span className="text-[11px] font-mono text-[var(--slate)] tabular-nums">
                                        {cat.skills.length} skills
                                      </span>
                                    </div>

                                    <div className="space-y-4">
                                      {sortedSkills.map((skill, sIdx) => {
                                        const pInfo = getProficiencyInfo(skill.level);
                                        return (
                                          <div key={sIdx} className="text-xs">
                                            <div className="flex items-center justify-between gap-2 mb-1.5">
                                              <span className="font-semibold text-[var(--ink)] font-display text-sm">
                                                {skill.name}
                                              </span>
                                              <span className={`text-[11px] font-mono font-medium ${pInfo.textColor}`}>
                                                {skill.level}
                                              </span>
                                            </div>

                                            <div className="w-full h-1.5 rounded-full bg-[var(--paper-3)] overflow-hidden mb-1.5">
                                              <motion.div
                                                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{
                                                  duration: 0.65,
                                                  delay: 0.08 * idx + 0.05 * sIdx,
                                                  ease: [0.16, 1, 0.3, 1]
                                                }}
                                                className={`h-full origin-left bg-gradient-to-r ${pInfo.barGradient} rounded-full`}
                                                style={{ width: `${pInfo.percent}%` }}
                                              />
                                            </div>

                                            <p className="text-[11.5px] text-[var(--slate)] leading-relaxed">
                                              {skill.description}
                                            </p>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    )}

                    {/* ==================== PAGE 04: CHAPTER III — SELECTED PROJECTS ==================== */}
                    {currentPage === 3 && (
                      <div className="p-6 sm:p-8 lg:p-12 space-y-7">
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
                          <div>
                            <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-medium mb-1">
                              p. 06 – 07 · Chapter III
                            </div>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[var(--ink)]">
                              Selected <span className="font-editorial italic font-semibold text-gradient-electric">Full-Stack Works</span>
                            </h2>
                          </div>

                          {/* Project Folio Plate Selector with Miniature Thumbnails */}
                          <div className="flex flex-wrap items-center gap-2 bg-[var(--paper-3)]/80 p-1.5 rounded-2xl border border-[var(--line)]">
                            {projects.map((proj, idx) => {
                              const active = selectedProjectIdx === idx;
                              return (
                                <button
                                  key={proj.id}
                                  onClick={() => setSelectedProjectIdx(idx)}
                                  className={`inline-flex items-center gap-2 text-xs font-mono px-2.5 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                                    active
                                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-sm'
                                      : 'text-[var(--slate)] hover:text-[var(--ink)]'
                                  }`}
                                >
                                  {proj.imageUrl && (
                                    <img
                                      src={proj.imageUrl}
                                      alt=""
                                      referrerPolicy="no-referrer"
                                      className="w-5 h-5 rounded-md object-cover border border-white/20 shrink-0"
                                    />
                                  )}
                                  <span>0{idx + 1}. {proj.title.split('-')[0].trim()}</span>
                                </button>
                              );
                            })}
                            <button
                              onClick={() => setSelectedProjectIdx('all')}
                              className={`text-xs font-mono px-3 py-1.5 rounded-xl transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                                selectedProjectIdx === 'all'
                                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-sm'
                                  : 'text-[var(--slate)] hover:text-[var(--ink)]'
                              }`}
                            >
                              <Layers size={12} />
                              <span>All Plates</span>
                            </button>
                          </div>
                        </div>

                        {/* Subtle Engineering Benchmark Summary */}
                        <div className="p-4 sm:p-5 rounded-2xl glass-panel flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-[var(--signal-dim)] text-[var(--signal)] flex items-center justify-center shrink-0">
                              <Activity size={17} />
                            </div>
                            <div>
                              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--signal)]">
                                Architecture &amp; Reliability SLA
                              </div>
                              <div className="text-sm font-display font-semibold text-[var(--ink)]">
                                High-Throughput Benchmarks &amp; Production-Hardened REST Services
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-5 flex-wrap text-xs font-mono tabular-nums">
                            <div>
                              <span className="text-[10px] uppercase text-[var(--slate)] block">Average P95</span>
                              <span className="font-bold text-blue-500 dark:text-blue-400">&lt; 110ms Latency</span>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase text-[var(--slate)] block">Throughput</span>
                              <span className="font-bold text-[var(--ink)]">10,000+ Concurrent</span>
                            </div>
                            <div>
                              <span className="text-[10px] uppercase text-[var(--slate)] block">Security</span>
                              <span className="font-bold text-violet-500 dark:text-violet-400">JWT Stateless RBAC</span>
                            </div>
                          </div>
                        </div>

                        {/* Selected Project Plate(s) */}
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={String(selectedProjectIdx)}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="space-y-7"
                          >
                            {(selectedProjectIdx === 'all' ? projects : [projects[selectedProjectIdx]]).map(project => (
                              <ProjectCard
                                key={project.id}
                                project={project}
                                isExpandedArch={expandedArchId === project.id}
                                onToggleArch={() => setExpandedArchId(expandedArchId === project.id ? null : project.id)}
                              />
                            ))}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    )}

                    {/* ==================== PAGE 05: CHAPTER IV — EXPERIENCE & EDUCATION (2-PAGE SPREAD) ==================== */}
                    {currentPage === 4 && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 book-spine-gutter">
                        {/* Left Page: Internship Experience */}
                        <div className="p-6 sm:p-8 lg:p-11 space-y-6 border-b lg:border-b-0 border-[var(--line)]">
                          <div>
                            <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-medium mb-1">
                              p. 08 · Industry Delivery
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                              Internship <span className="font-editorial italic font-semibold text-gradient-electric">Experience</span>
                            </h2>
                            <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
                          </div>

                          <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-violet-500 before:to-transparent">
                            {internships.map(job => (
                              <div key={job.id} className="relative surface-card p-5 sm:p-6">
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-[25px] top-6 w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 ring-4 ring-[var(--paper-2)]"
                                />

                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                                  <div>
                                    <h3 className="text-lg font-bold text-[var(--ink)] font-display flex items-center gap-2">
                                      <Briefcase size={17} className="text-[var(--signal)] shrink-0" />
                                      <span>{job.company}</span>
                                    </h3>
                                    <div className="text-sm font-medium text-blue-500 dark:text-blue-400 mt-0.5">
                                      {job.role}
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--slate)] mt-1">
                                      <MapPin size={12} className="text-[var(--signal)]" />
                                      <span>
                                        {job.id === 'infosys' || job.location.toLowerCase().includes('online')
                                          ? 'Online Mode'
                                          : job.location}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--slate)] shrink-0 tabular-nums">
                                    <Calendar size={12} className="text-[var(--signal)]" />
                                    <span>{job.period}</span>
                                  </div>
                                </div>

                                <p className="text-xs text-[var(--slate)] mb-3">{job.summary}</p>

                                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[var(--ink)]">
                                  {job.points.map((pt, pIdx) => (
                                    <li key={pIdx} className="leading-relaxed flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)] mt-1.5 shrink-0" />
                                      <span>{pt}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right Page: Academic Education */}
                        <div className="p-6 sm:p-8 lg:p-11 space-y-6">
                          <div>
                            <div className="text-xs font-mono text-violet-500 dark:text-violet-400 font-medium mb-1">
                              p. 09 · Collegiate History
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                              Academic <span className="font-editorial italic font-semibold text-gradient-electric">Education</span>
                            </h2>
                            <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full" />
                          </div>

                          <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-violet-500 before:via-blue-500 before:to-transparent">
                            {educationList.map((edu, idx) => (
                              <div key={idx} className="relative surface-card p-5 sm:p-6">
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-[25px] top-6 w-3 h-3 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 ring-4 ring-[var(--paper-2)]"
                                />

                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                                  <div>
                                    <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] font-display flex items-center gap-2">
                                      <GraduationCap size={18} className="text-[var(--signal)] shrink-0" />
                                      <span>{edu.degree}</span>
                                    </h3>
                                    <div className="text-xs sm:text-sm font-medium text-[var(--slate)] mt-1">
                                      {edu.institution}, {edu.location}
                                    </div>
                                  </div>
                                  <div className="sm:text-right font-mono tabular-nums shrink-0">
                                    <div className="text-sm font-bold text-blue-500 dark:text-blue-400">
                                      {edu.scoreLabel}: {edu.score}
                                    </div>
                                    <div className="text-xs text-[var(--slate)] mt-0.5">{edu.period}</div>
                                  </div>
                                </div>

                                {edu.highlights && (
                                  <ul className="mt-4 pt-3 border-t border-[var(--line)] space-y-1.5 text-xs text-[var(--slate)]">
                                    {edu.highlights.map((hl, hIdx) => (
                                      <li key={hIdx} className="flex items-start gap-2">
                                        <CheckCircle2 size={13} className="text-[var(--signal)] shrink-0 mt-0.5" />
                                        <span>{hl}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ==================== PAGE 06: CHAPTER V — ACHIEVEMENTS & MILESTONES (2-PAGE SPREAD) ==================== */}
                    {currentPage === 5 && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 book-spine-gutter">
                        {/* Left Page: Headline Quantitative Milestones */}
                        <div className="p-6 sm:p-8 lg:p-11 space-y-6 border-b lg:border-b-0 border-[var(--line)]">
                          <div>
                            <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-medium mb-1">
                              p. 10 · Honors &amp; Milestones
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                              Milestones &amp; <span className="font-editorial italic font-semibold text-gradient-electric">Achievements</span>
                            </h2>
                            <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
                          </div>

                          <div className="space-y-4">
                            {achievementsList.slice(0, 2).map((ach, idx) => (
                              <div key={idx} className="surface-card p-6 flex flex-col justify-between">
                                <div className="flex items-start justify-between gap-4">
                                  <div>
                                    <span className="font-display font-bold text-3xl sm:text-4xl text-gradient-electric tabular-nums block">
                                      {ach.number}
                                    </span>
                                    <div className="font-display font-bold text-base text-[var(--ink)] mt-2">
                                      {ach.label}
                                    </div>
                                    <div className="text-xs font-mono text-[var(--signal)] mt-1 font-medium">
                                      {ach.badge}
                                    </div>
                                  </div>
                                  <div className="w-10 h-10 rounded-xl bg-[var(--signal-dim)] text-[var(--signal)] flex items-center justify-center shrink-0">
                                    <Award size={19} />
                                  </div>
                                </div>
                                <p className="text-xs sm:text-[13px] text-[var(--slate)] mt-4 leading-relaxed border-t border-[var(--line)] pt-3">
                                  {ach.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right Page: Industry & Conference Recognition + Certifications Link */}
                        <div className="p-6 sm:p-8 lg:p-11 flex flex-col justify-between gap-6">
                          <div className="space-y-6">
                            <div>
                              <div className="text-xs font-mono text-violet-500 dark:text-violet-400 font-medium mb-1">
                                p. 11 · Engineering Recognition
                              </div>
                              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                                Spotlights &amp; <span className="font-editorial italic font-semibold text-gradient-electric">Impact</span>
                              </h2>
                              <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full" />
                            </div>

                            <div className="space-y-4">
                              {achievementsList.slice(2).map((ach, idx) => (
                                <div key={idx} className="surface-card p-6 flex flex-col justify-between">
                                  <div>
                                    <span className="font-display font-bold text-2xl sm:text-3xl text-gradient-electric block">
                                      {ach.number}
                                    </span>
                                    <div className="font-display font-bold text-base text-[var(--ink)] mt-2">
                                      {ach.label}
                                    </div>
                                    <div className="text-xs font-mono text-[var(--signal)] mt-1 font-medium">
                                      {ach.badge}
                                    </div>
                                  </div>
                                  <p className="text-xs sm:text-[13px] text-[var(--slate)] mt-3 leading-relaxed border-t border-[var(--line)] pt-3">
                                    {ach.description}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 rounded-2xl bg-[var(--paper-3)]/70 border border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--signal)] font-semibold">
                                Dedicated Credentials Chapter
                              </div>
                              <div className="text-xs text-[var(--slate)] mt-0.5">
                                Turn to Chapter VI to view all 5 verified certifications &amp; technical symposia.
                              </div>
                            </div>
                            <button
                              onClick={() => goToPage(6)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-mono font-semibold shadow-sm hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <span>Open Certifications</span>
                              <ArrowRight size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ==================== PAGE 07: CHAPTER VI — DEDICATED CERTIFICATIONS SPREAD ==================== */}
                    {currentPage === 6 && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 book-spine-gutter">
                        {/* Left Page: Accredited Certifications (All 5 Core Certifications) */}
                        <div className="p-6 sm:p-8 lg:p-11 space-y-5 border-b lg:border-b-0 border-[var(--line)]">
                          <div>
                            <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-medium mb-1">
                              p. 12 · Accredited Certifications
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                              Verified <span className="font-editorial italic font-semibold text-gradient-electric">Certifications</span>
                            </h2>
                            <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
                          </div>

                          <div className="space-y-3.5">
                            {certificationsList.map((cert, idx) => (
                              <div key={idx} className="surface-card p-4 sm:p-5 space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                  <h3 className="font-display font-bold text-sm sm:text-base text-[var(--ink)] flex items-start gap-2">
                                    <Award size={16} className="text-[var(--signal)] shrink-0 mt-0.5" />
                                    <span>{cert.name}</span>
                                  </h3>
                                  <span className="text-[10px] font-mono text-[var(--slate)] tabular-nums shrink-0">
                                    0{idx + 1}
                                  </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[var(--slate)]">
                                  <span className="text-blue-500 dark:text-blue-400 font-semibold">{cert.badgeLabel}</span>
                                  {cert.credentialId && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span>{cert.credentialId}</span>
                                    </>
                                  )}
                                </div>

                                <div className="text-xs font-mono text-[var(--slate)]">
                                  <span className="text-[var(--ink)] font-semibold">Issuer:</span> {cert.issuer}
                                </div>

                                <p className="text-xs text-[var(--slate)] leading-relaxed">{cert.description}</p>

                                {cert.highlights && (
                                  <ul className="pt-2 border-t border-[var(--line)] space-y-1 text-[11.5px] text-[var(--slate)]">
                                    {cert.highlights.map((hl, hIdx) => (
                                      <li key={hIdx} className="flex items-start gap-1.5">
                                        <CheckCircle2 size={12} className="text-[var(--signal)] shrink-0 mt-0.5" />
                                        <span>{hl}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}

                                <div className="pt-2 border-t border-[var(--line)] text-[11px] font-mono text-[var(--slate)]">
                                  {cert.skills.join(' · ')}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right Page: Salesforce Trailhead Plaque + Technical Symposia & Honors */}
                        <div className="p-6 sm:p-8 lg:p-11 flex flex-col justify-between gap-6">
                          <div className="space-y-5">
                            <div>
                              <div className="text-xs font-mono text-violet-500 dark:text-violet-400 font-medium mb-1">
                                p. 13 · Trailhead &amp; Technical Symposia
                              </div>
                              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                                Cloud Badges &amp; <span className="font-editorial italic font-semibold text-gradient-electric">Symposia</span>
                              </h2>
                              <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full" />
                            </div>

                            {/* Salesforce Trailhead Highlight Plaque */}
                            <div className="surface-card p-5 space-y-3 border border-[var(--signal)]/30 bg-[var(--signal-dim)]/30">
                              <div className="flex items-center justify-between gap-3">
                                <div>
                                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--signal)] font-semibold">
                                    Salesforce Trailhead Verified Standing
                                  </span>
                                  <h3 className="font-display font-bold text-lg text-[var(--ink)] mt-0.5">
                                    Platform Developer &amp; Cloud Ecosystem
                                  </h3>
                                </div>
                                <div className="text-right shrink-0">
                                  <div className="font-display font-bold text-2xl text-gradient-electric tabular-nums">
                                    39,000+
                                  </div>
                                  <div className="text-[11px] font-mono text-[var(--slate)]">Points</div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--line)] text-xs font-mono">
                                <div className="p-2.5 rounded-xl bg-[var(--paper-2)]/80 border border-[var(--line)]">
                                  <div className="text-[10px] uppercase text-[var(--slate)]">Verified Badges</div>
                                  <div className="font-bold text-sm text-[var(--ink)] mt-0.5">104 Badges</div>
                                </div>
                                <div className="p-2.5 rounded-xl bg-[var(--paper-2)]/80 border border-[var(--line)]">
                                  <div className="text-[10px] uppercase text-[var(--slate)]">Core Focus</div>
                                  <div className="font-bold text-sm text-[var(--ink)] mt-0.5">Apex · LWC · CRM</div>
                                </div>
                              </div>
                            </div>

                            {/* Symposia & Conference Recognitions */}
                            <div className="space-y-3.5">
                              {symposiaList.map((item, idx) => (
                                <div key={idx} className="surface-card p-5 space-y-2.5">
                                  <h3 className="font-display font-bold text-sm sm:text-base text-[var(--ink)] flex items-start gap-2">
                                    <Award size={16} className="text-[var(--signal)] shrink-0 mt-0.5" />
                                    <span>{item.name}</span>
                                  </h3>
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[var(--slate)]">
                                    <span className="text-violet-500 dark:text-violet-400 font-semibold">{item.badgeLabel}</span>
                                    <span aria-hidden="true">·</span>
                                    <span>{item.issuer}</span>
                                  </div>
                                  <p className="text-xs text-[var(--slate)] leading-relaxed">{item.description}</p>
                                  {item.highlights && (
                                    <ul className="pt-2 border-t border-[var(--line)] space-y-1 text-[11.5px] text-[var(--slate)]">
                                      {item.highlights.map((hl, hIdx) => (
                                        <li key={hIdx} className="flex items-start gap-1.5">
                                          <CheckCircle2 size={12} className="text-[var(--signal)] shrink-0 mt-0.5" />
                                          <span>{hl}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-3 pt-2">
                            <button
                              onClick={() => setIsResumeOpen(true)}
                              className="flex-1 py-2.5 px-4 rounded-xl bg-[var(--paper-3)] hover:border-[var(--signal)] text-[var(--ink)] border border-[var(--line)] text-xs font-mono font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <FileText size={14} className="text-[var(--signal)]" />
                              <span>View Full Resume</span>
                            </button>
                            <button
                              onClick={() => goToPage(7)}
                              className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-mono font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <Mail size={14} />
                              <span>Next: Contact Page</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ==================== PAGE 08: CHAPTER VII — CONTACT & RECRUITER DOSSIER ==================== */}
                    {currentPage === 7 && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 book-spine-gutter">
                        {/* Left Page: Interactive Contact & Direct Channels */}
                        <div className="p-6 sm:p-8 lg:p-11 space-y-6 border-b lg:border-b-0 border-[var(--line)]">
                          <div>
                            <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-medium mb-1">
                              p. 14 · Correspondence
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                              Get In Touch &amp; <span className="font-editorial italic font-semibold text-gradient-electric">Connect</span>
                            </h2>
                            <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
                          </div>

                          <InteractiveContactCard
                            onOpenResume={() => setIsResumeOpen(true)}
                            showToast={showToast}
                          />
                        </div>

                        {/* Right Page: Recruiter Dossier & Monograph Colophon */}
                        <div className="p-6 sm:p-8 lg:p-11 flex flex-col justify-between gap-6">
                          <div className="space-y-5">
                            <div>
                              <div className="text-xs font-mono text-violet-500 dark:text-violet-400 font-medium mb-1">
                                p. 15 · Candidate Dossier
                              </div>
                              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[var(--ink)]">
                                Recruiter <span className="font-editorial italic font-semibold text-gradient-electric">Evaluation</span>
                              </h2>
                              <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full" />
                            </div>

                            <RecruiterQuickToolkit
                              onOpenResume={() => setIsResumeOpen(true)}
                              onOpenContact={type => setActiveContact(type)}
                              showToast={showToast}
                            />
                          </div>

                          {/* Monograph Colophon Footer */}
                          <div className="pt-5 border-t border-[var(--line)] text-xs font-mono text-[var(--slate)] flex flex-col sm:flex-row items-center justify-between gap-3">
                            <div>© {new Date().getFullYear()} {personalInfo.name}</div>
                            <div className="flex flex-wrap items-center gap-3">
                              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-[var(--signal)]">
                                GitHub
                              </a>
                              <span aria-hidden="true">·</span>
                              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--signal)]">
                                LinkedIn
                              </a>
                              <span aria-hidden="true">·</span>
                              <button onClick={() => setIsCommandPaletteOpen(true)} className="hover:text-[var(--signal)] cursor-pointer">
                                ⌘K
                              </button>
                              <span aria-hidden="true">·</span>
                              <button onClick={() => setIsThemeStudioOpen(true)} className="hover:text-[var(--signal)] cursor-pointer">
                                Accents
                              </button>
                              <span aria-hidden="true">·</span>
                              <button onClick={handleReplayIntro} className="hover:text-[var(--signal)] cursor-pointer">
                                Replay Intro
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Spread Turn Bar inside the Book with Interactive Corner Peel */}
                <div className="relative px-5 sm:px-8 lg:px-10 py-4 border-t border-[var(--line)] bg-[var(--paper-3)]/55 flex items-center justify-between gap-3">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 0}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono transition-all border border-[var(--line)] whitespace-nowrap shrink-0 ${
                      currentPage === 0
                        ? 'opacity-35 cursor-not-allowed text-[var(--slate)]'
                        : 'text-[var(--ink)] hover:border-[var(--signal)] hover:text-[var(--signal)] cursor-pointer bg-[var(--paper-2)]'
                    }`}
                  >
                    <ChevronLeft size={14} />
                    <span>
                      {currentPage > 0 ? BOOK_CHAPTERS[currentPage - 1].navLabel : 'Cover'}
                    </span>
                  </button>

                  {/* Named Chapter Bookmarks on Desktop, Compact Dots on Mobile */}
                  <div className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar">
                    {BOOK_CHAPTERS.map((chap, idx) => {
                      const active = currentPage === idx;
                      return (
                        <button
                          key={chap.id}
                          onClick={() => goToPage(idx)}
                          aria-label={`Turn to ${chap.chapterCode}: ${chap.title}`}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[var(--signal-dim)] text-[var(--signal)] font-semibold'
                              : 'text-[var(--slate)] hover:text-[var(--ink)]'
                          }`}
                        >
                          <span className="opacity-65 mr-1 tabular-nums">0{idx + 1}</span>
                          <span>{chap.navLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex md:hidden items-center gap-1.5">
                    {BOOK_CHAPTERS.map((chap, idx) => (
                      <button
                        key={chap.id}
                        onClick={() => goToPage(idx)}
                        aria-label={`Turn to ${chap.chapterCode}: ${chap.title}`}
                        title={`${chap.chapterCode} · ${chap.title}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          currentPage === idx
                            ? 'w-7 bg-gradient-to-r from-blue-500 to-violet-500'
                            : 'w-2 bg-[var(--slate)]/35 hover:bg-[var(--signal)]/60'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === BOOK_CHAPTERS.length - 1}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all whitespace-nowrap shrink-0 ${
                      currentPage === BOOK_CHAPTERS.length - 1
                        ? 'opacity-35 cursor-not-allowed border border-[var(--line)] text-[var(--slate)]'
                        : 'page-corner-peel bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-sm cursor-pointer'
                    }`}
                  >
                    <span>
                      {currentPage < BOOK_CHAPTERS.length - 1
                        ? `Next: ${BOOK_CHAPTERS[currentPage + 1].navLabel}`
                        : 'End of Book'}
                    </span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Right Side Page-Turn Arrow */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === BOOK_CHAPTERS.length - 1}
            aria-label="Next Book Page"
            title="Next Page (→)"
            className={`hidden xl:flex items-center justify-center w-11 h-11 rounded-full glass-panel ml-5 shrink-0 transition-all ${
              currentPage === BOOK_CHAPTERS.length - 1
                ? 'opacity-20 cursor-not-allowed'
                : 'hover:border-[var(--signal)] hover:text-[var(--signal)] hover:translate-x-0.5 cursor-pointer shadow-lg'
            }`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </main>
    </div>
  );
}
