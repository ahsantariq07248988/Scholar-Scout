import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Check } from 'lucide-react';
import { PIPELINE_STAGES, type PipelineStage } from '../data/projectData';

type BeatIndex = 0 | 1;

const PHASE_TABS: { id: BeatIndex; label: string; count: string; jumpPct: number }[] = [
  { id: 0, label: 'Stages 01–03', count: '3', jumpPct: 0.04 },
  { id: 1, label: 'Stages 04–06', count: '3', jumpPct: 0.85 },
];

const STAGE_PAIR_ONE = PIPELINE_STAGES.slice(0, 3);
const STAGE_PAIR_TWO = PIPELINE_STAGES.slice(3, 6);

const StageEditorialCard: React.FC<{
  stage: PipelineStage;
  featured?: boolean;
}> = ({ stage, featured = false }) => {
  return (
    <div
      className={`relative rounded-xl border p-5 flex flex-col justify-between h-full transition-colors duration-300 overflow-hidden ${
        featured
          ? 'bg-[#0B1120] border-[#0B1120] text-white shadow-lg'
          : 'bg-[#FAFBFD] border-zinc-200 text-zinc-900 hover:bg-white hover:border-zinc-300'
      }`}
    >
      {/* Subtle architectural watermark numeral */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2 right-3 text-[64px] leading-none font-extrabold tracking-tighter select-none tabular-nums ${
          featured ? 'text-white/[0.06]' : 'text-zinc-200/75'
        }`}
      >
        0{stage.id}
      </span>

      <div className="relative z-10 space-y-3">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider tabular-nums ${
              featured
                ? 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/25'
                : 'bg-blue-50 text-blue-700 border border-blue-100'
            }`}
          >
            {stage.stepNumber}
          </span>
        </div>

        <div className="pr-8">
          <h3
            className={`text-[15px] font-bold leading-snug tracking-tight ${
              featured ? 'text-white' : 'text-zinc-950'
            }`}
          >
            {stage.title}
          </h3>
          <p
            className={`mt-1 text-xs leading-relaxed ${
              featured ? 'text-slate-300' : 'text-zinc-500'
            }`}
          >
            {stage.subtitle}
          </p>
        </div>

        <p
          className={`text-xs leading-relaxed ${
            featured ? 'text-slate-300/90' : 'text-zinc-600'
          }`}
        >
          {stage.description}
        </p>

        <div
          className={`pt-3 border-t space-y-1.5 ${
            featured ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          {stage.highlights.slice(0, 2).map((item) => (
            <div
              key={item}
              className={`flex items-start gap-2 text-[11.5px] leading-snug ${
                featured ? 'text-slate-200' : 'text-zinc-700'
              }`}
            >
              <Check
                className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${
                  featured ? 'text-emerald-400' : 'text-emerald-600'
                }`}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`relative z-10 mt-4 pt-3 border-t flex items-baseline justify-between gap-2 ${
          featured ? 'border-white/10' : 'border-zinc-200/80'
        }`}
      >
        <span
          className={`text-[10.5px] font-medium uppercase tracking-wider ${
            featured ? 'text-slate-400' : 'text-zinc-500'
          }`}
        >
          {stage.statLabel}
        </span>
        <span
          className={`text-sm font-bold tabular-nums ${
            featured ? 'text-amber-300' : 'text-zinc-950'
          }`}
        >
          {stage.statValue}
        </span>
      </div>
    </div>
  );
};

