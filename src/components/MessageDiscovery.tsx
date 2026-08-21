import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Star, Sparkles, Heart, Sun, Moon, Coffee, Check, ArrowRight } from 'lucide-react';
import { MessageItem } from '../types';
import { GIFT_MESSAGES } from '../data/messages';
import { BubuCharacter, DuduCharacter, BubuDuduHugging, BubuDuduKissing, BubuDuduHoldingHands, BubuDuduDancing } from './BubuDudu';

interface MessageDiscoveryProps {
  onComplete: () => void;
}

export const MessageDiscovery: React.FC<MessageDiscoveryProps> = ({ onComplete }) => {
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [activeMessage, setActiveMessage] = useState<MessageItem | null>(null);
  const [showSecondPart, setShowSecondPart] = useState<boolean>(false);
  const [isTypingDone, setIsTypingDone] = useState<boolean>(false);
  const [sparkleHeart, setSparkleHeart] = useState<{ x: number; y: number } | null>(null);

  const totalMessages = GIFT_MESSAGES.length;
  const allOpened = openedIds.length === totalMessages;

  // Handle opening an envelope
  const handleSelect = (msg: MessageItem) => {
    setActiveMessage(msg);
    setShowSecondPart(false);
    setIsTypingDone(false);

    if (!openedIds.includes(msg.id)) {
      setOpenedIds((prev) => [...prev, msg.id]);
    }
  };

  // Trigger pause and reveal for 2nd part
  useEffect(() => {
    if (!activeMessage) return;

    // Simulate gentle typing completion
    const typingTimer = setTimeout(() => {
      setIsTypingDone(true);
    }, 900);

    let secondPartTimer: NodeJS.Timeout | null = null;
    if (activeMessage.secondPart) {
      secondPartTimer = setTimeout(() => {
        setShowSecondPart(true);
      }, activeMessage.pauseMs || 1200);
    }

    return () => {
      clearTimeout(typingTimer);
      if (secondPartTimer) clearTimeout(secondPartTimer);
    };
  }, [activeMessage]);

  const getIcon = (name?: string, isOpened?: boolean) => {
    const iconClass = `w-5 h-5 ${isOpened ? 'text-amber-300' : 'text-slate-300'}`;
    switch (name) {
      case 'heart':
        return <Heart className={iconClass} />;
      case 'moon':
        return <Moon className={iconClass} />;
      case 'sun':
        return <Sun className={iconClass} />;
      case 'sparkles':
        return <Sparkles className={iconClass} />;
      case 'coffee':
        return <Coffee className={iconClass} />;
      case 'mail':
        return <Mail className={iconClass} />;
      default:
        return <Star className={iconClass} />;
    }
  };

  // Helper to pick cute Bubu & Dudu reaction for the note modal
  const renderNoteCartoon = (msgId: number) => {
    switch (msgId) {
      case 1:
      case 4:
        return <BubuDuduHugging size={135} />;
      case 2:
      case 7:
        return <BubuDuduKissing size={135} />;
      case 3:
      case 6:
      case 8:
        return <BubuDuduDancing size={145} />;
      default:
        return <BubuDuduHoldingHands size={125} />;
    }
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-between min-h-[85vh] px-4 py-4 max-w-3xl mx-auto select-none">
      {/* Header Intro - Artistic Flair with Bubu & Dudu Mini Companions */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="text-center space-y-2 mb-4 sm:mb-6 relative"
      >
        <div className="flex items-center justify-center gap-2">
          <BubuCharacter size={32} emotion="happy" wave={true} />
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-pink-300/80 font-sans font-bold">
            A constellation of notes
          </p>
          <DuduCharacter size={32} emotion="happy" wave={true} />
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif text-white italic">
          "Okay... I left a few things here."
        </h2>
        <p className="text-xs sm:text-sm text-white/60 font-sans tracking-wide">
          Tap each glowing note to discover what's inside.
        </p>

        {/* Progress indicator - Artistic Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full backdrop-blur-xl bg-white/5 border border-white/10 shadow-lg mt-2">
          <div className="flex items-center gap-1.5">
            {GIFT_MESSAGES.map((msg) => (
              <span
                key={msg.id}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  openedIds.includes(msg.id)
                    ? 'bg-white shadow-[0_0_10px_#ffffff] scale-110'
                    : 'bg-white/20'
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] text-white/50 font-sans tracking-wider ml-1">
            {openedIds.length}/{totalMessages} opened
          </span>
        </div>
      </motion.div>

      {/* Envelopes Constellation Grid / Floating Field */}
      <div className="w-full relative flex-1 flex items-center justify-center my-2">
        {/* Constellation Connection Lines (when all opened) */}
        {allOpened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 pointer-events-none flex items-center justify-center"
          >
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-pink-300/30 border-dashed animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-44 h-44 rounded-full border border-white/20 animate-[spin_40s_linear_infinite_reverse]" />
          </motion.div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 w-full max-w-2xl justify-items-center">
          {GIFT_MESSAGES.map((msg, index) => {
            const isOpened = openedIds.includes(msg.id);
            const isLastSingle = index === totalMessages - 1 && totalMessages % 2 !== 0;

            return (
              <motion.button
                key={msg.id}
                id={`message-node-${msg.id}`}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={
                  allOpened
                    ? {
                        opacity: 1,
                        scale: isOpened ? 1.04 : 1,
                        y: [0, -4, 0],
                        transition: {
                          y: { duration: 3 + index * 0.4, repeat: Infinity, ease: 'easeInOut' },
                        },
                      }
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, -6, 0],
                        transition: {
                          delay: index * 0.1,
                          y: { duration: 3.5 + index * 0.5, repeat: Infinity, ease: 'easeInOut' },
                        },
                      }
                }
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelect(msg)}
                className={`relative w-full max-w-[140px] sm:max-w-[160px] p-3.5 sm:p-4 rounded-[1.5rem] flex flex-col items-center justify-center gap-2 transition-all duration-300 cursor-pointer text-center group ${
                  isLastSingle ? 'col-span-2 sm:col-span-1 justify-self-center' : ''
                } ${
                  isOpened
                    ? 'backdrop-blur-xl bg-white/10 border border-pink-400/45 shadow-[0_0_25px_rgba(244,114,182,0.25)]'
                    : 'backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-pink-300/40 shadow-xl'
                }`}
              >
                {/* Glowing Aura if opened */}
                {isOpened ? (
                  <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.6, 0.25] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 rounded-[1.5rem] bg-pink-500/15 blur-sm pointer-events-none"
                  />
                ) : (
                  <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-pink-400/80 animate-ping pointer-events-none" />
                )}

                {/* Icon in badge */}
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 ${
                    isOpened
                      ? 'bg-pink-500/20 text-pink-200 border border-pink-300/40 shadow-[0_0_15px_rgba(244,114,182,0.3)]'
                      : 'bg-white/5 text-white/70 border border-white/10 group-hover:border-pink-300/50 group-hover:text-white'
                  }`}
                >
                  {isOpened ? (
                    <Star className="w-5 h-5 text-yellow-100 fill-yellow-100/70 filter drop-shadow-[0_0_6px_#fde047]" />
                  ) : (
                    getIcon(msg.iconName, false)
                  )}
                </div>

                {/* Envelope / Note Label */}
                <div className="space-y-0.5">
                  <span
                    className={`text-xs font-serif italic tracking-wide block ${
                      isOpened ? 'text-white font-medium' : 'text-white/80 group-hover:text-pink-100'
                    }`}
                  >
                    {msg.envelopeTitle}
                  </span>
                  <span className="text-[9px] uppercase font-sans tracking-widest text-white/40 block">
                    {isOpened ? '✨ Opened' : msg.tag || 'Tap note'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Completion Banner & Continue Button */}
      <div className="min-h-[84px] w-full flex flex-col items-center justify-center mt-2">
        <AnimatePresence>
          {allOpened && !activeMessage && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex flex-col items-center gap-3 text-center"
            >
              {/* Bubu & Dudu Happy Hug Preview */}
              <div className="flex items-center gap-3 mb-1">
                <BubuDuduHoldingHands size={110} />
              </div>

              <p className="text-base sm:text-lg font-serif text-white italic tracking-wide">
                "One last thing..."
              </p>
              <motion.button
                id="continue-to-final-btn"
                whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(244, 114, 182, 0.45)' }}
                whileTap={{ scale: 0.96 }}
                onClick={onComplete}
                className="px-8 py-3 rounded-full backdrop-blur-xl bg-white/10 hover:bg-white/15 border border-white/25 hover:border-pink-300/60 text-white font-sans font-bold text-xs sm:text-sm tracking-[0.3em] uppercase flex items-center gap-2 shadow-[0_0_25px_rgba(244,114,182,0.35)] cursor-pointer"
              >
                <span>CONTINUE</span>
                <Sparkles className="w-4 h-4 text-pink-300 fill-pink-300" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modal Card / Active Message Reader - Artistic Flair */}
      <AnimatePresence>
        {activeMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveMessage(null)}
              className="absolute inset-0 bg-[#05051A]/80 backdrop-blur-xl cursor-pointer"
            />

            {/* Note Card - Artistic Glass */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto overscroll-contain backdrop-blur-2xl bg-[#0F0C29]/95 border border-white/15 rounded-[2.5rem] p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col items-center text-center space-y-4"
            >
              {/* Artistic top highlight line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-400/50 to-transparent"></div>

              {/* Header badge */}
              <div className="flex items-center justify-between w-full border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse shadow-[0_0_8px_#f472b6]" />
                  <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-white/50 font-bold">
                    {activeMessage.envelopeTitle}
                  </span>
                </div>
                <span className="text-xs text-pink-200/80 font-sans tracking-wide">
                  {activeMessage.tag}
                </span>
              </div>

              {/* Cute Bubu & Dudu Custom Scene for Note */}
              <div className="my-1 flex items-center justify-center">
                {renderNoteCartoon(activeMessage.id)}
              </div>

              {/* Message Content with letter reveal */}
              <div className="min-h-[90px] flex flex-col items-center justify-center space-y-3 py-1">
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-xl sm:text-2xl text-white font-serif italic leading-relaxed text-glow"
                >
                  "{activeMessage.firstPart}"
                </motion.p>

                {/* Optional Second Part with emotional pause */}
                {activeMessage.secondPart && (
                  <AnimatePresence>
                    {showSecondPart && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="px-5 py-2.5 rounded-2xl backdrop-blur-md bg-white/5 border border-pink-400/30 text-pink-200 text-sm sm:text-base font-handwriting text-2xl tracking-wide shadow-inner"
                      >
                        {activeMessage.secondPart}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>

              {/* Star Left Behind Note */}
              <div className="text-[11px] text-white/40 flex items-center gap-1.5 font-sans tracking-wide">
                <Star className="w-3.5 h-3.5 text-yellow-100 fill-yellow-100 filter drop-shadow-[0_0_4px_#ffffff]" />
                <span>Leaves a glowing star in your constellation</span>
              </div>

              {/* Close / Next Button */}
              <button
                id="close-message-btn"
                onClick={() => setActiveMessage(null)}
                className="w-full py-3 rounded-2xl backdrop-blur-xl bg-white/10 hover:bg-white/15 text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold border border-white/15 hover:border-pink-300/40 transition-all cursor-pointer flex items-center justify-center gap-2 mt-1"
              >
                <span>Keep note</span>
                <Check className="w-4 h-4 text-pink-300" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
