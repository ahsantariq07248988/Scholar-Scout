import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CUSTOMIZATION_OPTIONS,
  SCHOLARSHIP_REGIONS,
} from '../data/projectData';

interface ContactSectionProps {
  selectedCustomizations: string[];
  onToggleCustomization: (id: string) => void;
  onNotify?: (msg: string) => void;
  presetConfig?: { degree: string; field: string; scope: string } | null;
}

const DEGREE_OPTIONS = [
  { id: 'PhD (CSC Scholarship)', short: 'PhD' },
  { id: "Master's (CSC Scholarship)", short: "Master's" },
  { id: 'Postdoc / Research Fellowship', short: 'Postdoc' },
  { id: 'Consultancy / Multi-Student Setup', short: 'Consultancy' },
];

const CHINA_FILTERS = [
  { value: 'All CSC Universities Across China (Default)', label: 'All China (Default)' },
  { value: 'Filter: C9 & Tier-1 Universities', label: 'C9 & Tier-1' },
  { value: 'Filter: Specific Province / City Shortlist', label: 'City / Province' },
];

const UPCOMING_REGIONS = SCHOLARSHIP_REGIONS.filter((r) => r.status !== 'active');
const CHINA_FILTER_VALUES = new Set(CHINA_FILTERS.map((f) => f.value));

