import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  Check,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CUSTOMIZATION_OPTIONS,
  FAQ_ITEMS,
} from '../data/projectData';
import { DraftInspectorPage } from './DraftInspectorPage';
import { PipelineScrollShowcase } from './PipelineScrollShowcase';

interface ScrollPageDeckProps {
  selectedCustomizations: string[];
  onToggleCustomization: (id: string) => void;
  onActivePageChange?: (pageId: string) => void;
}

const DECK_NAV = [
  { id: 'inspector-showcase', num: '01', label: 'Draft Inspector' },
  { id: 'pipeline-showcase', num: '02', label: '6-Stage Pipeline' },
  { id: 'compare-showcase', num: '03', label: 'Comparison' },
  { id: 'customize', num: '04', label: 'Customize' },
  { id: 'faq-section', num: '05', label: 'FAQ' },
];

const TOTAL_PAGES = DECK_NAV.length;

interface StackPageProps {
  index: number;
  total: number;
  id: string;
  progress: MotionValue<number>;
  shrinkRange?: [number, number];
  isDesktop?: boolean;
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}

const StackPage: React.FC<StackPageProps> = ({
  index,
  total,
  id,
  progress,
  shrinkRange,
  isDesktop = true,
  dark = false,
  className = 'bg-white border-zinc-200/90',
  children,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isLast = index === total - 1;
  const startShrink = shrinkRange ? shrinkRange[0] : 0.96;
  const endShrink = shrinkRange ? Math.max(startShrink + 0.02, shrinkRange[1]) : 1;

  // Keep active card 100% razor-sharp (scale 1, opacity 1, veil 0) until the NEXT card physically rises over it
  const scale = useTransform(
    progress,
    [startShrink, endShrink],
    [1, isLast || !isDesktop ? 1 : 0.96]
  );
  const y = useTransform(
    progress,
    [startShrink, endShrink],
    [0, isLast || !isDesktop ? 0 : -16]
  );
  const opacity = useTransform(
    progress,
    [startShrink, startShrink + (endShrink - startShrink) * 0.55, endShrink],
    [1, 1, isLast || !isDesktop ? 1 : 0]
  );
  const veilOpacity = useTransform(
    progress,
    [startShrink, endShrink],
    [0, isLast || !isDesktop ? 0 : 0.14]
  );

  // Zero React re-renders: direct GPU CSS custom property spotlight tracking
  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      id={id}
      className={`scroll-mt-20 lg:sticky ${!isLast ? 'mb-10 lg:mb-[30vh]' : 'mb-0'}`}
      style={{
        top: '76px',
        zIndex: 10 + index,
      }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handlePointerMove}
        style={isDesktop ? { scale, y, opacity, transformOrigin: 'top center' } : undefined}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`optical-card ${
          dark ? 'optical-card-dark' : ''
        } relative rounded-2xl border shadow-[0_30px_85px_-22px_rgba(9,9,11,0.22)] overflow-hidden will-change-transform ${className}`}
      >
        {children}

        {isDesktop && !isLast && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: veilOpacity }}
            className="pointer-events-none absolute inset-0 bg-zinc-950 z-20"
          />
        )}
      </motion.div>
    </div>
  );
};

// Crisp Side-by-Side Interactive Comparison (Zero Overlapping Garbled Text)
type CompareMode = 'both' | 'generic' | 'scout';

const COMPARE_ROWS = [
  {
    topic: 'Research Papers',
    generic: 'No reference to the professor’s recent lab publications',
    scout: 'Cites verified 2024–2026 OpenAlex publications directly',
  },
  {
    topic: 'Personalization',
    generic: 'Identical template pasted to dozens of departments',
    scout: 'Unique draft matched to cosine alignment (0.50+ fit)',
  },
  {
    topic: 'Hidden Emails',
    generic: 'Misses faculty email addresses displayed inside PNG images',
    scout: 'Rescues hidden PNG emails across all provinces in China',
  },
  {
    topic: 'Timing & Safety',
    generic: 'Manual tracking causes missed Day-7 follow-ups & over-emailing',
    scout: 'Sent 08:00–13:30 CST · Max 3/dept · Auto-paused on reply',
  },
];

