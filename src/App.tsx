import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScrollPageDeck } from './components/ScrollPageDeck';
import { ContactSection } from './components/ContactSection';
import { CONTACT_INFO } from './data/projectData';

export const App: React.FC = () => {
  const [activeNav, setActiveNav] = useState<string>('overview');
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([
    'all-china-filters',
    'field-adaptation',
    'degree-level',
  ]);
  const [presetConfig, setPresetConfig] = useState<{
    degree: string;
    field: string;
    scope: string;
  } | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleDeckPageChange = useCallback((pageId: string) => {
    const hero = document.getElementById('overview');
    const contact = document.getElementById('contact');
    const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
    const contactTop = contact ? contact.getBoundingClientRect().top : Infinity;
    if (heroBottom > window.innerHeight * 0.45) {
      setActiveNav('overview');
      return;
    }
    if (contactTop < window.innerHeight * 0.5) {
      setActiveNav('contact');
      return;
    }
    const navMap: Record<string, string> = {
      'inspector-showcase': 'inspector-showcase',
      'pipeline-showcase': 'pipeline-showcase',
      'compare-showcase': 'pipeline-showcase',
      customize: 'customize',
      'faq-section': 'customize',
    };
    if (navMap[pageId]) setActiveNav(navMap[pageId]);
  }, []);

  useEffect(() => {
    const updateHeroContact = () => {
      const hero = document.getElementById('overview');
      const contact = document.getElementById('contact');
      if (hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.45) {
        setActiveNav('overview');
        return;
      }
      if (contact && contact.getBoundingClientRect().top < window.innerHeight * 0.5) {
        setActiveNav('contact');
      }
    };
    updateHeroContact();
    window.addEventListener('scroll', updateHeroContact, { passive: true });
    return () => window.removeEventListener('scroll', updateHeroContact);
  }, []);

  const handleToggleCustomization = (id: string) => {
    setSelectedCustomizations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleSelectSouthKorea = () => {
    setPresetConfig({
      degree: 'PhD (CSC Scholarship)',
      field: '',
      scope: 'South Korea (GKS, In Progress Early Access)',
    });
    triggerToast('South Korea early access selected in contact form');
  };

  return (
    <div className="relative min-h-screen bg-white text-zinc-950">
      <Navbar activeNav={activeNav} />

      <main>
        <HeroSection onSelectSouthKorea={handleSelectSouthKorea} />
        <ScrollPageDeck
          selectedCustomizations={selectedCustomizations}
          onToggleCustomization={handleToggleCustomization}
          onActivePageChange={handleDeckPageChange}
        />
        <ContactSection
          selectedCustomizations={selectedCustomizations}
          onToggleCustomization={handleToggleCustomization}
          onNotify={triggerToast}
          presetConfig={presetConfig}
        />
      </main>

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-5 sm:right-5 z-[100] flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-900 shadow-lg"
          >
            <Check className="h-3.5 w-3.5 text-emerald-600" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="border-t border-zinc-200 bg-zinc-50 py-8 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left">
            <span className="font-semibold text-zinc-950">{CONTACT_INFO.brandName}</span>
            <span className="hidden sm:inline">·</span>
            <span>{CONTACT_INFO.headlineTag}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${CONTACT_INFO.phoneDisplay}`}
              className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-zinc-950 transition tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-emerald-700 hover:text-emerald-800 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Chat
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
