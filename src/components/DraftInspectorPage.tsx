import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
} from 'framer-motion';
import { Check, Lock, Mail } from 'lucide-react';
import { OUTREACH_TRACKS } from '../data/projectData';

type BlockId = 'opening' | 'research' | 'synergy' | 'closing';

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
    label: 'Personalized Opening',
    sourceLabel: 'Supervisor Match',
    shareClass: 'flex-[1.1]',
    widths: ['w-2/5', 'w-11/12'],
    note: 'Addressed accurately to the matched professor and their department.',
  },
  {
    id: 'research',
    num: '02',
    label: 'Lab & Research Context',
    sourceLabel: 'Matched Focus',
    shareClass: 'flex-[2]',
    widths: ['w-full', 'w-5/6', 'w-2/3'],
    note: 'Shows genuine familiarity with the supervisor’s current academic direction.',
  },
  {
    id: 'synergy',
    num: '03',
    label: 'Research Synergy Bridge',
    sourceLabel: 'Profile Fit',
    shareClass: 'flex-[2.2]',
    widths: ['w-11/12', 'w-full', 'w-3/4'],
    note: 'Connects your exact skills and thesis work to their ongoing projects.',
  },
  {
    id: 'closing',
    num: '04',
    label: 'CV & Supervision Request',
    sourceLabel: 'Ready to Send',
    shareClass: 'flex-[1.1]',
    widths: ['w-4/5', 'w-1/2'],
    note: 'Concise closing with your academic CV attached cleanly for review.',
  },
];

interface RollingNumberProps {
  value: number;
  suffix?: string;
}

const RollingNumber: React.FC<RollingNumberProps> = ({ value, suffix = '' }) => {
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 260, damping: 28, restDelta: 0.001 });
  const [display, setDisplay] = useState(String(value));

  useEffect(() => {
    mv.set(value);
  }, [value, mv]);

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplay(String(Math.round(latest)));
  });

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
};

