import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
} from 'framer-motion';
import { ArrowLeftRight, Check, Lock, Mail } from 'lucide-react';
import { DRAFT_SAMPLES } from '../data/projectData';

type BlockId = 'opening' | 'citation' | 'synergy' | 'closing';

const STRUCTURE_BLOCKS: {
  id: BlockId;
  num: string;
  label: string;
  sourceLabel: string;
  shareClass: string;
  widths: string[];
  note: string;
}[] = [
  {
    id: 'opening',
    num: '01',
    label: 'Salutation & Opening',
    sourceLabel: 'Salutation Check',
    shareClass: 'flex-[1.1]',
    widths: ['w-2/5', 'w-11/12'],
    note: 'Verified surname greeting referencing the professor’s lab focus.',
  },
  {
    id: 'citation',
    num: '02',
    label: '2024–2026 Paper Citation',
    sourceLabel: 'OpenAlex Papers',
    shareClass: 'flex-[2]',
    widths: ['w-full', 'w-5/6', 'w-2/3'],
    note: 'Mentions recent OpenAlex publication findings directly in context.',
  },
  {
    id: 'synergy',
    num: '03',
    label: 'Research Synergy Bridge',
    sourceLabel: 'Cosine Alignment',
    shareClass: 'flex-[2.2]',
    widths: ['w-11/12', 'w-full', 'w-3/4'],
    note: 'Connects your exact methods and projects to their ongoing direction.',
  },
  {
    id: 'closing',
    num: '04',
    label: 'CV & Interview Request',
    sourceLabel: '2-Page CV Queue',
    shareClass: 'flex-[1.1]',
    widths: ['w-4/5', 'w-1/2'],
    note: 'Concise closing with 2-page Academic CV attached for CSC supervision.',
  },
];

interface RollingNumberProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

const RollingNumber: React.FC<RollingNumberProps> = ({
  value,
  decimals = 0,
  suffix = '',
}) => {
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 260, damping: 28, restDelta: 0.001 });
  const [display, setDisplay] = useState(value.toFixed(decimals));

  useEffect(() => {
    mv.set(value);
  }, [value, mv]);

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplay(latest.toFixed(decimals));
  });

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
};

