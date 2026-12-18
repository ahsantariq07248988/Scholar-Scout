import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/projectData';

interface NavbarProps {
  activeNav: string;
}

const NAV_ITEMS: { id: string; label: string; href: string }[] = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'inspector-showcase', label: 'Email Inspector', href: '#inspector-showcase' },
  { id: 'pipeline-showcase', label: 'Pipeline', href: '#pipeline-showcase' },
  { id: 'customize', label: 'Customize', href: '#customize' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeNav }) => {
  const [overHero, setOverHero] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const checkScroll = () => {
      const hero = document.getElementById('overview');
      const threshold = hero ? hero.offsetHeight - 80 : window.innerHeight * 0.72;
      setOverHero(window.scrollY < threshold);
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const anchor = document.querySelector<HTMLElement>(`[data-deck-anchor="${id}"]`);
    if (anchor) {
      const targetTop = anchor.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.header
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        overHero
          ? 'border-white/10 bg-[#080C16]/45 text-white'
          : 'border-zinc-200/80 bg-white/95 text-zinc-950 shadow-xs'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#overview" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold tracking-tight transition-colors ${
              overHero ? 'bg-white text-zinc-950' : 'bg-zinc-950 text-white'
            }`}
          >
            SS
          </div>
          <span className="font-semibold text-sm tracking-tight whitespace-nowrap">
            {CONTACT_INFO.brandName}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors cursor-pointer ${
                  overHero
                    ? active
                      ? 'text-white bg-white/15'
                      : 'text-slate-200/80 hover:text-white hover:bg-white/10'
                    : active
                    ? 'text-zinc-950 bg-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              overHero
                ? 'bg-white text-zinc-950 hover:bg-slate-100'
                : 'bg-zinc-950 text-white hover:bg-zinc-800'
            }`}
          >
            <MessageCircle
              className={`h-3.5 w-3.5 shrink-0 ${
                overHero ? 'text-emerald-600' : 'text-emerald-400'
              }`}
            />
            <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              overHero
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className={`md:hidden overflow-hidden border-t ${
              overHero
                ? 'border-white/10 bg-[#080C16]/95 text-white'
                : 'border-zinc-200 bg-white text-zinc-950'
            }`}
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      overHero
                        ? active
                          ? 'bg-white/15 text-white'
                          : 'text-slate-200 hover:bg-white/10'
                        : active
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Subtle Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className={`h-[2px] w-full origin-left ${overHero ? 'bg-amber-300/80' : 'bg-blue-600'}`}
      />
    </motion.header>
  );
};
