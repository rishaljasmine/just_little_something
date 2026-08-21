import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';
import { BubuCharacter, DuduCharacter } from './BubuDudu';
import { romanticAudio } from '../utils/romanticAudio';

interface GiftOpeningProps {
  onOpenComplete: () => void;
}

export const GiftOpening: React.FC<GiftOpeningProps> = ({ onOpenComplete }) => {
  const [textStep, setTextStep] = useState<number>(0);
  const [isOpening, setIsOpening] = useState<boolean>(false);
  const [burstParticles, setBurstParticles] = useState<Array<{ id: number; x: number; y: number; scale: number; rot: number; type: 'star' | 'heart' | 'sparkle' | 'dot' }>>([]);
  const [bubuEmotion, setBubuEmotion] = useState<'happy' | 'excited' | 'kiss'>('happy');
  const [duduEmotion, setDuduEmotion] = useState<'happy' | 'excited' | 'shy'>('happy');

  // Staggered text reveal with emotional pacing and immediate audio start
  useEffect(() => {
    romanticAudio.play();

    const timers = [
      setTimeout(() => setTextStep(1), 600),   // "Hey..."
      setTimeout(() => setTextStep(2), 2200),  // "I made you something."
      setTimeout(() => setTextStep(3), 4000),  // "Don't expect anything too fancy."
      setTimeout(() => {
        setTextStep(4);
        setBubuEmotion('excited');
        setDuduEmotion('excited');
      }, 5800),  // "But open it anyway. 🎁"
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    romanticAudio.play();
    setBubuEmotion('kiss');
    setDuduEmotion('excited');

    // Generate burst particles
    const particles = Array.from({ length: 32 }).map((_, i) => {
      const angle = (i / 32) * Math.PI * 2 + (Math.random() * 0.3 - 0.15);
      const distance = Math.random() * 240 + 100;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 40,
        scale: Math.random() * 0.7 + 0.6,
        rot: Math.random() * 360,
        type: i % 4 === 0 ? 'heart' : i % 4 === 1 ? 'star' : i % 4 === 2 ? 'sparkle' : 'dot',
      };
    });
    setBurstParticles(particles);

    // Transition smoothly after burst finishes
    setTimeout(() => {
      onOpenComplete();
    }, 1900);
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-4 py-6 text-center max-w-xl mx-auto select-none">
      {/* Narrative Dialog Text - Artistic Flair Glass Card */}
      <div className="min-h-[150px] w-full flex flex-col items-center justify-center mb-6 sm:mb-8">
        <AnimatePresence mode="wait">
          {textStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 px-8 py-6 rounded-[2rem] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400/40 to-transparent"></div>
              <p className="text-pink-200/70 uppercase tracking-[0.4em] text-[10px] font-sans font-bold mb-2">
                A quiet greeting
              </p>
              <p className="text-lg md:text-xl text-white/90 font-serif italic tracking-wide">
                "Hey..."
              </p>
            </motion.div>
          )}

          {textStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 px-8 py-6 rounded-[2rem] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400/40 to-transparent"></div>
              <p className="text-pink-200/70 uppercase tracking-[0.4em] text-[10px] font-sans font-bold mb-2">
                Online Connection
              </p>
              <p className="text-2xl md:text-3xl text-white font-serif italic leading-relaxed">
                "I made you something."
              </p>
            </motion.div>
          )}

          {textStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 px-8 py-6 rounded-[2rem] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400/40 to-transparent"></div>
              <p className="text-pink-200/70 uppercase tracking-[0.4em] text-[10px] font-sans font-bold mb-2">
                Just between us
              </p>
              <p className="text-xl md:text-2xl text-white/90 font-serif italic leading-relaxed">
                "Don't expect anything too fancy."
              </p>
            </motion.div>
          )}

          {textStep >= 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 px-8 py-6 sm:px-10 sm:py-8 rounded-[2rem] shadow-2xl relative overflow-hidden w-full max-w-lg"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400/50 to-transparent"></div>
              <p className="text-pink-200/70 uppercase tracking-[0.4em] text-[10px] font-sans font-bold mb-2">
                Ready for you
              </p>
              <p className="text-2xl sm:text-3xl text-white font-serif italic leading-relaxed">
                "Don't expect anything too fancy."
              </p>
              <div className="w-12 h-[1px] bg-white/20 mx-auto my-3.5"></div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-pink-200/80 font-sans text-xs sm:text-sm tracking-widest uppercase font-medium"
              >
                But open it anyway. 🎁
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Glowing Gift Box with Artistic Aura & Bubu/Dudu companions */}
      <div className="relative my-4 flex items-center justify-center w-full max-w-md">
        {/* Cute Bubu (White Bear) on the left peeking & waving */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="absolute -left-2 sm:-left-6 bottom-0 z-20 flex flex-col items-center cursor-pointer group"
          onClick={() => setBubuEmotion(bubuEmotion === 'happy' ? 'excited' : bubuEmotion === 'excited' ? 'kiss' : 'happy')}
        >
          <motion.div
            animate={
              isOpening
                ? { y: [-15, 0, -15], rotate: [-10, 10, -10] }
                : { y: [0, -6, 0] }
            }
            transition={{ duration: isOpening ? 0.6 : 2.5, repeat: Infinity }}
            className="relative"
          >
            {/* Thought heart bubble */}
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4], y: [-2, -8, -2], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-3 left-1 text-xs filter drop-shadow-[0_0_6px_rgba(244,114,182,0.8)]"
            >
              💖
            </motion.span>
            <BubuCharacter size={78} emotion={bubuEmotion} wave={true} />
          </motion.div>
          <span className="text-[10px] text-pink-200/70 font-sans tracking-widest uppercase mt-0.5 opacity-80 group-hover:opacity-100">
            Bubu 🐾
          </span>
        </motion.div>

        {/* Cute Dudu (Brown Bear) on the right waving excitedly */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute -right-2 sm:-right-6 bottom-0 z-20 flex flex-col items-center cursor-pointer group"
          onClick={() => setDuduEmotion(duduEmotion === 'happy' ? 'excited' : duduEmotion === 'excited' ? 'shy' : 'happy')}
        >
          <motion.div
            animate={
              isOpening
                ? { y: [-15, 0, -15], rotate: [10, -10, 10] }
                : { y: [0, -6, 0] }
            }
            transition={{ duration: isOpening ? 0.6 : 2.8, repeat: Infinity, delay: 0.2 }}
            className="relative"
          >
            {/* Thought sparkle bubble */}
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4], y: [-2, -8, -2], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.4 }}
              className="absolute -top-3 right-1 text-xs filter drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]"
            >
              ✨
            </motion.span>
            <DuduCharacter size={78} emotion={duduEmotion} wave={true} />
          </motion.div>
          <span className="text-[10px] text-yellow-200/70 font-sans tracking-widest uppercase mt-0.5 opacity-80 group-hover:opacity-100">
            Dudu 🐻
          </span>
        </motion.div>

        {/* Artistic Aura Blur Orb behind the box */}
        <motion.div
          animate={{
            scale: isOpening ? [1, 2.5, 3.2] : [1, 1.15, 1],
            opacity: isOpening ? [0.6, 1, 0] : [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: isOpening ? 1.5 : 3.5,
            repeat: isOpening ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-pink-500/20 blur-[60px] pointer-events-none"
        />

        {/* Gift Box Container */}
        <motion.div
          animate={
            isOpening
              ? { scale: [1, 1.1, 0.95], y: [0, -10, 0] }
              : { y: [-6, 6, -6], rotate: [-1, 1, -1] }
          }
          transition={
            isOpening
              ? { duration: 1.2 }
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-10 cursor-pointer group"
          onClick={handleOpen}
        >
          {/* Subtle floating stardust around box */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-8 pointer-events-none"
          >
            <Sparkles className="absolute top-1 left-2 w-4 h-4 text-pink-300/70" />
            <Star className="absolute bottom-2 right-3 w-3 h-3 text-white/80 fill-white/50" />
            <Sparkles className="absolute top-6 right-0 w-3.5 h-3.5 text-purple-300/60" />
          </motion.div>

          {/* The Gift Graphic (Custom SVG / CSS Box with Artistic Flair) */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
            {/* Box Body */}
            <div className="absolute bottom-0 w-32 h-24 sm:w-40 sm:h-30 rounded-2xl bg-gradient-to-b from-[#1C0F38] via-[#120B29] to-[#08051A] border border-pink-400/30 shadow-[0_16px_45px_rgba(0,0,0,0.8)] overflow-hidden">
              {/* Box vertical ribbon */}
              <div className="absolute inset-x-0 mx-auto w-7 sm:w-8 h-full bg-gradient-to-b from-pink-300 via-pink-400 to-pink-500 shadow-[0_0_14px_rgba(244,114,182,0.6)] flex items-center justify-center">
                <div className="w-[1.5px] h-full bg-white/70" />
              </div>
              {/* Box horizontal ribbon */}
              <div className="absolute inset-y-0 my-auto w-full h-6 sm:h-7 bg-gradient-to-r from-pink-400 via-pink-300 to-pink-500 shadow-[0_0_14px_rgba(244,114,182,0.5)]" />

              {/* Shimmer line */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
            </div>

            {/* Box Lid & Bow */}
            <motion.div
              animate={
                isOpening
                  ? {
                      y: -95,
                      rotate: -24,
                      opacity: [1, 1, 0],
                      scale: 1.15,
                    }
                  : {}
              }
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-3 sm:top-4 w-36 h-10 sm:w-44 sm:h-12 z-20"
            >
              {/* Lid base */}
              <div className="w-full h-full rounded-xl bg-gradient-to-b from-[#241347] to-[#160B33] border border-pink-300/40 shadow-[0_8px_25px_rgba(0,0,0,0.6)] relative flex items-center justify-center">
                {/* Lid vertical ribbon */}
                <div className="w-7 sm:w-8 h-full bg-gradient-to-b from-pink-200 to-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.7)]" />

                {/* Ribbon Bow on top */}
                <div className="absolute -top-6 sm:-top-7 inset-x-0 mx-auto w-16 sm:w-20 h-8 flex items-center justify-center">
                  {/* Left loop */}
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-3 sm:border-4 border-pink-200 shadow-[0_0_12px_rgba(244,114,182,0.8)] -rotate-30 -mr-1.5 bg-pink-400/30" />
                  {/* Center knot */}
                  <div className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-gradient-to-br from-pink-100 to-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.9)] z-10" />
                  {/* Right loop */}
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-3 sm:border-4 border-pink-200 shadow-[0_0_12px_rgba(244,114,182,0.8)] rotate-30 -ml-1.5 bg-pink-400/30" />
                </div>
              </div>
            </motion.div>

            {/* Glowing ray beam when opening */}
            <AnimatePresence>
              {isOpening && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0.1, scaleX: 0.4 }}
                  animate={{ opacity: [0, 1, 0.9, 0], scaleY: [0.1, 1.8, 2.2], scaleX: [0.4, 1.6, 2] }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                  className="absolute bottom-6 w-32 h-64 bg-gradient-to-t from-white/90 via-pink-400/60 to-transparent blur-md pointer-events-none z-30"
                />
              )}
            </AnimatePresence>

            {/* Bursting Particles */}
            {isOpening && (
              <div className="absolute inset-0 pointer-events-none z-40 flex items-center justify-center">
                {burstParticles.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.2, rotate: 0 }}
                    animate={{
                      x: p.x,
                      y: p.y,
                      opacity: [1, 1, 0],
                      scale: p.scale,
                      rotate: p.rot,
                    }}
                    transition={{
                      duration: 1.4 + Math.random() * 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute"
                  >
                    {p.type === 'heart' && (
                      <Heart className="w-5 h-5 text-pink-400 fill-pink-400 filter drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]" />
                    )}
                    {p.type === 'star' && (
                      <Star className="w-5 h-5 text-yellow-100 fill-yellow-100 filter drop-shadow-[0_0_8px_rgba(254,240,137,0.8)]" />
                    )}
                    {p.type === 'sparkle' && (
                      <Sparkles className="w-4 h-4 text-purple-300 filter drop-shadow-[0_0_8px_rgba(216,180,254,0.8)]" />
                    )}
                    {p.type === 'dot' && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_#ffffff]" />
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* OPEN Action Button - Artistic Flair aesthetic */}
      <div className="mt-8 sm:mt-10 min-h-[64px] flex items-center justify-center">
        <AnimatePresence>
          {textStep >= 4 && !isOpening && (
            <motion.button
              id="open-gift-btn"
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(244, 114, 182, 0.5)' }}
              whileTap={{ scale: 0.96 }}
              onClick={handleOpen}
              className="relative px-9 py-3.5 rounded-full backdrop-blur-xl bg-white/10 hover:bg-white/15 border border-white/25 hover:border-pink-300/60 text-white font-sans font-bold text-xs sm:text-sm tracking-[0.3em] uppercase shadow-[0_0_25px_rgba(244,114,182,0.35)] transition-all cursor-pointer flex items-center gap-3 group"
            >
              <Sparkles className="w-4 h-4 text-pink-300 group-hover:rotate-12 transition-transform" />
              <span>OPEN</span>
              <Sparkles className="w-4 h-4 text-pink-300 group-hover:-rotate-12 transition-transform" />
              {/* Subtle pulsing ring */}
              <span className="absolute -inset-1 rounded-full border border-pink-400/30 animate-ping pointer-events-none opacity-50" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Screen flash transition at the end */}
      <AnimatePresence>
        {isOpening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0.9, 0] }}
            transition={{ duration: 1.8, times: [0, 0.4, 0.7, 1] }}
            className="fixed inset-0 bg-gradient-to-t from-pink-200/30 via-purple-100/30 to-[#05051A]/40 backdrop-blur-xs pointer-events-none z-50"
          />
        )}
      </AnimatePresence>
    </div>
  );
};