const ComparisonShowcase: React.FC = () => {
  const [mode, setMode] = useState<CompareMode>('both');

  const tabs: { id: CompareMode; label: string }[] = [
    { id: 'both', label: 'Side by Side' },
    { id: 'generic', label: 'Generic Only' },
    { id: 'scout', label: 'Scholar Scout' },
  ];

  const genericCard = (
    <div className="rounded-xl border border-rose-200/90 bg-[#FCF6F6] p-6 sm:p-7 flex flex-col justify-between gap-6 h-full">
      <div className="space-y-3">
        <span className="inline-block rounded-md bg-rose-100 px-2.5 py-1 text-[11px] font-semibold text-rose-800">
          Generic Copy-Paste Template (Commonly Ignored)
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-zinc-950 leading-snug">
          &ldquo;Request for Acceptance Letter for CSC Scholarship&rdquo;
        </h3>
        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
          Generic outreach relies on the same unresearched message sent to dozens of departments
          without referencing current lab publications or research alignment.
        </p>
      </div>

      <div className="space-y-2.5 border-t border-rose-200/80 pt-4">
        {COMPARE_ROWS.map((row) => (
          <div
            key={row.topic}
            className="flex items-start gap-2.5 rounded-lg bg-white/75 border border-rose-100 px-3 py-2.5 text-xs sm:text-[13px] text-rose-950"
          >
            <X className="h-4 w-4 text-rose-500 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold text-rose-900">{row.topic}:</span>{' '}
              <span className="text-zinc-700">{row.generic}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const scoutCard = (
    <div className="rounded-xl border border-emerald-200/90 bg-[#F2FAF6] p-6 sm:p-7 flex flex-col justify-between gap-6 h-full">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block rounded-md bg-emerald-100 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
            Scholar Scout Research Letter
          </span>
          <span className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-800 tabular-nums">
            0.843 Match · 08:15 CST
          </span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-zinc-950 leading-snug">
          &ldquo;2027 CSC PhD: Battery Digital Twins &amp; Fast-Charging Control&rdquo;
        </h3>
        <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
          Every letter is tailored around the supervisor’s verified 2024–2026 research papers,
          checked for surname accuracy, paired with your 2-page CV, and sent on China time.
        </p>
      </div>

      <div className="space-y-2.5 border-t border-emerald-200/90 pt-4">
        {COMPARE_ROWS.map((row) => (
          <div
            key={row.topic}
            className="flex items-start gap-2.5 rounded-lg bg-white/85 border border-emerald-100 px-3 py-2.5 text-xs sm:text-[13px] text-emerald-950"
          >
            <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold text-emerald-900">{row.topic}:</span>{' '}
              <span className="text-zinc-700">{row.scout}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-zinc-600">
          Aligned point-for-point so you can compare typical outreach against Scholar Scout.
        </p>
        <div className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 p-1">
          {tabs.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`relative rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="compare-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-zinc-950"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'both' && (
          <motion.div
            key="both"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch"
          >
            {genericCard}
            {scoutCard}
          </motion.div>
        )}

        {mode === 'generic' && (
          <motion.div
            key="generic"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {genericCard}
          </motion.div>
        )}

        {mode === 'scout' && (
          <motion.div
            key="scout"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {scoutCard}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ScrollPageDeck: React.FC<ScrollPageDeckProps> = ({
  selectedCustomizations,
  onToggleCustomization,
  onActivePageChange,
}) => {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [isDesktop, setIsDesktop] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth >= 1024 : true)
  );
  const [activePage, setActivePage] = useState(0);
  const [shrinkRanges, setShrinkRanges] = useState<Record<number, [number, number]>>({
    0: [0.10, 0.24],
    2: [0.64, 0.78],
    3: [0.80, 0.94],
    4: [0.97, 1],
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener('change', syncDesktop);
    return () => mq.removeEventListener('change', syncDesktop);
  }, []);

  useEffect(() => {
    const measureAnchors = () => {
      const deck = deckRef.current;
      if (!deck) return;
      const deckTop = deck.getBoundingClientRect().top + window.scrollY;
      // Exact denominator for useScroll offset ['start start', 'end end']
      const scrollable = Math.max(1, deck.offsetHeight - window.innerHeight);
      const tops = DECK_NAV.map((item) => {
        const anchor = deck.querySelector<HTMLElement>(`[data-deck-anchor="${item.id}"]`);
        return anchor ? anchor.getBoundingClientRect().top + window.scrollY - deckTop : 0;
      });

      const norm = (px: number) => Math.min(0.99, Math.max(0, px / scrollable));
      const rangeForNext = (nextTop: number): [number, number] => {
        const start = norm(nextTop - window.innerHeight * 0.88);
        const end = norm(nextTop - 76);
        return [start, Math.max(start + 0.04, Math.min(0.99, end))];
      };

      setShrinkRanges({
        0: rangeForNext(tops[1]),
        2: rangeForNext(tops[3]),
        3: rangeForNext(tops[4]),
        4: [0.97, 1],
      });
    };

    const updateActive = () => {
      const deck = deckRef.current;
      if (!deck) return;
      const probe = window.scrollY + 240;
      let current = 0;
      DECK_NAV.forEach((item, idx) => {
        const anchor = deck.querySelector<HTMLElement>(`[data-deck-anchor="${item.id}"]`);
        if (anchor && anchor.getBoundingClientRect().top + window.scrollY <= probe) {
          current = idx;
        }
      });
      setActivePage((prev) => (prev === current ? prev : current));
      onActivePageChange?.(DECK_NAV[current].id);
    };

    measureAnchors();
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', measureAnchors);
    const ro = new ResizeObserver(measureAnchors);
    if (deckRef.current) ro.observe(deckRef.current);

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', measureAnchors);
      ro.disconnect();
    };
  }, [onActivePageChange]);

  const scrollToDeckPage = (id: string) => {
    const anchor = document.querySelector<HTMLElement>(`[data-deck-anchor="${id}"]`);
    if (anchor) {
      const targetTop = anchor.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="product-deck"
      ref={deckRef}
      className="relative px-4 sm:px-6 pb-20 sm:pb-28 bg-[#F4F4F5] border-t border-zinc-200"
    >
      {/* Scroll-Scrubbed Vertical SVG Progress Spine (Desktop XL) */}
      <div className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white/95 px-2.5 py-3 backdrop-blur-md shadow-xl">
        <div className="relative h-[220px] w-2 flex items-center justify-center">
          <svg viewBox="0 0 8 220" className="h-full w-2 overflow-visible">
            <line
              x1="4"
              y1="6"
              x2="4"
              y2="214"
              stroke="#E4E4E7"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <motion.line
              x1="4"
              y1="6"
              x2="4"
              y2="214"
              stroke="#09090B"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
        </div>

        <div className="flex flex-col justify-between h-[220px]">
          {DECK_NAV.map((item, idx) => {
            const isActive = activePage === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToDeckPage(item.id)}
                title={`${item.num} ${item.label}`}
                className={`flex items-center gap-1.5 rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums transition cursor-pointer ${
                  isActive
                    ? 'bg-zinc-950 text-white'
                    : 'text-zinc-400 hover:text-zinc-950'
                }`}
              >
                {item.num}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-6xl pt-12 sm:pt-16">
        {/* Clean Deck Intro Bar with Sliding layoutId Active Chapter Indicator */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-300/80 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Product Walkthrough · Optical Depth Deck
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 mt-1">
              Every part of {CONTACT_INFO.brandName}, in sequence.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 shadow-2xs">
            {DECK_NAV.map((item, idx) => {
              const isActive = activePage === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToDeckPage(item.id)}
                  className={`relative rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-deck-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-zinc-950"
                    />
                  )}
                  <span className="relative z-10 tabular-nums">
                    {item.num} {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          {/* PAGE 01 / 05: Outreach Queue & Draft Inspector */}
          <div data-deck-anchor="inspector-showcase" aria-hidden="true" className="h-0" />
          <StackPage
            index={0}
            total={TOTAL_PAGES}
            id="inspector-showcase"
            progress={scrollYProgress}
            shrinkRange={shrinkRanges[0]}
            isDesktop={isDesktop}
            dark
            className="bg-[#0E121B] border-white/10 text-white"
          >
            <DraftInspectorPage />
          </StackPage>

          {/* PAGE 02 / 05: Scroll-Choreographed 6-Stage Pipeline (3 -> 3) */}
          <div data-deck-anchor="pipeline-showcase" aria-hidden="true" className="h-0" />
          <PipelineScrollShowcase />

          {/* PAGE 03 / 05: Crisp Side-by-Side Comparison */}
          <div data-deck-anchor="compare-showcase" aria-hidden="true" className="h-0" />
          <StackPage
            index={2}
            total={TOTAL_PAGES}
            id="compare-showcase"
            progress={scrollYProgress}
            shrinkRange={shrinkRanges[2]}
            isDesktop={isDesktop}
            className="bg-white border-zinc-200"
          >
            <div className="border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded bg-zinc-950 px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                  03 / 05
                </span>
                <span className="text-sm font-semibold text-zinc-950">
                  Why Supervisors Reply: Side-by-Side Comparison
                </span>
              </div>
              <span className="text-xs font-medium text-emerald-700">Interactive view</span>
            </div>

            <ComparisonShowcase />
          </StackPage>

          {/* PAGE 04 / 05: Customization Studio */}
          <div data-deck-anchor="customize" aria-hidden="true" className="h-0" />
          <StackPage
            index={3}
            total={TOTAL_PAGES}
            id="customize"
            progress={scrollYProgress}
            shrinkRange={shrinkRanges[3]}
            isDesktop={isDesktop}
            dark
            className="bg-[#11141C] border-white/10 text-white"
          >
            <div className="border-b border-white/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded bg-amber-300 px-2 py-0.5 text-[10px] font-bold text-zinc-950 tabular-nums">
                  04 / 05
                </span>
                <span className="text-sm font-semibold text-white">
                  Customization Studio &amp; Smart Filters
                </span>
              </div>
              <span className="text-xs text-emerald-300 font-medium">
                {selectedCustomizations.length} of {CUSTOMIZATION_OPTIONS.length} selected · Synced
                to Contact
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {CUSTOMIZATION_OPTIONS.map((opt) => {
                  const active = selectedCustomizations.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onToggleCustomization(opt.id)}
                      className={`text-left rounded-xl border p-5 transition-all cursor-pointer flex flex-col justify-between min-h-[168px] ${
                        active
                          ? 'border-white bg-white text-zinc-950 shadow-xl'
                          : 'border-white/12 bg-white/[0.04] text-white hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                            active
                              ? 'bg-zinc-100 text-zinc-700'
                              : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {opt.badge}
                        </span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            active
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-white/30'
                          }`}
                        >
                          {active && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold">{opt.title}</h3>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed ${
                            active ? 'text-zinc-600' : 'text-slate-300'
                          }`}
                        >
                          {opt.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                <span className="text-slate-300">
                  Click any module to include or remove it from your WhatsApp setup inquiry.
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-300 px-4 py-2 font-semibold text-zinc-950 hover:bg-amber-200 transition"
                >
                  <span>Continue to Contact Form</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </StackPage>

          {/* PAGE 05 / 05: Frequently Asked Questions */}
          <div data-deck-anchor="faq-section" aria-hidden="true" className="h-0" />
          <StackPage
            index={4}
            total={TOTAL_PAGES}
            id="faq-section"
            progress={scrollYProgress}
            shrinkRange={shrinkRanges[4]}
            isDesktop={isDesktop}
            className="bg-white border-zinc-200"
          >
            <div className="border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded bg-zinc-950 px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                  05 / 05
                </span>
                <span className="text-sm font-semibold text-zinc-950">
                  Frequently Asked Questions
                </span>
              </div>
              <span className="text-xs text-zinc-500">All Answers Open</span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                {FAQ_ITEMS.map((faq, idx) => (
                  <div key={faq.q} className="border-t-2 border-zinc-950 pt-4 space-y-1.5">
                    <div className="text-[11px] font-semibold text-blue-700 tabular-nums">
                      0{idx + 1}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-zinc-950">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#0B1120] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold">Ready to automate your CSC outreach?</div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    China CSC active nationwide • South Korea, Italy, Ireland, Turkey &amp; more
                    coming soon • Direct line {CONTACT_INFO.phoneDisplay}
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-amber-50 transition"
                >
                  <span>Go to Contact Desk</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </StackPage>
        </div>
      </div>
    </section>
  );
};