export const DraftInspectorPage: React.FC = () => {
  const [trackIdx, setTrackIdx] = useState(0);
  const [angleIdx, setAngleIdx] = useState(0);
  const [activeBlock, setActiveBlock] = useState<BlockId>('research');
  const [queuedMap, setQueuedMap] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);

  const currentTrack = OUTREACH_TRACKS[trackIdx];
  const currentAngle = currentTrack.angles[angleIdx] ?? currentTrack.angles[0];
  const isQueued = Boolean(queuedMap[currentTrack.id]);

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
      {/* Subtle GPU Pointer-Tracked Surface Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/inspector:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(520px circle at var(--spot-x) var(--spot-y), rgba(255,255,255,0.065), transparent 62%)',
        }}
      />

      {/* Top Bar with Shared-Element layoutId Track Switcher */}
      <div className="relative z-10 border-b border-white/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-zinc-950 tabular-nums">
            01 / 05
          </span>
          <span className="text-sm font-semibold text-white">
            Tailored Outreach Preview
          </span>
          <span className="hidden xl:inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300">
            {currentTrack.universityType}
          </span>
        </div>

        <div className="flex flex-wrap sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] p-1 w-full sm:w-auto">
          {OUTREACH_TRACKS.map((track, idx) => {
            const active = trackIdx === idx;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  setTrackIdx(idx);
                  setAngleIdx(0);
                }}
                className={`relative flex-1 sm:flex-none rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'text-zinc-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="inspector-track-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-white"
                  />
                )}
                <span className="relative z-10">{track.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workspace */}
      <div className="relative z-10 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Outcome Rail */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* 01 -> Target Supervisor */}
          <div
            onMouseEnter={() => setActiveBlock('opening')}
            onClick={() => setActiveBlock('opening')}
            className={`rounded-xl border p-4 transition-all duration-300 cursor-pointer ${
              activeBlock === 'opening'
                ? 'border-amber-300/70 bg-amber-400/15 shadow-[0_0_0_1px_rgba(252,211,77,0.22)]'
                : 'border-amber-400/20 bg-amber-400/[0.07] opacity-80 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300 truncate">
                Target Match · {currentTrack.discipline}
              </span>
              {activeBlock === 'opening' && (
                <span className="rounded bg-amber-300/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-200 shrink-0">
                  01
                </span>
              )}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-1 space-y-0.5"
              >
                <div className="text-sm sm:text-base font-bold text-white">
                  {currentTrack.recipientLabel}
                </div>
                <div className="text-xs text-slate-300">{currentTrack.universityType}</div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 03 -> Animated Radial SVG Fit Gauge */}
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
                  animate={{ pathLength: currentTrack.fitScore / 100 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <span className="absolute text-xs font-bold text-white">
                <RollingNumber value={currentTrack.fitScore} suffix="%" />
              </span>
            </div>

            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-white">Profile Fit</span>
                {activeBlock === 'synergy' && (
                  <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-200 shrink-0">
                    03
                  </span>
                )}
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTrack.id}
                  initial={{ opacity: 0, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.25 }}
                  className="text-xs text-slate-300 leading-relaxed line-clamp-3"
                >
                  {currentTrack.focusHighlight}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* 02 -> Key Quality Guarantees */}
          <div
            onMouseEnter={() => setActiveBlock('research')}
            onClick={() => setActiveBlock('research')}
            className="space-y-2 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Quality Checks Applied
              </div>
              {activeBlock === 'research' && (
                <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                  Linked 02
                </span>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrack.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-2"
              >
                {currentTrack.summaryPoints.map((point, idx) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.25 }}
                    className={`rounded-xl border p-3 flex items-start gap-2.5 text-xs transition-all duration-300 ${
                      activeBlock === 'research'
                        ? 'border-white/35 bg-white/[0.09] text-white'
                        : 'border-white/10 bg-white/[0.035] text-slate-300 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="leading-snug">{point}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Crisp White Paper Preview (Body 100% Redacted) */}
        <div className="lg:col-span-7 rounded-xl bg-white text-zinc-900 p-5 sm:p-6 shadow-2xl space-y-4">
          {/* Pitch Angle Segmented Control */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
            <span className="text-xs font-semibold text-zinc-500">
              Outreach Angle ·{' '}
              <strong className="text-zinc-900">
                <RollingNumber value={currentAngle.wordCount} /> words
              </strong>
            </span>

            <div className="flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1">
              {currentTrack.angles.map((ang, idx) => {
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

          {/* Subject Line */}
          <div>
            <div className="text-[11px] font-medium text-zinc-500 mb-1">
              Tailored Subject Line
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

          {/* Interactive Redacted Letter Blueprint */}
          <div className="rounded-xl border border-zinc-200 bg-[#FAFBFD] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-900">
                Letter Structure: Trace each layer
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                <Lock className="h-3 w-3 text-zinc-500" />
                Body kept private
              </span>
            </div>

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
                          key={`${currentTrack.id}-${block.id}-scan`}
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

                      {isActive && (
                        <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 shrink-0">
                          {block.sourceLabel}
                        </span>
                      )}
                    </div>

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

          {/* Reply Protection Strip */}
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-emerald-900">
              Smart Follow-Up &amp; Reply Protection
            </span>
            <span className="text-emerald-700">Auto-paused when professor replies</span>
          </div>

          {/* Interactive Queue Toggle Footer */}
          <div
            onMouseEnter={() => setActiveBlock('closing')}
            className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border p-2.5 text-xs transition-all duration-300 ${
              activeBlock === 'closing'
                ? 'border-zinc-950/25 bg-zinc-50'
                : 'border-zinc-100 bg-transparent'
            }`}
          >
            <div className="flex items-center gap-2 pl-1">
              <span className="text-zinc-500">Academic CV attached cleanly</span>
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
                  [currentTrack.id]: !prev[currentTrack.id],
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
                    Queued for Delivery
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
                    Approve &amp; Queue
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
