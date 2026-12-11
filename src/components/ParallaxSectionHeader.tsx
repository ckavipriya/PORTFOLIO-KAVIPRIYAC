import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion, MotionValue } from 'motion/react';

export interface ParallaxHeaderTransforms {
  headerY: MotionValue<number>;
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  titleY: MotionValue<number>;
  lineScale: MotionValue<number>;
}

export function useSectionHeaderParallax(targetRef: React.RefObject<HTMLDivElement | null>): ParallaxHeaderTransforms {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start']
  });

  const rawHeaderY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rawTitleY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const rawLineScale = useTransform(scrollYProgress, [0.08, 0.45, 0.92], [0.4, 1, 0.75]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.35, 1, 1, 0.5]);
  const rawScale = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.96, 1, 1, 0.97]);

  const headerY = useSpring(rawHeaderY, { stiffness: 175, damping: 25, mass: 0.6 });
  const opacity = useSpring(rawOpacity, { stiffness: 220, damping: 26, mass: 0.5 });
  const scale = useSpring(rawScale, { stiffness: 200, damping: 25, mass: 0.5 });
  const titleY = useSpring(rawTitleY, { stiffness: 170, damping: 26, mass: 0.6 });
  const lineScale = useSpring(rawLineScale, { stiffness: 180, damping: 24, mass: 0.5 });

  return {
    headerY,
    opacity,
    scale,
    titleY,
    lineScale
  };
}

interface ParallaxSectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export const ParallaxSectionHeader: React.FC<ParallaxSectionHeaderProps> = ({
  tag,
  title,
  subtitle,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { headerY, opacity, scale, titleY, lineScale } = useSectionHeaderParallax(containerRef);

  return (
    <div ref={containerRef} className={`relative mb-10 ${className}`}>
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                y: headerY,
                opacity,
                scale,
                transformOrigin: 'left center'
              }
        }
        className="relative will-change-transform"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-medium text-blue-500 dark:text-blue-400 tracking-wide">
              {tag}.
            </div>
            <motion.h2
              style={prefersReducedMotion ? undefined : { y: titleY }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[var(--ink)] tracking-tight text-balance"
            >
              {title}
            </motion.h2>
          </div>

          {subtitle && (
            <p className="text-xs sm:text-sm font-sans text-[var(--slate)] max-w-md md:text-right">
              {subtitle}
            </p>
          )}
        </div>

        <div className="relative mt-4 h-[1px] w-full bg-[var(--line)] overflow-hidden">
          <motion.div
            style={prefersReducedMotion ? undefined : { scaleX: lineScale }}
            className="h-full w-48 bg-gradient-to-r from-blue-500 via-violet-500 to-transparent origin-left"
          />
        </div>
      </motion.div>
    </div>
  );
};
