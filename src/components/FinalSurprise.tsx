import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Sparkles, Heart, RotateCcw, Star } from 'lucide-react';
import { BubuCharacter, DuduCharacter, BubuDuduInteractiveCouple } from './BubuDudu';
import { romanticAudio } from '../utils/romanticAudio';

interface FinalSurpriseProps {
  onReplay: () => void;
}

export const FinalSurprise: React.FC<FinalSurpriseProps> = ({ onReplay }) => {
  // Phase sequence:
  // 0: Orbiting clocks (🌙 12:00 AM with Bubu & ☀️ 12:00 PM with Dudu on circular track)
  // 1: Clocks converging to center as Bubu & Dudu run to meet
  // 2: Light burst
  // 3: Narrative line-by-line reveal with interactive Hugging/Kissing Bubu & Dudu centerpiece
  const [phase, setPhase] = useState<'orbit' | 'converging' | 'burst' | 'reading'>('orbit');
  const [revealedLines, setRevealedLines] = useState<number>(0);
  const [burstSparkles, setBurstSparkles] = useState<Array<{ id: number; x: number; y: number; scale: number; color: string; isHeart?: boolean }>>([]);

  // Sequence controller
  useEffect(() => {
    // 1. Orbit for 3.2 seconds
    const convergeTimer = setTimeout(() => {
      setPhase('converging');
    }, 3200);

    // 2. Converge for 1.8 seconds, then trigger burst
    const burstTimer = setTimeout(() => {
      setPhase('burst');
      // Generate burst particles
      const sparkles = Array.from({ length: 32 }).map((_, i) => {
        const angle = (i / 32) * Math.PI * 2;
        const dist = Math.random() * 180 + 70;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          scale: Math.random() * 0.7 + 0.4,
          color: i % 3 === 0 ? '#FBBF24' : i % 3 === 1 ? '#F472B6' : '#C084FC',
          isHeart: i % 2 === 0,
        };
      });
      setBurstSparkles(sparkles);
    }, 5000);

    // 3. Move to reading lines
    const readingTimer = setTimeout(() => {
      setPhase('reading');
    }, 6200);

    return () => {
      clearTimeout(convergeTimer);
      clearTimeout(burstTimer);
      clearTimeout(readingTimer);
    };
  }, []);

  // Step-by-step line reveal once in 'reading' phase
  useEffect(() => {
    if (phase !== 'reading') return;

    const lineDelays = [
      600,   // Line 1: "Maybe that's the funny thing..."
      2400,  // Line 2: "Distance can change the time..."
      4400,  // Line 3: "...but it doesn't always change how close someone feels."
      6800,  // Line 4 & 5: "12 hours apart. Still somehow close. ❤️"
      9400,  // Line 6 & 7: "I couldn't exactly hand you a real gift... ...so I made you a tiny one instead."
      12000, // Line 8: "Keep this little corner of the internet. 🎁"
      14200, // Line 9: "Made with a little too much effort, just for you." + Replay button
    ];

    const timeouts = lineDelays.map((delay, index) =>
      setTimeout(() => {
        setRevealedLines(index + 1);
      }, delay)
    );

    // Keep song playing full volume through all lines, wait 10 seconds after all text is revealed, then gently fade out over 10s
    const fadeOutTimer = setTimeout(() => {
      romanticAudio.fadeOut(10000);
    }, 14200 + 10000);

    return () => {
      timeouts.forEach(clearTimeout);
      clearTimeout(fadeOutTimer);
    };
  }, [phase]);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full px-4 py-4 max-w-2xl mx-auto text-center">
      {/* Visual Animation: 12-Hour Orbit & Convergence */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 my-2 flex items-center justify-center">
        {/* Orbital Track */}
        <div
          className={`absolute inset-4 rounded-full border border-dashed transition-all duration-1000 ${
            phase === 'converging' || phase === 'burst'
              ? 'scale-50 opacity-20 border-pink-400'
              : 'border-white/20 opacity-60'
          }`}
        />

        {/* Ambient background glow */}
        <motion.div
          animate={{
            scale: phase === 'burst' ? [1, 2.4, 1.8] : [1, 1.2, 1],
            opacity: phase === 'burst' ? [0.5, 0.9, 0.4] : [0.25, 0.5, 0.25],
          }}
          transition={{ duration: phase === 'burst' ? 1.5 : 4, repeat: phase === 'burst' ? 0 : Infinity }}
          className="absolute w-56 h-56 rounded-full bg-pink-500/20 blur-[60px] pointer-events-none"
        />

        {/* Orbit Clocks & Running Bubu & Dudu (Phase: orbit & converging) */}
        {(phase === 'orbit' || phase === 'converging') && (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Clock A: 🌙 12:00 AM + Bubu */}
            <motion.div
              animate={
                phase === 'orbit'
                  ? { rotate: 360 }
                  : { rotate: 360, scale: 0.9 }
              }
              transition={
                phase === 'orbit'
                  ? { duration: 18, repeat: Infinity, ease: 'linear' }
                  : { duration: 1.8, ease: 'easeInOut' }
              }
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <motion.div
                animate={
                  phase === 'converging'
                    ? { x: -25, scale: 1.1 }
                    : { x: -110 }
                }
                transition={{ duration: 1.8, ease: [0.25, 1, 0.5, 1] }}
                className="flex flex-col items-center gap-1"
              >
                {/* Bubu Riding Clock */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="relative -mb-1"
                >
                  <BubuCharacter size={44} emotion="excited" wave={true} />
                </motion.div>
                <div className="px-3 py-1 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center gap-1.5 text-xs text-white/90 font-sans tracking-wide">
                  <Moon className="w-3.5 h-3.5 text-pink-300" />
                  <span>12:00 AM</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Clock B: ☀️ 12:00 PM + Dudu */}
            <motion.div
              animate={
                phase === 'orbit'
                  ? { rotate: 360 }
                  : { rotate: 360, scale: 0.9 }
              }
              transition={
                phase === 'orbit'
                  ? { duration: 18, repeat: Infinity, ease: 'linear' }
                  : { duration: 1.8, ease: 'easeInOut' }
              }
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <motion.div
                animate={
                  phase === 'converging'
                    ? { x: 25, scale: 1.1 }
                    : { x: 110 }
                }
                transition={{ duration: 1.8, ease: [0.25, 1, 0.5, 1] }}
                className="flex flex-col items-center gap-1"
              >
                {/* Dudu Riding Clock */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                  className="relative -mb-1"
                >
                  <DuduCharacter size={44} emotion="excited" wave={true} />
                </motion.div>
                <div className="px-3 py-1 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center gap-1.5 text-xs text-white/90 font-sans tracking-wide">
                  <Sun className="w-3.5 h-3.5 text-yellow-200" />
                  <span>12:00 PM</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Center Label while orbiting */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'converging' ? 0 : 1 }}
              transition={{ duration: 0.6 }}
              className="absolute text-center space-y-1"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-pink-200/70 font-sans font-bold block">
                12 hours apart
              </span>
              <span className="text-xs text-white/70 font-sans font-light block tracking-wide">
                Different time. Same moment.
              </span>
            </motion.div>
          </div>
        )}

        {/* Phase: Light Burst */}
        {phase === 'burst' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Center Core Flash */}
            <motion.div
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: [0.2, 2.5, 1.2], opacity: [1, 0.9, 0.4] }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-white via-pink-300 to-purple-300 blur-xl"
            />

            {/* Sparkle Particles bursting out */}
            {burstSparkles.map((sp) => (
              <motion.div
                key={sp.id}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.2 }}
                animate={{
                  x: sp.x,
                  y: sp.y,
                  opacity: [1, 1, 0],
                  scale: sp.scale,
                }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="absolute text-sm"
              >
                {sp.isHeart ? '💖' : '✨'}
              </motion.div>
            ))}
          </div>
        )}

        {/* Unified Bubu & Dudu Interactive Couple (Phase: reading) */}
        {phase === 'reading' && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            <BubuDuduInteractiveCouple defaultMode="dance" />
          </motion.div>
        )}
      </div>

      {/* Narrative Section — Artistic Glass Card line-by-line reveal */}
      <div className="min-h-[300px] w-full flex flex-col items-center justify-center mt-2">
        {phase === 'reading' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 p-7 sm:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden max-w-lg w-full space-y-6"
          >
            {/* Artistic top pink gradient line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400/40 to-transparent"></div>

            {/* Line 1 */}
            {revealedLines >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="space-y-1"
              >
                <p className="text-pink-200/70 uppercase tracking-[0.4em] text-[10px] font-sans font-bold">
                  Reflections
                </p>
                <p className="text-base sm:text-lg text-white/80 font-serif italic">
                  "Maybe that's the funny thing..."
                </p>
              </motion.div>
            )}

            {/* Line 2 & 3 */}
            {revealedLines >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="space-y-2"
              >
                <p className="text-2xl sm:text-3xl text-white font-serif italic leading-relaxed">
                  "Distance can change the time..."
                </p>
                {revealedLines >= 3 && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9 }}
                    className="text-sm sm:text-base text-pink-200/90 font-sans tracking-wide"
                  >
                    ...but it doesn't always change how close someone feels.
                  </motion.p>
                )}
              </motion.div>
            )}

            {/* Refined Divider */}
            {revealedLines >= 4 && (
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-[1px] bg-white/20 mx-auto my-4"
              />
            )}

            {/* Highlight: 12 hours apart. Still somehow close. ❤️ */}
            {revealedLines >= 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="py-3.5 px-6 rounded-2xl backdrop-blur-md bg-white/5 border border-pink-400/30 shadow-[0_0_25px_rgba(244,114,182,0.2)] inline-block"
              >
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-sans font-bold">
                  12 hours apart
                </p>
                <p className="text-xl sm:text-2xl font-serif text-white font-medium mt-1 flex items-center justify-center gap-2">
                  <span>Still somehow close.</span>
                  <Heart className="w-5 h-5 text-pink-400 fill-pink-400 inline filter drop-shadow-[0_0_6px_#f472b6]" />
                </p>
              </motion.div>
            )}

            {/* Final heartfelt sentiment */}
            {revealedLines >= 5 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="space-y-1 text-white/80 text-sm sm:text-base font-sans font-light"
              >
                <p>I couldn't exactly hand you a real gift...</p>
                <p className="text-pink-200/90 font-medium font-serif italic text-lg">
                  ...so I made you a tiny one instead.
                </p>
              </motion.div>
            )}

            {revealedLines >= 6 && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="text-white font-sans text-xs sm:text-sm tracking-wide"
              >
                Keep this little corner of the internet. 🎁
              </motion.p>
            )}

            {/* Sincere Signature closing */}
            {revealedLines >= 7 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="pt-4 border-t border-white/10 space-y-4"
              >
                <p className="text-2xl sm:text-3xl font-handwriting text-pink-300 tracking-wide">
                  Made with a little too much effort, just for you.
                </p>

                {/* Replay Button - Artistic Flair */}
                <div className="pt-2">
                  <motion.button
                    id="replay-experience-btn"
                    whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(244, 114, 182, 0.4)' }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onReplay}
                    className="px-8 py-3 rounded-full backdrop-blur-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-pink-300/60 text-xs uppercase tracking-[0.3em] font-sans font-bold transition-all inline-flex items-center gap-2.5 cursor-pointer shadow-lg"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-pink-300" />
                    <span>Replay</span>
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};
