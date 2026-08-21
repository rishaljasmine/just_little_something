import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StarField } from './components/StarField';
import { GiftOpening } from './components/GiftOpening';
import { MessageDiscovery } from './components/MessageDiscovery';
import { FinalSurprise } from './components/FinalSurprise';
import { BackgroundMusic } from './components/BackgroundMusic';
import { romanticAudio } from './utils/romanticAudio';
import { ExperienceStep } from './types';

export default function App() {
  const [step, setStep] = useState<ExperienceStep>('gift');

  // Smooth scroll to top when changing steps
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  return (
    <main className="relative min-h-screen min-h-[100dvh] w-full flex flex-col justify-start sm:justify-center items-center overflow-x-hidden text-slate-100 selection:bg-pink-500/30 selection:text-pink-100">
      {/* Background Starfield and Atmospheric Nebulae */}
      <StarField />

      {/* Romantic Instrumental Background Music Player & Audio Controller */}
      <BackgroundMusic />

      {/* Artistic Flair Signature Top Header Banner */}
      <div className="fixed top-4 sm:top-8 left-1/2 -translate-x-1/2 text-[9px] sm:text-[11px] text-white/30 font-sans tracking-[0.6em] sm:tracking-[0.8em] uppercase whitespace-nowrap pointer-events-none z-20 backdrop-blur-xs py-1 px-3 rounded-full">
        Just A Little Something
      </div>

      {/* Main Experience Flow */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 pt-16 pb-20 sm:py-16 flex flex-col items-center justify-center min-h-[100dvh]">
        <AnimatePresence mode="wait">
          {step === 'gift' && (
            <motion.div
              key="experience-gift"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex justify-center"
            >
              <GiftOpening onOpenComplete={() => setStep('messages')} />
            </motion.div>
          )}

          {step === 'messages' && (
            <motion.div
              key="experience-messages"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full flex justify-center"
            >
              <MessageDiscovery onComplete={() => setStep('final')} />
            </motion.div>
          )}

          {step === 'final' && (
            <motion.div
              key="experience-final"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="w-full flex justify-center"
            >
              <FinalSurprise
                onReplay={() => {
                  romanticAudio.restoreVolume(0.7, true);
                  setStep('gift');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Artistic Flair Bottom Left Time Indicator */}
      <div className="fixed bottom-6 left-6 sm:bottom-10 sm:left-10 hidden sm:flex items-center gap-3 sm:gap-4 z-20 pointer-events-none group opacity-70 hover:opacity-100 transition-opacity">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 backdrop-blur-md bg-white/5">
          <span className="text-xs">🌙</span>
        </div>
        <div className="h-[1px] w-6 sm:w-8 bg-white/15"></div>
        <span className="text-[9px] sm:text-[10px] text-white/40 font-sans uppercase tracking-widest">
          Your Time
        </span>
      </div>

      {/* Artistic Flair Bottom Right Time Indicator */}
      <div className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 hidden sm:flex items-center gap-3 sm:gap-4 z-20 pointer-events-none group opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[9px] sm:text-[10px] text-white/40 font-sans uppercase tracking-widest">
          My Time
        </span>
        <div className="h-[1px] w-6 sm:w-8 bg-white/15"></div>
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 backdrop-blur-md bg-white/5">
          <span className="text-xs">☀️</span>
        </div>
      </div>

      {/* Mobile Subtle Footer Note */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 sm:hidden z-20 pointer-events-none text-[9px] font-sans tracking-widest uppercase text-white/30 whitespace-nowrap bg-[#05051A]/60 backdrop-blur-xs py-1 px-3 rounded-full">
        🌙 12h apart • Different time, same moment ☀️
      </div>
    </main>
  );
}
