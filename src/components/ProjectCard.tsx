import React, { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion
} from 'motion/react';
import {
  Github,
  Layers,
  Zap,
  Activity,
  Gauge,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  ExternalLink,
  CheckCircle2,
  Globe,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Layers as StackIcon
} from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  isExpandedArch?: boolean;
  onToggleArch?: () => void;
  variants?: any;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  variants
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<'highlights' | 'architecture'>('highlights');
  const [showTelemetryModal, setShowTelemetryModal] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  const mediaSlides =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project.imageUrl
        ? [{ src: project.imageUrl, caption: project.subtitle }]
        : [];

  const currentSlide = mediaSlides[activeSlideIdx] ?? mediaSlides[0];
  const hasCurrentError = Boolean(failedSlides[activeSlideIdx]);

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const [isHovered, setIsHovered] = useState(false);

  const smoothMouseX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.5 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    setActiveSlideIdx(0);
    setFailedSlides({});
  }, [project.id]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight' && mediaSlides.length > 1) {
        e.stopPropagation();
        setActiveSlideIdx(prev => (prev + 1) % mediaSlides.length);
      } else if (e.key === 'ArrowLeft' && mediaSlides.length > 1) {
        e.stopPropagation();
        setActiveSlideIdx(prev => (prev - 1 + mediaSlides.length) % mediaSlides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen, mediaSlides.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const borderRadialGradient = useMotionTemplate`radial-gradient(420px circle at ${smoothMouseX}px ${smoothMouseY}px, rgba(96, 165, 250, 0.65), rgba(139, 92, 246, 0.45) 45%, transparent 80%)`;
  const innerAmbientGradient = useMotionTemplate`radial-gradient(560px circle at ${smoothMouseX}px ${smoothMouseY}px, rgba(99, 102, 241, 0.08), transparent 75%)`;

  const getMetricIcon = (type?: string, label?: string) => {
    if (type === 'speed' || label?.toLowerCase().includes('response') || label?.toLowerCase().includes('search')) {
      return <Zap size={14} className="text-blue-400 shrink-0" />;
    }
    if (type === 'scale' || label?.toLowerCase().includes('concurrent') || label?.toLowerCase().includes('crud')) {
      return <TrendingUp size={14} className="text-violet-400 shrink-0" />;
    }
    if (type === 'reliability' || label?.toLowerCase().includes('accuracy') || label?.toLowerCase().includes('compliance')) {
      return <ShieldCheck size={14} className="text-indigo-400 shrink-0" />;
    }
    return <Gauge size={14} className="text-blue-400 shrink-0" />;
  };

  return (
    <>
      <motion.article
        variants={variants}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative group rounded-3xl p-[1px] transition-shadow duration-300 overflow-hidden shadow-[var(--shadow)] hover:shadow-[var(--shadow-hover)]"
      >
        {/* Base subtle border */}
        <div className="absolute inset-0 rounded-3xl bg-[var(--line)] pointer-events-none" />

        {/* Cursor-tracking luminous border glow */}
        {!prefersReducedMotion && (
          <motion.div
            className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
            style={{
              background: borderRadialGradient,
              opacity: isHovered ? 1 : 0
            }}
          />
        )}

        <div className="relative rounded-[calc(1.5rem-1px)] bg-[var(--paper-2)] p-6 sm:p-8 overflow-hidden z-10">
          {!prefersReducedMotion && (
            <motion.div
              className="absolute inset-0 pointer-events-none transition-opacity duration-500"
              style={{
                background: innerAmbientGradient,
                opacity: isHovered ? 1 : 0
              }}
            />
          )}

          <div className="relative z-10 space-y-6">
            {/* Top Showcase Split: Large Project Visual + Editorial Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Visual Screenshot / Multi-Plate Gallery */}
              <div className="lg:col-span-6 space-y-3">
                <div
                  onClick={() => currentSlide && !hasCurrentError && setIsLightboxOpen(true)}
                  className={`relative aspect-video w-full rounded-2xl overflow-hidden border border-[var(--line)] bg-[#090814] group/media ${
                    currentSlide && !hasCurrentError ? 'cursor-zoom-in' : ''
                  }`}
                >
                  {currentSlide && !hasCurrentError ? (
                    <>
                      <img
                        key={currentSlide.src}
                        src={currentSlide.src}
                        alt={`${project.title} — ${currentSlide.caption}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/media:scale-[1.03]"
                        onError={() =>
                          setFailedSlides(prev => ({ ...prev, [activeSlideIdx]: true }))
                        }
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05050A]/85 via-transparent to-transparent opacity-65 group-hover/media:opacity-85 transition-opacity pointer-events-none" />

                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                        <div className="text-[11px] font-mono text-white/95 truncate pr-2">
                          {mediaSlides.length > 1 && (
                            <span className="text-blue-300 font-semibold mr-1.5">
                              0{activeSlideIdx + 1}/0{mediaSlides.length}
                            </span>
                          )}
                          <span>{currentSlide.caption}</span>
                        </div>

                        <div className="px-2.5 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white flex items-center gap-1.5 opacity-90 group-hover/media:opacity-100 transition-opacity shrink-0">
                          <Maximize2 size={12} className="text-blue-400" />
                          <span>Expand</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#120E24] via-[#090814] to-[#05050A]">
                      <StackIcon size={28} className="text-violet-400 mb-2" />
                      <div className="font-display font-bold text-base text-white">{project.title}</div>
                      <div className="text-xs font-mono text-slate-400 mt-1">{project.subtitle}</div>
                    </div>
                  )}
                </div>

                {/* Multi-Screenshot Plate Switcher (Visible when project has 2+ screens) */}
                {mediaSlides.length > 1 && (
                  <div className="grid grid-cols-2 gap-2.5">
                    {mediaSlides.map((slide, sIdx) => {
                      const isActive = activeSlideIdx === sIdx;
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setActiveSlideIdx(sIdx)}
                          className={`group/thumb flex items-center gap-2.5 p-1.5 rounded-xl border text-left transition-all cursor-pointer overflow-hidden ${
                            isActive
                              ? 'border-[var(--signal)] bg-[var(--signal-dim)] shadow-sm'
                              : 'border-[var(--line)] bg-[var(--paper-3)]/70 hover:border-[var(--signal)]/50'
                          }`}
                        >
                          <div className="w-16 aspect-video rounded-lg overflow-hidden bg-[#090814] shrink-0 border border-white/10">
                            <img
                              src={slide.src}
                              alt={slide.caption}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0 pr-1">
                            <div className="text-[10px] font-mono text-[var(--signal)] font-semibold">
                              Screen 0{sIdx + 1}
                            </div>
                            <div className="text-[11px] font-medium text-[var(--ink)] truncate">
                              {slide.caption}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Project Title, Unboxed Metadata, Overview, Links */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                <div>
                  {/* Quiet Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--slate)] mb-2">
                    <span className="text-blue-500 dark:text-blue-400 font-medium">{project.badge}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.date}</span>
                  </div>

                  <h3 className="text-2xl sm:text-[26px] font-bold font-display text-[var(--ink)] tracking-tight leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-violet-600 dark:text-violet-300 mt-1">
                    {project.subtitle}
                  </p>

                  <p className="text-sm text-[var(--slate)] leading-relaxed mt-3.5">
                    {project.overview}
                  </p>
                </div>

                {/* Unboxed Tech Stack List */}
                <div className="pt-3 border-t border-[var(--line)]">
                  <div className="text-[11px] font-mono text-[var(--slate)] mb-1.5">Stack &amp; Architecture</div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono font-medium text-[var(--ink)]">
                    {project.techStack.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {tIdx < project.techStack.length - 1 && (
                          <span className="text-[var(--slate)]" aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Primary Actions: Live Demo & GitHub Repository */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-mono text-xs font-semibold shadow-md transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Globe size={14} />
                      <span>Live Demo</span>
                      <ExternalLink size={12} />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--paper-3)] border border-[var(--line)] hover:border-blue-400/50 text-xs font-mono font-medium text-[var(--ink)] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Github size={14} className="text-blue-400" />
                    <span>GitHub Source</span>
                    <ExternalLink size={12} className="opacity-70" />
                  </a>
                </div>
              </div>
            </div>

            {/* Performance Metrics Strip */}
            <div className="pt-5 border-t border-[var(--line)]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-mono font-semibold text-[var(--ink)]">
                  Production Metrics &amp; Benchmarks
                </span>
                {project.benchmarkStats && (
                  <button
                    onClick={() => setShowTelemetryModal(!showTelemetryModal)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-500 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <BarChart3 size={13} />
                    <span>{showTelemetryModal ? 'Hide Load Telemetry' : 'Inspect Load Telemetry'}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {project.metrics.map((metric, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-4 rounded-2xl bg-[var(--paper-3)]/70 border border-[var(--line)] flex flex-col justify-between min-w-0"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--slate)] mb-1.5">
                        {getMetricIcon(metric.type, metric.label)}
                        <span className="truncate">{metric.label}</span>
                      </div>
                      <div className="text-2xl font-display font-bold text-[var(--ink)] tabular-nums tracking-tight">
                        {metric.value}
                      </div>
                      {metric.trend && (
                        <div className="text-[11px] font-mono text-blue-500 dark:text-blue-400 mt-1">
                          {metric.trend}
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-[var(--slate)] leading-snug mt-2.5 pt-2.5 border-t border-[var(--line)]">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Expandable Load Telemetry Drawer */}
              <AnimatePresence>
                {showTelemetryModal && project.benchmarkStats && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden mt-4"
                  >
                    <div className="p-4 rounded-2xl bg-[var(--paper-3)] border border-[var(--line)] text-xs font-mono">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-semibold text-[var(--ink)] flex items-center gap-1.5">
                          <Activity size={13} className="text-blue-400" />
                          <span>Load Testing &amp; Latency Distribution</span>
                        </span>
                        <span className="text-[11px] text-[var(--slate)]">
                          Tool: {project.benchmarkStats.loadTool}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                        <div className="p-2.5 rounded-xl bg-[var(--paper-2)] border border-[var(--line)]">
                          <div className="text-[11px] text-[var(--slate)]">P50 Latency</div>
                          <div className="font-bold text-sm text-[var(--ink)] tabular-nums mt-0.5">
                            {project.benchmarkStats.p50Latency}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[var(--paper-2)] border border-[var(--line)]">
                          <div className="text-[11px] text-[var(--slate)]">P95 Latency</div>
                          <div className="font-bold text-sm text-blue-400 tabular-nums mt-0.5">
                            {project.benchmarkStats.p95Latency}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[var(--paper-2)] border border-[var(--line)]">
                          <div className="text-[11px] text-[var(--slate)]">Throughput</div>
                          <div className="font-bold text-sm text-[var(--ink)] tabular-nums mt-0.5">
                            {project.benchmarkStats.throughput}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[var(--paper-2)] border border-[var(--line)]">
                          <div className="text-[11px] text-[var(--slate)]">Error Rate</div>
                          <div className="font-bold text-sm text-violet-400 tabular-nums mt-0.5">
                            {project.benchmarkStats.errorRate}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Interactive Tab Switcher: Highlights & System Architecture */}
            <div className="pt-2">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--paper-3)] border border-[var(--line)] mb-4">
                <button
                  onClick={() => setActiveTab('highlights')}
                  className={`text-xs font-mono font-medium px-3.5 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeTab === 'highlights'
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                      : 'text-[var(--slate)] hover:text-[var(--ink)]'
                  }`}
                >
                  Engineering Highlights ({project.highlights.length})
                </button>

                <button
                  onClick={() => setActiveTab('architecture')}
                  className={`text-xs font-mono font-medium px-3.5 py-2 rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    activeTab === 'architecture'
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                      : 'text-[var(--slate)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Layers size={13} />
                  <span>System Architecture ({project.architectureFlow.length} Tiers)</span>
                </button>
              </div>

              {activeTab === 'highlights' && (
                <ul className="space-y-2.5 text-sm text-[var(--slate)]">
                  {project.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="leading-relaxed flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-blue-500 dark:text-blue-400 shrink-0 mt-1" />
                      <span className="text-[var(--ink)]/90">{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'architecture' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {project.architectureFlow.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-2xl bg-[var(--paper-3)]/70 border border-[var(--line)]"
                    >
                      <div className="text-xs font-mono text-blue-500 dark:text-blue-400 font-semibold mb-1.5">
                        0{sIdx + 1}. {step.step}
                      </div>
                      <p className="text-xs text-[var(--slate)] leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.article>

      {/* Fullscreen Lightbox Modal for Project Screenshot */}
      <AnimatePresence>
        {isLightboxOpen && currentSlide && (
          <motion.div
            data-lightbox-open="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl overflow-hidden glass-panel p-3"
            >
              <div className="flex items-center justify-between px-3 py-2.5 mb-2 gap-3">
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-base text-[var(--ink)] truncate">
                    {project.title}
                  </h4>
                  <p className="text-xs font-mono text-[var(--slate)] truncate">
                    {currentSlide.caption}
                    {mediaSlides.length > 1 ? ` · Screen ${activeSlideIdx + 1} of ${mediaSlides.length}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {mediaSlides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlideIdx(prev => (prev - 1 + mediaSlides.length) % mediaSlides.length)
                        }
                        className="p-2 rounded-xl bg-[var(--paper-3)] text-[var(--ink)] hover:text-blue-400 transition-colors cursor-pointer"
                        aria-label="Previous screenshot"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSlideIdx(prev => (prev + 1) % mediaSlides.length)}
                        className="p-2 rounded-xl bg-[var(--paper-3)] text-[var(--ink)] hover:text-blue-400 transition-colors cursor-pointer"
                        aria-label="Next screenshot"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    className="p-2 rounded-xl bg-[var(--paper-3)] text-[var(--ink)] hover:text-blue-400 transition-colors cursor-pointer"
                    aria-label="Close project preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
                <img
                  src={currentSlide.src}
                  alt={`${project.title} — ${currentSlide.caption}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-[#06060C]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