export const PipelineScrollShowcase: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeBeat, setActiveBeat] = useState<BeatIndex>(0);

  // Clean 2-beat pinned scroll choreography: Stages 01–03 -> Stages 04–06
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Subtle crisp recession + fade-out as Page 03 slides over Page 02 (no text blur)
  const { scrollYProgress: exitProgress } = useScroll({
    target: trackRef,
    offset: ['end end', 'end start'],
  });
  const cardScale = useTransform(exitProgress, [0, 1], [1, 0.96]);
  const cardOpacity = useTransform(exitProgress, [0, 0.45, 0.9], [1, 1, 0]);
  const cardVeil = useTransform(exitProgress, [0, 1], [0, 0.14]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next: BeatIndex = v < 0.46 ? 0 : 1;
    setActiveBeat((prev) => (prev === next ? prev : next));
  });

  const jumpToBeat = (beat: BeatIndex) => {
    const el = trackRef.current;
    if (!el) return;
    const pct = PHASE_TABS[beat].jumpPct;
    const rectTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: rectTop + scrollable * pct,
      behavior: 'smooth',
    });
  };

  // Beat 1 (Stages 01, 02, 03)
  const b1Opacity = useTransform(smooth, [0, 0.36, 0.5], [1, 1, 0]);
  const b1Y = useTransform(smooth, [0, 0.36, 0.5], [0, 0, -24]);
  const b1Scale = useTransform(smooth, [0, 0.36, 0.5], [1, 1, 0.97]);
  const b1Blur = useTransform(smooth, [0.36, 0.5], [0, 3.5]);
  const b1Filter = useMotionTemplate`blur(${b1Blur}px)`;
  const b1Rail = useTransform(smooth, [0, 0.42], [0.25, 1]);

  // Beat 2 (Stages 04, 05, 06)
  const b2Opacity = useTransform(smooth, [0.42, 0.58, 1], [0, 1, 1]);
  const b2Y = useTransform(smooth, [0.42, 0.58, 1], [28, 0, 0]);
  const b2Scale = useTransform(smooth, [0.42, 0.58, 1], [0.97, 1, 1]);
  const b2Rail = useTransform(smooth, [0.48, 0.92], [0, 1]);
  const b2Card0Y = useTransform(smooth, [0.42, 0.54], [18, 0]);
  const b2Card1Y = useTransform(smooth, [0.45, 0.57], [28, 0]);
  const b2Card2Y = useTransform(smooth, [0.48, 0.6], [38, 0]);

  const b2CardYs = [b2Card0Y, b2Card1Y, b2Card2Y];

  return (
    <div
      ref={trackRef}
      id="pipeline-showcase"
      className="relative z-[11] mb-10 lg:mb-[30vh] lg:h-[220vh]"
    >
      {/* Desktop: Pinned 220vh Scroll-Choreographed 3 -> 3 Stages Showcase */}
      <div className="hidden lg:block sticky top-[76px]">
        <motion.div
          style={{ scale: cardScale, opacity: cardOpacity, transformOrigin: 'top center' }}
          className="relative rounded-2xl border border-zinc-200 bg-white shadow-[0_30px_85px_-22px_rgba(9,9,11,0.24)] overflow-hidden will-change-transform"
        >
          {/* Persistent Header Bar with Shared layoutId Phase Switcher */}
          <div className="border-b border-zinc-200 bg-zinc-50/90 px-5 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                02 / 05
              </span>
              <span className="text-sm font-semibold text-zinc-950">
                6-Stage Automation Pipeline
              </span>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1">
              {PHASE_TABS.map((tab) => {
                const active = activeBeat === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => jumpToBeat(tab.id)}
                    className={`relative rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      active ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pipeline-phase-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-md bg-zinc-950"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 rounded px-1.5 py-px text-[10px] font-bold tabular-nums ${
                        active ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 whitespace-nowrap">
              KR · IT · IE · TR + 4 more: Soon
            </span>
          </div>

          {/* Scroll-Driven Hairline Progress Rail */}
          <div className="h-[2px] w-full bg-zinc-100 overflow-hidden">
            <motion.div
              style={{ scaleX: smooth, transformOrigin: 'left center' }}
              className="h-full bg-blue-600"
            />
          </div>

          {/* Viewport Stage Area (Fits cleanly inside 720px–1080px laptops) */}
          <div className="relative h-[min(560px,calc(100vh-158px))] min-h-[480px] p-5 xl:p-6">
            {/* BEAT 1: 3 Cards (Stages 01, 02, 03) */}
            <motion.div
              style={{
                opacity: b1Opacity,
                y: b1Y,
                scale: b1Scale,
                filter: b1Filter,
              }}
              className={`absolute inset-5 xl:inset-6 flex flex-col gap-3.5 will-change-transform ${
                activeBeat === 0 ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
              }`}
            >
              <div className="flex items-center justify-between gap-4 shrink-0">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                    Phase I · Discovery &amp; Research Fit
                  </span>
                  <h3 className="text-lg font-bold text-zinc-950 tracking-tight leading-snug">
                    Find every eligible supervisor &amp; verify genuine alignment
                  </h3>
                </div>
                <div className="flex items-center gap-3 w-56 shrink-0">
                  <span className="text-[11px] font-semibold text-zinc-500 tabular-nums whitespace-nowrap">
                    01 → 03
                  </span>
                  <div className="h-1 flex-1 rounded-full bg-zinc-200 overflow-hidden">
                    <motion.div
                      style={{ scaleX: b1Rail, transformOrigin: 'left center' }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
                {STAGE_PAIR_ONE.map((stage) => (
                  <div key={stage.id} className="h-full min-h-0">
                    <StageEditorialCard stage={stage} />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* BEAT 2: 3 Cards (Stages 04, 05, 06) */}
            <motion.div
              style={{
                opacity: b2Opacity,
                y: b2Y,
                scale: b2Scale,
              }}
              className={`absolute inset-5 xl:inset-6 flex flex-col gap-3.5 will-change-transform ${
                activeBeat === 1 ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
              }`}
            >
              <div className="flex items-center justify-between gap-4 shrink-0">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    Phase II · Literature, Drafting &amp; Morning Delivery
                  </span>
                  <h3 className="text-lg font-bold text-zinc-950 tracking-tight leading-snug">
                    Tailor every letter around 2024–2026 papers &amp; deliver on China time
                  </h3>
                </div>
                <div className="flex items-center gap-3 w-56 shrink-0">
                  <span className="text-[11px] font-semibold text-zinc-500 tabular-nums whitespace-nowrap">
                    04 → 06
                  </span>
                  <div className="h-1 flex-1 rounded-full bg-zinc-200 overflow-hidden">
                    <motion.div
                      style={{ scaleX: b2Rail, transformOrigin: 'left center' }}
                      className="h-full bg-emerald-600 rounded-full"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
                {STAGE_PAIR_TWO.map((stage, i) => (
                  <motion.div
                    key={stage.id}
                    style={{ y: b2CardYs[i] }}
                    className="h-full min-h-0 will-change-transform"
                  >
                    <StageEditorialCard stage={stage} featured={stage.id === 6} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Subtle dark recession veil when Page 03 glides over */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: cardVeil }}
            className="pointer-events-none absolute inset-0 bg-zinc-950 z-30"
          />
        </motion.div>
      </div>

      {/* Mobile & Tablet: Natural Vertical 3 -> 3 Stages Flow */}
      <div className="lg:hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_20px_60px_-20px_rgba(9,9,11,0.18)] overflow-hidden">
        <div className="border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
              02 / 05
            </span>
            <span className="text-sm font-semibold text-zinc-950">
              6-Stage Automation Pipeline
            </span>
          </div>
          <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10.5px] font-semibold text-amber-800">
            KR · IT · IE · TR + 4 more: Soon
          </span>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          <div className="space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              Phase I · Stages 01–03 (Discovery &amp; Fit)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {STAGE_PAIR_ONE.map((stage, i) => (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <StageEditorialCard stage={stage} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              Phase II · Stages 04–06 (Personalization &amp; Delivery)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {STAGE_PAIR_TWO.map((stage, i) => (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <StageEditorialCard stage={stage} featured={stage.id === 6} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