const QUICK_FIELDS = [
  'CS & AI',
  'Chemistry',
  'Mechanical',
  'Electrical',
  'Materials',
  'Biotech',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedCustomizations,
  onToggleCustomization,
  onNotify,
  presetConfig,
}) => {
  const [name, setName] = useState('');
  const [degree, setDegree] = useState('PhD (CSC Scholarship)');
  const [field, setField] = useState('');
  const [tierPref, setTierPref] = useState('All CSC Universities Across China (Default)');
  const [intake, setIntake] = useState('2027 Intake');
  const [notes, setNotes] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const isChinaActive = CHINA_FILTER_VALUES.has(tierPref);
  const selectedUpcoming = UPCOMING_REGIONS.find((r) => r.contactValue === tierPref);
  const isUpcomingSelected = !isChinaActive;

  useEffect(() => {
    if (!presetConfig) return;
    setDegree(presetConfig.degree);
    if (presetConfig.field) setField(presetConfig.field);
    const matched = UPCOMING_REGIONS.find(
      (r) =>
        r.contactValue === presetConfig.scope ||
        presetConfig.scope.toLowerCase().includes(r.country.toLowerCase())
    );
    if (matched) {
      setTierPref(matched.contactValue);
      setIntake('Early Access Waitlist');
    } else {
      setTierPref(presetConfig.scope);
    }
  }, [presetConfig]);

  const selectedLabels = useMemo(
    () =>
      CUSTOMIZATION_OPTIONS.filter((o) => selectedCustomizations.includes(o.id)).map(
        (o) => o.title
      ),
    [selectedCustomizations]
  );

  const whatsappMessage = useMemo(() => {
    const lines = [
      `Assalam-o-Alaikum! I want to inquire about *${CONTACT_INFO.brandName}* (CSC Scholarship Acceptance Letter Tool).`,
      '',
      `Name: ${name.trim() || 'Not specified'}`,
      `Target Degree: ${degree}`,
      `Intake / Timeline: ${intake}`,
      `Major / Research Field: ${field.trim() || 'Not specified'}`,
      `University Scope: ${tierPref}`,
      `Customizations: ${
        selectedLabels.length > 0 ? selectedLabels.join(', ') : 'Standard Full Setup'
      }`,
    ];
    if (notes.trim()) {
      lines.push(`Additional Notes: ${notes.trim()}`);
    }
    lines.push('', 'Please share setup details and next steps. Thank you!');
    return lines.join('\n');
  }, [name, degree, intake, field, tierPref, selectedLabels, notes]);

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const readinessCount =
    (name.trim() ? 1 : 0) + (field.trim() ? 1 : 0) + (degree ? 1 : 0);
  const readinessPct = Math.round((readinessCount / 3) * 100);

  const handlePanelPointer = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phoneDisplay);
      setCopiedPhone(true);
      onNotify?.(`Copied ${CONTACT_INFO.phoneDisplay}`);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopiedMsg(true);
      onNotify?.('WhatsApp message copied');
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#FAFAFB] border-t border-zinc-200 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl space-y-10 sm:space-y-12">
        {/* Editorial Opening Header + 3-Step Onboarding Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Direct Setup &amp; Inquiry Desk
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.05] text-zinc-950">
              Get started with {CONTACT_INFO.brandName}.
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Configure your research preferences below or message directly on WhatsApp. Your
              setup goes straight to {CONTACT_INFO.ownerName} with every detail pre-filled.
            </p>
          </div>

          {/* Minimal 3-Step Onboarding Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 border-t lg:border-t-0 lg:border-l border-zinc-200 pt-5 lg:pt-0 lg:pl-8 lg:shrink-0">
            {[
              { num: '01', label: 'Send CV & field' },
              { num: '02', label: 'Pipeline tailored' },
              { num: '03', label: 'Morning outreach' },
            ].map((step) => (
              <div key={step.num} className="space-y-1 min-w-0">
                <div className="text-[11px] font-bold text-zinc-400 tabular-nums">{step.num}</div>
                <div className="text-xs sm:text-[13px] font-semibold text-zinc-900 sm:whitespace-nowrap leading-snug">
                  {step.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Unified Architectural Master Contact Console */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-zinc-200/90 bg-white shadow-[0_32px_90px_-30px_rgba(9,9,11,0.18)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Obsidian Concierge Panel */}
          <div
            ref={panelRef}
            onMouseMove={handlePanelPointer}
            className="relative lg:col-span-5 bg-[#0A0E17] text-white p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-7 overflow-hidden group/contact-dark"
            style={
              {
                '--cx': '50%',
                '--cy': '25%',
              } as React.CSSProperties
            }
          >
            {/* Subtle Architectural Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.045]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.65) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            />
            {/* GPU Pointer-Tracked Subtle Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover/contact-dark:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  'radial-gradient(420px circle at var(--cx) var(--cy), rgba(255,255,255,0.075), transparent 62%)',
              }}
            />

            {/* Top Hotline Block */}
            <div className="relative z-10 space-y-6">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  WhatsApp &amp; Direct Call
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href={`tel:${CONTACT_INFO.phoneDisplay}`}
                    className="text-2xl sm:text-[34px] font-bold tracking-[-0.025em] text-white tabular-nums hover:text-emerald-300 transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15 transition cursor-pointer shrink-0"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-xs text-slate-400 tabular-nums">
                  International format: {CONTACT_INFO.phoneFormatted}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-xs font-semibold text-zinc-950 hover:bg-emerald-300 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Open WhatsApp</span>
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phoneDisplay}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs font-semibold text-white hover:bg-white/[0.12] transition"
                >
                  <Phone className="h-4 w-4 text-slate-300" />
                  <span>Call Directly</span>
                </a>
              </div>

              {/* Structured Concierge Details */}
              <div className="border-t border-white/10 pt-5 space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-xs font-bold tracking-tight text-white">
                    HT
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white">
                      {CONTACT_INFO.ownerName}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Founder &amp; Direct Setup Support · {CONTACT_INFO.brandName}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3 space-y-0.5">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      China CSC
                    </div>
                    <div className="font-semibold text-white">All Universities</div>
                    <div className="text-[11px] text-emerald-300">Active nationwide</div>
                  </div>

                  <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-3 space-y-0.5">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-amber-200/80">
                      Coming Soon
                    </div>
                    <div className="font-semibold text-white">
                      {UPCOMING_REGIONS.length} Countries
                    </div>
                    <div className="text-[11px] text-amber-200 leading-snug">
                      KR, IT, IE, TR, DE, JP, HU, UK
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11.5px] text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                  <span>Fast WhatsApp onboarding · Setup tailored to your field</span>
                </div>
              </div>
            </div>

            {/* Bottom Live Dispatch Ticket Preview */}
            <div className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-300">
                  Live Inquiry Summary
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-300 hover:bg-white/10 hover:text-white transition cursor-pointer"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy text</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-1.5 text-[11.5px]">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-1.5">
                  <span className="text-slate-400">Applicant</span>
                  <span className="font-medium text-white truncate">
                    {name.trim() || 'Add your name'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-1.5">
                  <span className="text-slate-400">Degree · Intake</span>
                  <span className="font-medium text-white truncate">
                    {DEGREE_OPTIONS.find((d) => d.id === degree)?.short ?? 'PhD'} · {intake}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-1.5">
                  <span className="text-slate-400">Field</span>
                  <span className="font-medium text-white truncate">
                    {field.trim() || 'Add research field'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-1.5">
                  <span className="text-slate-400">Scope</span>
                  <span
                    className={`font-medium truncate ${
                      isUpcomingSelected ? 'text-amber-300' : 'text-emerald-300'
                    }`}
                  >
                    {selectedUpcoming
                      ? `${selectedUpcoming.country} (${selectedUpcoming.program})`
                      : isUpcomingSelected
                        ? 'Early Access Waitlist'
                        : CHINA_FILTERS.find((f) => f.value === tierPref)?.label ?? 'All China'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <span className="text-slate-400">Modules</span>
                  <span className="font-medium text-slate-200 tabular-nums">
                    {selectedLabels.length} of {CUSTOMIZATION_OPTIONS.length} selected
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Configurator Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Form Header + Readiness Bar */}
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200/80 pb-5">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950">
                    Configure your setup inquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                    Submitting opens WhatsApp directly with this summary ready to send.
                  </p>
                </div>

                <div className="w-40 shrink-0 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-500 font-medium">Ready</span>
                    <span className="font-semibold text-zinc-900 tabular-nums">
                      {readinessCount} / 3
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-100 overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${readinessPct}%` }}
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                      className={`h-full rounded-full ${
                        readinessCount === 3 ? 'bg-emerald-500' : 'bg-zinc-950'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Row 1: Name & Intake */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-7">
                  <label
                    htmlFor="req-name"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="req-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ali Raza"
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition focus:border-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950/10"
                  />
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor="req-intake"
                    className="block text-xs font-semibold text-zinc-800 mb-1.5"
                  >
                    Target Timeline
                  </label>
                  <select
                    id="req-intake"
                    value={intake}
                    onChange={(e) => setIntake(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-sm text-zinc-950 transition focus:border-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950/10"
                  >
                    <option value="2027 Intake">2027 CSC Intake</option>
                    <option value="Next Open Cycle">Next Open Cycle</option>
                    <option value="Early Access Waitlist">Early Access Waitlist</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Degree Shared layoutId Segmented Control */}
              <div>
                <div className="text-xs font-semibold text-zinc-800 mb-2">Target Degree</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-xl bg-zinc-100 p-1">
                  {DEGREE_OPTIONS.map((opt) => {
                    const active = degree === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDegree(opt.id)}
                        className={`relative rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          active ? 'text-white' : 'text-zinc-600 hover:text-zinc-950'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contact-degree-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-zinc-950"
                          />
                        )}
                        <span className="relative z-10">{opt.short}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Active China Card + Upcoming Global Scholarships Grid */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-800">
                    Target Country &amp; Scholarship Program
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    1 active · {UPCOMING_REGIONS.length} coming soon
                  </span>
                </div>

                {/* Active Region: China CSC */}
                <button
                  type="button"
                  onClick={() => {
                    if (isUpcomingSelected) {
                      setTierPref('All CSC Universities Across China (Default)');
                      if (intake === 'Early Access Waitlist') setIntake('2027 Intake');
                    }
                  }}
                  className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                    isChinaActive
                      ? 'border-zinc-950 bg-zinc-50 ring-1 ring-zinc-950/10'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-[10px] font-bold text-white tracking-wider">
                        CN
                      </span>
                      <div>
                        <div className="text-xs font-bold text-zinc-950">
                          China · CSC Scholarship Universities
                        </div>
                        <div className="text-[11px] text-zinc-500">
                          All provinces active nationwide. Filter anytime by tier or city.
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active Now
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isChinaActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-medium text-zinc-500 mr-1">
                          Optional filter:
                        </span>
                        {CHINA_FILTERS.map((f) => {
                          const active = tierPref === f.value;
                          return (
                            <button
                              key={f.value}
                              type="button"
                              onClick={() => setTierPref(f.value)}
                              className={`rounded-full px-3 py-1 text-[11px] font-medium border transition cursor-pointer ${
                                active
                                  ? 'border-zinc-950 bg-zinc-950 text-white'
                                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
                              }`}
                            >
                              {f.label}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Upcoming Scholarship Countries (Early Access Waitlist) */}
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-medium text-zinc-500">
                    Coming soon. Select any country to request early access:
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {UPCOMING_REGIONS.map((region) => {
                      const active = tierPref === region.contactValue;
                      const inProgress = region.status === 'in_progress';
                      return (
                        <button
                          key={region.id}
                          type="button"
                          onClick={() => {
                            setTierPref(region.contactValue);
                            setIntake('Early Access Waitlist');
                          }}
                          className={`rounded-xl border px-2.5 py-2.5 text-left transition cursor-pointer space-y-1 ${
                            active
                              ? 'border-amber-500 bg-amber-50 ring-1 ring-amber-400/30'
                              : 'border-zinc-200 bg-zinc-50/50 hover:bg-white hover:border-zinc-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className={`inline-flex h-5 w-6 items-center justify-center rounded text-[9.5px] font-bold tracking-wider ${
                                active
                                  ? 'bg-amber-500 text-white'
                                  : inProgress
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-zinc-200/80 text-zinc-700'
                              }`}
                            >
                              {region.code}
                            </span>
                            {inProgress && (
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" title="In progress" />
                            )}
                          </div>
                          <div>
                            <div className="text-[11.5px] font-bold text-zinc-950 truncate leading-tight">
                              {region.country}
                            </div>
                            <div className="text-[10px] text-zinc-500 truncate mt-0.5">
                              {region.program}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Row 4: Major / Research Field + Quick Chips */}
              <div className="space-y-2">
                <label
                  htmlFor="req-field"
                  className="block text-xs font-semibold text-zinc-800"
                >
                  Major / Research Field <span className="text-rose-500">*</span>
                </label>
                <input
                  id="req-field"
                  type="text"
                  required
                  value={field}
                  onChange={(e) => setField(e.target.value)}
                  placeholder="e.g., Computer Science, AI, Battery Modeling, Chemistry..."
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition focus:border-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950/10"
                />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-zinc-400 mr-0.5">Quick fill:</span>
                  {QUICK_FIELDS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setField(item)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium border transition cursor-pointer ${
                        field === item
                          ? 'border-zinc-950 bg-zinc-950 text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-white hover:text-zinc-950'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 5: Synced Modules */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-800">
                    Included Modules
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500 tabular-nums">
                    {selectedCustomizations.length} of {CUSTOMIZATION_OPTIONS.length} selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CUSTOMIZATION_OPTIONS.map((opt) => {
                    const active = selectedCustomizations.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onToggleCustomization(opt.id)}
                        className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs transition cursor-pointer ${
                          active
                            ? 'border-zinc-950 bg-zinc-950/[0.035] text-zinc-950 font-medium'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            active
                              ? 'border-zinc-950 bg-zinc-950 text-white'
                              : 'border-zinc-300 bg-white'
                          }`}
                        >
                          {active && <Check className="h-3 w-3 stroke-[2.5]" />}
                        </span>
                        <span className="truncate">{opt.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 6: Optional Notes */}
              <div>
                <label
                  htmlFor="req-notes"
                  className="block text-xs font-semibold text-zinc-800 mb-1.5"
                >
                  Additional Notes{' '}
                  <span className="font-normal text-zinc-400">(Optional)</span>
                </label>
                <textarea
                  id="req-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Target provinces, preferred universities, or questions..."
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition focus:border-zinc-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950/10 resize-none"
                />
              </div>

              {/* Primary Submit CTA */}
              <div className="space-y-2.5 pt-1">
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.99 }}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-zinc-950 px-6 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 cursor-pointer"
                >
                  <Send className="h-4 w-4 text-emerald-400" />
                  <span>Send Inquiry on WhatsApp · {CONTACT_INFO.phoneDisplay}</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </motion.button>
                <p className="text-center text-[11px] text-zinc-400">
                  Opens WhatsApp with your summary pre-filled. Nothing is stored on any server.
                </p>
              </div>

              {/* Submitted Confirmation State */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>
                      WhatsApp opened. If blocked by your browser, use the direct link or copy
                      the text.
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        {copiedMsg ? 'Copied' : 'Copy Text'}
                      </button>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline text-emerald-700"
                      >
                        Open WhatsApp Now
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
