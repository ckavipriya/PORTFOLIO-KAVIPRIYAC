import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  FileText,
  Mail,
  Phone,
  Github,
  Linkedin,
  Terminal,
  ArrowUpRight,
  BookOpen
} from 'lucide-react';
import { personalInfo, heroStats } from '../data/portfolioData';

export interface QuickChapterLink {
  id: string;
  navLabel: string;
  chapterCode: string;
  title: string;
}

interface HeroCinematicRevealProps {
  isRevealed: boolean;
  onExploreWork: () => void;
  onViewResume: () => void;
  onContactMe: () => void;
  onOpenContact: (type: 'email' | 'phone' | 'github' | 'linkedin') => void;
  onOpenCommands?: () => void;
  chapters: QuickChapterLink[];
  onSelectChapter: (pageIdx: number) => void;
}

export const HeroCinematicReveal: React.FC<HeroCinematicRevealProps> = ({
  isRevealed,
  onExploreWork,
  onViewResume,
  onContactMe,
  onOpenContact,
  onOpenCommands,
  chapters,
  onSelectChapter
}) => {
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], prefersReducedMotion ? [0, 0] : [-6, 6]);
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], prefersReducedMotion ? [0, 0] : [5, -5]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], prefersReducedMotion ? [0, 0] : [-7, 7]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], prefersReducedMotion ? [0, 0] : [-5, 5]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], prefersReducedMotion ? [0, 0] : [24, -24]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], prefersReducedMotion ? [0, 0] : [20, -20]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const portraitSrc = personalInfo.avatarUrl || '/assets/aistudio/Kavipriya_Portrait_Clean.png';

  const firstName = 'Kavipriya';
  const lastName = 'Chakkaravarthi';

  return (
    <div
      className="relative w-full overflow-hidden p-6 sm:p-9 lg:p-12"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
    >
      {/* Bespoke Book Jacket Atmospheric Lighting Backdrop */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-amber-400/12 via-violet-600/20 to-blue-500/15 blur-[120px] pointer-events-none"
      />
      <div className="absolute -bottom-24 -left-16 w-[440px] h-[440px] rounded-full bg-gradient-to-tr from-blue-600/16 via-indigo-500/12 to-transparent blur-[110px] pointer-events-none" />

      <div className="relative z-10 space-y-8">
        {/* TOP JACKET HEADER ROW */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--line)] text-xs font-mono"
        >
          <div className="flex flex-wrap items-center gap-2.5 text-[var(--slate)]">
            <span className="font-editorial italic text-base text-[var(--signal)] font-semibold">
              Developer Monograph · 2026 Edition
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-500 dark:text-blue-400 font-medium">{personalInfo.status}</span>
          </div>

          <button
            onClick={() => onSelectChapter(1)}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--ink)] hover:text-[var(--signal)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen size={14} className="text-[var(--signal)]" />
            <span>Open Book (Chapter I)</span>
            <ArrowRight size={13} />
          </button>
        </motion.div>

        {/* ASYMMETRIC MAGAZINE / COLLECTOR JACKET COVER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT 7 COLUMNS: Editorial Headline, Role, Bio, Actions & Contact */}
          <div className="lg:col-span-7 space-y-5 order-2 lg:order-1 text-left">
            <div className="space-y-3">
              <div className="overflow-hidden">
                <motion.h1
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                  animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl sm:text-5xl lg:text-[58px] font-bold font-display tracking-tight text-[var(--ink)] leading-[1.03] text-balance"
                >
                  {firstName}{' '}
                  <span className="block font-editorial italic font-semibold text-gradient-aurora text-[46px] sm:text-[58px] lg:text-[66px] leading-[1.02]">
                    {lastName}
                  </span>
                </motion.h1>
              </div>

              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg lg:text-xl font-medium text-[var(--ink)]/90 font-display tracking-tight max-w-2xl text-balance"
              >
                {personalInfo.title}
              </motion.h2>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-[15px] text-[var(--slate)] leading-relaxed max-w-2xl"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--slate)]"
            >
              <span>{personalInfo.department}</span>
              <span aria-hidden="true">·</span>
              <span>{personalInfo.college}</span>
              <span aria-hidden="true">·</span>
              <span>{personalInfo.location}</span>
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                onClick={onExploreWork}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-[0_12px_28px_-8px_rgba(99,102,241,0.65)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={onViewResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm text-[var(--ink)] glass-panel hover:border-violet-400/50 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText size={15} className="text-blue-500 dark:text-blue-400" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={onContactMe}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-xs sm:text-sm text-[var(--slate)] hover:text-[var(--ink)] border border-[var(--line)] hover:border-blue-400/50 bg-transparent transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Mail size={15} className="text-violet-500 dark:text-violet-400" />
                <span>Contact Me</span>
              </button>

              {onOpenCommands && (
                <button
                  onClick={onOpenCommands}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-xs font-mono text-[var(--slate)] hover:text-[var(--ink)] border border-[var(--line)] hover:border-violet-400/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  title="Open Command Palette (⌘K)"
                >
                  <Terminal size={13} className="text-violet-400" />
                  <span>⌘K</span>
                </button>
              )}
            </motion.div>

            {/* Verified Direct Channels */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-[var(--line)] text-xs font-mono text-[var(--slate)]"
            >
              <button
                onClick={() => onOpenContact('email')}
                className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <Mail size={13} className="text-blue-400" />
                <span>{personalInfo.email}</span>
              </button>
              <span aria-hidden="true">·</span>
              <button
                onClick={() => onOpenContact('phone')}
                className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <Phone size={13} className="text-violet-400" />
                <span>{personalInfo.phone}</span>
              </button>
              <span aria-hidden="true">·</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
              >
                <Github size={13} className="text-blue-400" />
                <span>GitHub</span>
                <ArrowUpRight size={11} />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
              >
                <Linkedin size={13} className="text-violet-400" />
                <span>LinkedIn</span>
                <ArrowUpRight size={11} />
              </a>
            </motion.div>
          </div>

          {/* RIGHT 5 COLUMNS: Clean Full-Height Borderless Editorial Portrait Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={isRevealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              style={{
                x: portraitX,
                y: portraitY,
                rotateX: portraitRotateX,
                rotateY: portraitRotateY,
                transformPerspective: 1100
              }}
              className="relative group w-full max-w-[340px] sm:max-w-[365px]"
            >
              {/* Soft Volumetric Halo behind Portrait */}
              <div
                className="aura-cinematic absolute -inset-6 rounded-[40px] pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 28% 24%, rgba(96, 165, 250, 0.42), transparent 58%), radial-gradient(circle at 75% 76%, rgba(167, 139, 250, 0.46), transparent 64%)',
                  filter: 'blur(34px)'
                }}
              />

              {/* Borderless Sculptural Portrait Card */}
              <div className="relative aspect-[5/6] w-full rounded-[32px] overflow-hidden bg-[#090814] shadow-[0_30px_80px_-16px_rgba(79,70,229,0.45),0_14px_34px_-10px_rgba(0,0,0,0.75)]">
                <img
                  src={portraitSrc}
                  alt="Kavipriya Chakkaravarthi — Software Developer"
                  referrerPolicy="no-referrer"
                  className="portrait-cinematic w-full h-full object-cover object-top select-none"
                />

                {/* Soft Outer Edge Blending Vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 42%, transparent 56%, rgba(8, 8, 22, 0.34) 100%)'
                  }}
                />

                {/* Animated Specular Sweep */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen transition-opacity duration-500 group-hover:opacity-50"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(59, 130, 246, 0.16) 0%, transparent 45%, rgba(251, 191, 36, 0.14) 100%)'
                  }}
                />

                {/* Bottom Readability Scrim & Collector Plate */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#05050A]/92 via-[#05050A]/22 to-transparent" />

                <div className="absolute bottom-5 inset-x-5 flex items-end justify-between gap-2">
                  <div>
                    <div className="font-editorial italic text-xs text-amber-200/90">
                      Frontispiece Portrait
                    </div>
                    <div className="text-sm sm:text-base font-display font-semibold text-white tracking-tight mt-0.5">
                      {personalInfo.name}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-blue-200/90 shrink-0">
                    B.E. CCE
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM COVER LEDGER: Architectural Hairline Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--line)] rounded-2xl bg-[var(--paper-3)]/55 border border-[var(--line)] overflow-hidden">
          {heroStats.map((stat, idx) => (
            <div key={idx} className="p-4 sm:px-6 flex flex-col justify-center">
              <div className="font-display font-bold text-2xl sm:text-3xl text-gradient-aurora tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-[var(--ink)] mt-0.5">
                {stat.label}
              </div>
              <div className="text-[11px] text-[var(--slate)] font-mono truncate mt-0.5">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* COVER EDITION INDEX STRIP */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="font-editorial italic text-base text-[var(--slate)]">
            Chapters inside this edition:
          </span>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {chapters.slice(1).map((chap, idx) => (
              <button
                key={chap.id}
                onClick={() => onSelectChapter(idx + 1)}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--paper-3)]/65 hover:bg-[var(--signal-dim)] border border-[var(--line)] hover:border-[var(--signal)]/50 text-xs font-mono text-[var(--ink)] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="text-[var(--signal)] font-semibold tabular-nums">0{idx + 1}</span>
                <span>{chap.navLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