export const DraftInspectorPage: React.FC = () => {
  const [profIdx, setProfIdx] = useState(0);
  const [angleIdx, setAngleIdx] = useState(0);
  const [swappedSurname, setSwappedSurname] = useState(false);
  const [activeBlock, setActiveBlock] = useState<BlockId>('citation');
  const [queuedMap, setQueuedMap] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);

  const currentProf = DRAFT_SAMPLES[profIdx];
  const currentAngle = currentProf.angles[angleIdx] ?? currentProf.angles[0];
  const cosineRatio = parseFloat(currentProf.cosine);
  const cosinePct = Math.round(cosineRatio * 100);
  const isQueued = Boolean(queuedMap[currentProf.id]);

  const greetingText = swappedSurname
    ? currentProf.swappedGreeting.replace(',', '')
    : currentProf.surnameGreeting.replace(',', '');

  const currentBlockInfo =
    STRUCTURE_BLOCKS.find((b) => b.id === activeBlock) ?? STRUCTURE_BLOCKS[0];

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={rootRef}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden group/inspector"
      style={
        {
          '--spot-x': '50%',
          '--spot-y': '30%',
        } as React.CSSProperties
      }
    >
      {/* Subtle GPU Pointer-Tracked Surface Light (Zero Re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/inspector:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(520px circle at var(--spot-x) var(--spot-y), rgba(255,255,255,0.065), transparent 62%)',
        }}
      />

      {/* Top Bar with Shared-Element layoutId Professor Switcher */}
      <div className="relative z-10 border-b border-white/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-zinc-950 tabular-nums">
            01 / 05
          </span>
          <span className="text-sm font-semibold text-white">
            Outreach Queue &amp; Draft Inspector
          </span>
          <span className="hidden xl:inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300">
            {currentProf.tier} · {currentProf.agencyCode}
          </span>
        </div>

        <div className="flex flex-wrap sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] p-1 w-full sm:w-auto">
          {DRAFT_SAMPLES.map((prof, idx) => {
            const active = profIdx === idx;
            return (
              <button
                key={prof.id}
                type="button"
                onClick={() => {
                  setProfIdx(idx);
                  setAngleIdx(0);
                  setSwappedSurname(false);
                }}
                className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'text-zinc-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="inspector-prof-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-white"
                  />
                )}
                <span className="relative z-10">{prof.professorFull}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Inspector Workspace */}
      <div className="relative z-10 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Metadata Rail (Bidirectionally Linked to Blueprint Layers) */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* 01 -> Salutation Roll Check */}
          <div
            onMouseEnter={() => setActiveBlock('opening')}
            onClick={() => setActiveBlock('opening')}
            className={`rounded-xl border p-4 flex items-center justify-between gap-3 transition-all duration-300 cursor-pointer ${
              activeBlock === 'opening'
                ? 'border-amber-300/70 bg-amber-400/15 shadow-[0_0_0_1px_rgba(252,211,77,0.22)]'
                : 'border-amber-400/20 bg-amber-400/[0.07] opacity-80 hover:opacity-100'
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300 truncate">
                  Salutation Check · {currentProf.university}
                </span>
                {activeBlock === 'opening' && (
                  <span className="rounded bg-amber-300/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-200 shrink-0">
                    01
                  </span>
                )}
              </div>
              <div className="relative h-7 overflow-hidden mt-0.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentProf.id}-${swappedSurname ? 'swap' : 'std'}`}
                    initial={{ y: 14, opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -14, opacity: 0, filter: 'blur(4px)' }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="text-base font-bold text-white"
                  >
                    {greetingText}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="text-xs text-slate-300 truncate">{currentProf.email}</div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveBlock('opening');
                setSwappedSurname((s) => !s);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-300 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-200 transition cursor-pointer shrink-0"
            >
              <motion.span
                animate={{ rotate: swappedSurname ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="inline-flex"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
              </motion.span>
              Swap
            </motion.button>
          </div>

          {/* 03 -> Animated Radial SVG Match Gauge */}
          <div
            onMouseEnter={() => setActiveBlock('synergy')}
            onClick={() => setActiveBlock('synergy')}
            className={`rounded-xl border p-4 flex items-center gap-4 transition-all duration-300 cursor-pointer ${
              activeBlock === 'synergy'
                ? 'border-emerald-400/60 bg-emerald-400/[0.08] shadow-[0_0_0_1px_rgba(52,211,153,0.2)]'
                : 'border-white/10 bg-white/[0.04] opacity-80 hover:opacity-100'
            }`}
          >
            <div className="relative h-16 w-16 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="4.5"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: cosineRatio }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <span className="absolute text-xs font-bold text-white">
                <RollingNumber value={cosinePct} suffix="%" />
              </span>
            </div>

            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-white">Research Alignment</span>
                <span className="text-emerald-300 font-semibold">
                  <RollingNumber value={cosineRatio} decimals={3} />
                </span>
                {activeBlock === 'synergy' && (
                  <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-200 shrink-0">
                    03
                  </span>
                )}
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentProf.id}
                  initial={{ opacity: 0, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.25 }}
                  className="text-xs text-slate-300 leading-relaxed line-clamp-3"
                >
                  {currentProf.synergyBridge}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* 02 -> OpenAlex Papers Linked to Citation Block */}
          <div
            onMouseEnter={() => setActiveBlock('citation')}
            onClick={() => setActiveBlock('citation')}
            className="space-y-2 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Cited OpenAlex Papers (2024–2026)
              </div>
              {activeBlock === 'citation' && (
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                  Linked 02
                </span>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentProf.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-2"
              >
                {currentProf.papers.map((paper, idx) => (
                  <motion.div
                    key={paper.title}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06, duration: 0.28 }}
                    className={`rounded-xl border p-3.5 transition-all duration-300 ${
                      activeBlock === 'citation'
                        ? 'border-white/35 bg-white/[0.09] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]'
                        : 'border-white/10 bg-white/[0.035] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="text-xs font-medium text-white leading-snug line-clamp-2">
                      ({paper.year}) {paper.title}
                    </div>
                    <div className="text-[11px] text-amber-300/90 mt-1">{paper.venue}</div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="text-[11px] text-slate-400 pt-0.5">
            {currentProf.department} · Hover any source or draft layer to trace linkage
          </div>
        </div>

        {/* Right Crisp White Paper Inspector (Body 100% Redacted with Interactive X-Ray Blueprint) */}
        <div className="lg:col-span-7 rounded-xl bg-white text-zinc-900 p-5 sm:p-6 shadow-2xl space-y-4">
          {/* Pitch Angle Segmented Control with Shared layoutId */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
            <span className="text-xs font-semibold text-zinc-500">
              Pitch Angle ·{' '}
              <strong className="text-zinc-900">
                <RollingNumber value={currentAngle.wordCount} /> words
              </strong>
            </span>

            <div className="flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1">
              {currentProf.angles.map((ang, idx) => {
                const active = angleIdx === idx;
                return (
                  <button
                    key={ang.name}
                    type="button"
                    onClick={() => setAngleIdx(idx)}
                    className={`relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="inspector-angle-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-zinc-950"
                      />
                    )}
                    <span className="relative z-10">{ang.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject Line with Blur Cross-Fade */}
          <div>
            <div className="text-[11px] font-medium text-zinc-500 mb-1">
              Generated Subject Line
            </div>
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentAngle.subject}
                  initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm font-semibold text-zinc-950 break-words"
                >
                  {currentAngle.subject}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Redacted Blueprint (Body Hidden, Live Structural Anatomy Bar) */}
          <div className="rounded-xl border border-zinc-200 bg-[#FAFBFD] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-900">
                Letter Blueprint: Trace each layer
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                <Lock className="h-3 w-3 text-zinc-500" />
                Body kept private
              </span>
            </div>

            {/* Proportional Segment Anatomy Rail */}
            <div className="flex items-center gap-1" role="tablist" aria-label="Letter structure">
              {STRUCTURE_BLOCKS.map((block) => {
                const isActive = activeBlock === block.id;
                return (
                  <button
                    key={block.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveBlock(block.id)}
                    onClick={() => setActiveBlock(block.id)}
                    className={`${block.shareClass} h-2 rounded-full transition-colors duration-200 cursor-pointer ${
                      isActive ? 'bg-zinc-950' : 'bg-zinc-200 hover:bg-zinc-300'
                    }`}
                    title={block.label}
                  />
                );
              })}
            </div>

            {/* Stacked Focus Blueprint Rows */}
            <div className="space-y-1.5">
              {STRUCTURE_BLOCKS.map((block) => {
                const isActive = activeBlock === block.id;
                return (
                  <button
                    key={block.id}
                    type="button"
                    onMouseEnter={() => setActiveBlock(block.id)}
                    onClick={() => setActiveBlock(block.id)}
                    className={`relative w-full overflow-hidden text-left rounded-lg px-3.5 py-2.5 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-white shadow-sm border border-zinc-200 opacity-100'
                        : 'border border-transparent opacity-55 hover:opacity-85 hover:bg-white/60'
                    }`}
                  >
                    {isActive && (
                      <>
                        <motion.span
                          layoutId="blueprint-active-bar"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-zinc-950"
                        />
                        <motion.span
                          key={`${currentProf.id}-${block.id}-scan`}
                          aria-hidden="true"
                          initial={{ x: '-100%', opacity: 0.7 }}
                          animate={{ x: '220%', opacity: 0 }}
                          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-zinc-900/[0.05] to-transparent"
                        />
                      </>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[10px] font-bold text-zinc-400 tabular-nums">
                          {block.num}
                        </span>
                        <span className="text-[11px] font-semibold text-zinc-900 truncate">
                          {block.label}
                        </span>
                      </div>

                      {block.id === 'opening' ? (
                        <span className="text-[11px] font-medium text-zinc-500 shrink-0">
                          {greetingText}
                        </span>
                      ) : (
                        isActive && (
                          <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 shrink-0">
                            {block.sourceLabel}
                          </span>
                        )
                      )}
                    </div>

                    {/* Clean tactile redacted lines */}
                    <div className="mt-1.5 space-y-1 pl-5">
                      {block.widths.map((w, i) => (
                        <div
                          key={i}
                          className={`h-2 rounded-full transition-colors duration-300 ${w} ${
                            isActive ? 'bg-zinc-300/90' : 'bg-zinc-200/70'
                          }`}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Active Layer Explanation */}
            <div className="border-t border-zinc-200 pt-2.5 min-h-[26px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentBlockInfo.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="text-xs text-zinc-600"
                >
                  <strong className="text-zinc-900">{currentBlockInfo.label}:</strong>{' '}
                  {currentBlockInfo.note}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Day-7 Status Strip (No Raw Follow-up Text) */}
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-emerald-900">
              Day-7 Same-Thread Follow-Up Enabled
            </span>
            <span className="text-emerald-700">Auto-skipped if professor replies</span>
          </div>

          {/* 04 -> Interactive Queue Toggle Footer (Linked to Closing Layer) */}
          <div
            onMouseEnter={() => setActiveBlock('closing')}
            className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border p-2.5 text-xs transition-all duration-300 ${
              activeBlock === 'closing'
                ? 'border-zinc-950/25 bg-zinc-50'
                : 'border-zinc-100 bg-transparent'
            }`}
          >
            <div className="flex items-center gap-2 pl-1">
              <span className="text-zinc-500">Sender: {currentProf.senderAccount}</span>
              {activeBlock === 'closing' && (
                <span className="rounded bg-zinc-200/80 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-700">
                  Linked 04
                </span>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                setQueuedMap((prev) => ({
                  ...prev,
                  [currentProf.id]: !prev[currentProf.id],
                }))
              }
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isQueued
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-zinc-950 text-white hover:bg-zinc-800'
              }`}
            >
              <AnimatePresence mode="wait">
                {isQueued ? (
                  <motion.span
                    key="queued"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Queued for 08:15 CST
                  </motion.span>
                ) : (
                  <motion.span
                    key="queue"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Approve &amp; Queue (+2-Page CV)
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
