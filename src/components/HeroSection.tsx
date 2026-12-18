import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { CONTACT_INFO } from '../data/projectData';

interface HeroSectionProps {
  onSelectSouthKorea?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectSouthKorea }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section
      id="overview"
      ref={heroRef}
      className="relative min-h-[100svh] sm:min-h-[96vh] flex flex-col justify-end overflow-hidden bg-[#0c0e12] text-white"
    >
      {/* Full-Bleed Unobstructed Film */}
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
          className="h-full w-full object-cover object-center"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Natural Photographic Gradient Only (no dark masks or spotlights) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/30 to-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/55 via-black/15 to-transparent"
      />

      {/* Quiet, Confident Editorial Typography Anchored Bottom-Left */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 pb-12 sm:pb-16 pt-32 will-change-transform"
      >
        <div className="max-w-2xl space-y-5">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-medium text-white/80 tracking-wide"
          >
            {CONTACT_INFO.brandName} · CSC Scholarship China
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="text-[34px] sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-white"
          >
            Reach matching professors. Earn your CSC acceptance letter.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg text-base sm:text-[17px] text-white/80 leading-relaxed font-normal"
          >
            Share your CV and research focus once. We search universities across China, review
            professors’ recent papers, and send personalized emails every morning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <span>Get started</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#product-deck"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>See how it works</span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Clean, Flat Full-Width Bottom Strip: Expansion Roadmap */}
      <div className="relative z-10 border-t border-white/15 bg-black/40 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-base sm:text-lg font-semibold text-white tracking-tight">
              South Korea · Italy · Ireland · Turkey
            </span>
            <span className="text-xs sm:text-sm text-white/75">
              &amp; Germany, Japan, Hungary, UK coming soon (South Korea in progress)
            </span>
          </div>

          <div className="flex items-center gap-4 text-sm shrink-0">
            <a
              href="#contact"
              onClick={() => onSelectSouthKorea?.()}
              className="font-medium text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition"
            >
              Request early access
            </a>

            <button
              type="button"
              onClick={toggleVideo}
              aria-label={paused ? 'Play background video' : 'Pause background video'}
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition cursor-pointer"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span className="text-xs">{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
