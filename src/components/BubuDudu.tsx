import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export type CharacterEmotion = 'happy' | 'shy' | 'blink' | 'kiss' | 'excited';

interface CharacterProps {
  size?: number;
  className?: string;
  emotion?: CharacterEmotion;
  isAnimated?: boolean;
}

/**
 * Bubu - The adorable white panda/bear
 */
export const BubuCharacter: React.FC<CharacterProps & { wave?: boolean }> = ({
  size = 72,
  className = '',
  emotion = 'happy',
  isAnimated = true,
  wave = false,
}) => {
  return (
    <motion.div
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, height: size }}
      animate={
        isAnimated
          ? {
              y: [0, -4, 0],
              rotate: wave ? [-2, 3, -2] : [0, 1, 0],
            }
          : {}
      }
      transition={{
        duration: wave ? 1.6 : 2.8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Ear */}
        <circle cx="28" cy="27" r="13" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
        <circle cx="28" cy="27" r="7.5" fill="#FBCFE8" />

        {/* Right Ear */}
        <circle cx="72" cy="27" r="13" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
        <circle cx="72" cy="27" r="7.5" fill="#FBCFE8" />

        {/* Body */}
        <ellipse cx="50" cy="72" rx="27" ry="21" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
        <ellipse cx="50" cy="73" rx="16" ry="12" fill="#F8FAFC" />

        {/* Left Foot */}
        <ellipse cx="32" cy="88" rx="8" ry="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        {/* Right Foot */}
        <ellipse cx="68" cy="88" rx="8" ry="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

        {/* Head */}
        <circle cx="50" cy="46" r="31" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />

        {/* Rosy Cheeks */}
        <ellipse cx="26" cy="54" rx="7" ry="5" fill="#FB7185" opacity="0.8" />
        <ellipse cx="74" cy="54" rx="7" ry="5" fill="#FB7185" opacity="0.8" />

        {/* Eyes based on emotion */}
        {emotion === 'happy' && (
          <>
            <circle cx="36" cy="44" r="4.5" fill="#1E293B" />
            <circle cx="37.5" cy="42.5" r="1.8" fill="#FFFFFF" />
            <circle cx="64" cy="44" r="4.5" fill="#1E293B" />
            <circle cx="65.5" cy="42.5" r="1.8" fill="#FFFFFF" />
          </>
        )}

        {emotion === 'kiss' && (
          <>
            {/* Happy closed arched eyes */}
            <path d="M30 45 Q36 39 42 45" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M58 45 Q64 39 70 45" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        )}

        {emotion === 'shy' && (
          <>
            <path d="M31 43 Q36 48 41 43" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d="M59 43 Q64 48 69 43" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </>
        )}

        {emotion === 'excited' && (
          <>
            <circle cx="36" cy="42" r="5" fill="#1E293B" />
            <circle cx="38" cy="40" r="2.2" fill="#FFFFFF" />
            <circle cx="34.5" cy="44" r="1" fill="#FFFFFF" />
            <circle cx="64" cy="42" r="5" fill="#1E293B" />
            <circle cx="66" cy="40" r="2.2" fill="#FFFFFF" />
            <circle cx="62.5" cy="44" r="1" fill="#FFFFFF" />
          </>
        )}

        {/* Nose */}
        <ellipse cx="50" cy="48.5" rx="3.2" ry="2.2" fill="#334155" />

        {/* Mouth */}
        {emotion === 'kiss' ? (
          <path d="M48 54 Q50 51 52 54" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        ) : emotion === 'excited' ? (
          <path d="M44 52 Q50 60 56 52" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" fill="#F43F5E" />
        ) : (
          <path d="M46 53 Q50 56.5 54 53" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        )}

        {/* Left hand */}
        {wave ? (
          <motion.g
            animate={{ rotate: [-15, 22, -15] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '28px 64px' }}
          >
            <circle cx="24" cy="56" r="6.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          </motion.g>
        ) : (
          <circle cx="33" cy="65" r="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        )}

        {/* Right hand */}
        <circle cx="67" cy="65" r="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
      </svg>
    </motion.div>
  );
};

/**
 * Dudu - The sweet caramel brown bear
 */
export const DuduCharacter: React.FC<CharacterProps & { wave?: boolean }> = ({
  size = 72,
  className = '',
  emotion = 'happy',
  isAnimated = true,
  wave = false,
}) => {
  return (
    <motion.div
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, height: size }}
      animate={
        isAnimated
          ? {
              y: [0, -4, 0],
              rotate: wave ? [2, -3, 2] : [0, -1, 0],
            }
          : {}
      }
      transition={{
        duration: wave ? 1.6 : 3.0,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Ear */}
        <circle cx="28" cy="27" r="13" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
        <circle cx="28" cy="27" r="7.5" fill="#F8B4B4" opacity="0.6" />

        {/* Right Ear */}
        <circle cx="72" cy="27" r="13" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
        <circle cx="72" cy="27" r="7.5" fill="#F8B4B4" opacity="0.6" />

        {/* Body */}
        <ellipse cx="50" cy="72" rx="27" ry="21" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
        <ellipse cx="50" cy="73" rx="16" ry="12" fill="#EAD7C5" />

        {/* Left Foot */}
        <ellipse cx="32" cy="88" rx="8" ry="6" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
        {/* Right Foot */}
        <ellipse cx="68" cy="88" rx="8" ry="6" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />

        {/* Head */}
        <circle cx="50" cy="46" r="31" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />

        {/* Snout patch */}
        <ellipse cx="50" cy="51" rx="13" ry="9" fill="#F3E3D3" />

        {/* Rosy Cheeks */}
        <ellipse cx="24" cy="54" rx="7" ry="5" fill="#FB7185" opacity="0.8" />
        <ellipse cx="76" cy="54" rx="7" ry="5" fill="#FB7185" opacity="0.8" />

        {/* Eyes based on emotion */}
        {emotion === 'happy' && (
          <>
            <circle cx="36" cy="44" r="4.5" fill="#2C1810" />
            <circle cx="37.5" cy="42.5" r="1.8" fill="#FFFFFF" />
            <circle cx="64" cy="44" r="4.5" fill="#2C1810" />
            <circle cx="65.5" cy="42.5" r="1.8" fill="#FFFFFF" />
          </>
        )}

        {emotion === 'kiss' && (
          <>
            <path d="M30 45 Q36 39 42 45" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M58 45 Q64 39 70 45" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        )}

        {emotion === 'shy' && (
          <>
            <path d="M31 43 Q36 48 41 43" stroke="#2C1810" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d="M59 43 Q64 48 69 43" stroke="#2C1810" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </>
        )}

        {emotion === 'excited' && (
          <>
            <circle cx="36" cy="42" r="5" fill="#2C1810" />
            <circle cx="38" cy="40" r="2.2" fill="#FFFFFF" />
            <circle cx="34.5" cy="44" r="1" fill="#FFFFFF" />
            <circle cx="64" cy="42" r="5" fill="#2C1810" />
            <circle cx="66" cy="40" r="2.2" fill="#FFFFFF" />
            <circle cx="62.5" cy="44" r="1" fill="#FFFFFF" />
          </>
        )}

        {/* Nose */}
        <ellipse cx="50" cy="48" rx="3.2" ry="2.2" fill="#2C1810" />

        {/* Mouth */}
        {emotion === 'excited' ? (
          <path d="M45 52 Q50 58 55 52" stroke="#2C1810" strokeWidth="2.2" strokeLinecap="round" fill="#F43F5E" />
        ) : (
          <path d="M46 52 Q50 55.5 54 52" stroke="#2C1810" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        )}

        {/* Left hand */}
        <circle cx="33" cy="65" r="5.5" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />

        {/* Right hand */}
        {wave ? (
          <motion.g
            animate={{ rotate: [15, -22, 15] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '72px 64px' }}
          >
            <circle cx="76" cy="56" r="6.5" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
          </motion.g>
        ) : (
          <circle cx="67" cy="65" r="5.5" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
        )}
      </svg>
    </motion.div>
  );
};

/**
 * High-Fidelity Bubu & Dudu Hugging Scene
 * Features tight, warm, authentic bear embrace with interlocking arms, squished blushing cheeks, and gentle swaying squeeze animation.
 */
export const BubuDuduHugging: React.FC<{ size?: number; className?: string }> = ({
  size = 150,
  className = '',
}) => {
  return (
    <motion.div
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, height: size * 0.88 }}
    >
      {/* Floating love hearts above the hug */}
      <motion.div
        animate={{
          y: [-2, -18, -2],
          opacity: [0.7, 1, 0.7],
          scale: [0.9, 1.15, 0.9],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-30 pointer-events-none"
      >
        <span className="text-xl filter drop-shadow-[0_0_12px_rgba(244,114,182,0.9)]">💖</span>
        <span className="text-xs filter drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]">✨</span>
      </motion.div>

      {/* Hugging Characters Root with gentle swaying and breath squeeze */}
      <motion.div
        animate={{
          rotate: [-3, 3, -3],
          scale: [1, 1.04, 1],
          y: [0, -3, 0],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full h-full"
      >
        <svg
          viewBox="0 0 160 140"
          className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)] overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DUDU (LEFT BEAR) - Leaning in with deep embrace */}
          <g id="dudu-hugging-body">
            {/* Dudu Left Ear */}
            <circle cx="34" cy="30" r="12" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
            <circle cx="34" cy="30" r="6.5" fill="#F8B4B4" opacity="0.6" />

            {/* Dudu Body */}
            <ellipse cx="54" cy="85" rx="26" ry="24" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
            {/* Dudu Feet */}
            <ellipse cx="38" cy="105" rx="9" ry="6.5" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
            <ellipse cx="58" cy="106" rx="9" ry="6.5" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />

            {/* Dudu Head (tilted right against Bubu's cheek) */}
            <circle cx="56" cy="50" r="29" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
            {/* Dudu Snout */}
            <ellipse cx="64" cy="55" rx="12" ry="9" fill="#F3E3D3" />
            <ellipse cx="66" cy="52" rx="3.5" ry="2.5" fill="#2C1810" />

            {/* Dudu Closed Joyful Eye `( ˘ ᵕ ˘ )` */}
            <path d="M44 48 Q50 42 56 48" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Dudu Sweet Smile */}
            <path d="M63 58 Q67 61 71 58" stroke="#2C1810" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Dudu Blushing Cheek */}
            <ellipse cx="45" cy="56" rx="7.5" ry="5.5" fill="#FB7185" opacity="0.85" />
          </g>

          {/* BUBU (RIGHT BEAR) - Snuggling cheek-to-cheek with Dudu */}
          <g id="bubu-hugging-body">
            {/* Bubu Right Ear */}
            <circle cx="126" cy="30" r="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
            <circle cx="126" cy="30" r="6.5" fill="#FBCFE8" />

            {/* Bubu Body */}
            <ellipse cx="106" cy="85" rx="26" ry="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
            {/* Bubu Feet */}
            <ellipse cx="102" cy="106" rx="9" ry="6.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <ellipse cx="122" cy="105" rx="9" ry="6.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

            {/* Bubu Head (tilted left against Dudu) */}
            <circle cx="104" cy="50" r="29" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />

            {/* Bubu Closed Joyful Eye `( ˘ ᵕ ˘ )` */}
            <path d="M104 48 Q110 42 116 48" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />

            {/* Bubu Nose & Smile */}
            <ellipse cx="94" cy="52" rx="3.2" ry="2.2" fill="#334155" />
            <path d="M89 58 Q93 61 97 58" stroke="#334155" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Bubu Blushing Cheek */}
            <ellipse cx="115" cy="56" rx="7.5" ry="5.5" fill="#F472B6" opacity="0.85" />
          </g>

          {/* CHEEK SQUISH HIGHLIGHT (Where their cheeks touch intimately) */}
          <ellipse cx="80" cy="54" rx="6" ry="9" fill="#FB7185" opacity="0.5" />

          {/* INTERTWINED HUGGING ARMS */}
          {/* 1. Dudu's Arm wrapping around Bubu's back with cute paw */}
          <path
            d="M58 76 C 75 74, 98 76, 122 84"
            stroke="#8C593B"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          {/* Dudu's Paw on Bubu's side */}
          <circle cx="123" cy="85" r="6.5" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
          <circle cx="123" cy="85" r="3.5" fill="#EAD7C5" />

          {/* 2. Bubu's Arm wrapping around Dudu's shoulder/back with cute white paw */}
          <path
            d="M102 78 C 85 86, 62 84, 38 78"
            stroke="#FFFFFF"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          {/* Bubu's Paw on Dudu's side */}
          <circle cx="37" cy="77" r="6.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="37" cy="77" r="3.5" fill="#F8FAFC" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

/**
 * High-Fidelity Bubu & Dudu Kissing Scene
 * Features animated smooch cycle: Dudu leaning in with puckered lips -> kiss contact on Bubu's face -> Bubu glowing with bright blushing joy -> hearts & "chu~ 💕" popping in rhythm.
 */
export const BubuDuduKissing: React.FC<{ size?: number; className?: string }> = ({
  size = 160,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, height: size * 0.88 }}
    >
      {/* Animated Floating Kiss Hearts & "chu~" Sound Effect */}
      <motion.div
        animate={{
          scale: [0.8, 1.25, 0.8],
          y: [-2, -22, -2],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-7 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-30"
      >
        <span className="text-2xl filter drop-shadow-[0_0_12px_rgba(244,114,182,0.95)]">💋</span>
      </motion.div>

      {/* Floating Chu text */}
      <motion.span
        animate={{
          opacity: [0.2, 1, 0.2],
          y: [-2, -10, -2],
          scale: [0.9, 1.15, 0.9],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute -top-3 right-4 text-xs font-sans text-pink-300 font-extrabold tracking-wider pointer-events-none filter drop-shadow-[0_0_6px_rgba(244,114,182,0.8)]"
      >
        chu~ 💕
      </motion.span>

      <svg
        viewBox="0 0 170 140"
        className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.5)] overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* DUDU (LEFT) - Leaning in passionately to kiss Bubu */}
        <motion.g
          animate={{
            x: [0, 6, 0],
            rotate: [0, 3, 0],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '50px 100px' }}
        >
          {/* Dudu Ear */}
          <circle cx="28" cy="30" r="12" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
          <circle cx="28" cy="30" r="6.5" fill="#F8B4B4" opacity="0.6" />

          {/* Dudu Body */}
          <ellipse cx="48" cy="85" rx="25" ry="22" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
          <ellipse cx="32" cy="105" rx="8" ry="6" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
          <ellipse cx="52" cy="105" rx="8" ry="6" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />

          {/* Dudu Head */}
          <circle cx="52" cy="50" r="28" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />

          {/* Snout with Kiss Pucker */}
          <ellipse cx="64" cy="54" rx="13" ry="9" fill="#F3E3D3" />
          {/* Puckered kiss lips protruding towards Bubu */}
          <path
            d="M74 54 C 79 52, 82 54, 84 56 C 82 58, 79 60, 74 58 Z"
            fill="#8C593B"
            stroke="#6F4227"
            strokeWidth="1.8"
          />
          <ellipse cx="68" cy="51" rx="3" ry="2" fill="#2C1810" />

          {/* Closed Happy Kissing Eyes */}
          <path d="M38 46 Q44 40 50 46" stroke="#2C1810" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Blushing Cheek */}
          <ellipse cx="40" cy="55" rx="7" ry="5" fill="#FB7185" opacity="0.85" />

          {/* Left hand on Bubu's cheek / waist */}
          <path
            d="M58 80 C 72 78, 85 76, 96 74"
            stroke="#8C593B"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="96" cy="74" r="5" fill="#8C593B" stroke="#6F4227" strokeWidth="1.8" />
        </motion.g>

        {/* BUBU (RIGHT) - Leaning in, blushing intensely with happy closed eyes */}
        <motion.g
          animate={{
            x: [0, -3, 0],
            scale: [1, 1.03, 1],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '115px 100px' }}
        >
          {/* Bubu Ear */}
          <circle cx="132" cy="30" r="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
          <circle cx="132" cy="30" r="6.5" fill="#FBCFE8" />

          {/* Bubu Body */}
          <ellipse cx="112" cy="85" rx="25" ry="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
          <ellipse cx="108" cy="105" rx="8" ry="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="128" cy="105" rx="8" ry="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

          {/* Bubu Head */}
          <circle cx="108" cy="50" r="28" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />

          {/* Closed Happy Eyes `( > ‿ < )` */}
          <path d="M106 46 Q112 40 118 46" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Tiny Nose */}
          <ellipse cx="94" cy="51" rx="3" ry="2" fill="#334155" />
          {/* Sweet shy smile */}
          <path d="M90 56 Q94 60 98 56" stroke="#334155" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Glowing Red Kiss Blush on Cheeks */}
          <ellipse cx="88" cy="52" rx="8" ry="6" fill="#FF4D6D" opacity="0.9" />
          <ellipse cx="120" cy="55" rx="7" ry="5" fill="#F472B6" opacity="0.8" />

          {/* Bubu's hands resting happily on Dudu */}
          <circle cx="86" cy="82" r="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        </motion.g>

        {/* Kiss Contact Sparkles */}
        <motion.g
          animate={{
            scale: [0, 1.2, 0],
            opacity: [0, 1, 0],
          }}
          transition={{ duration: 1.8, repeat: Infinity, times: [0.2, 0.5, 0.8] }}
          transform="translate(85, 52)"
        >
          <path d="M0 -6 L2 -2 L6 0 L2 2 L0 6 L-2 2 L-6 0 L-2 -2 Z" fill="#FBBF24" />
          <circle cx="5" cy="-5" r="1.5" fill="#F472B6" />
        </motion.g>
      </svg>
    </div>
  );
};

/**
 * High-Fidelity Bubu & Dudu Holding Hands Scene
 * Features joined interlocking paws with playful side-to-side swing and cheerful bouncing.
 */
export const BubuDuduHoldingHands: React.FC<{ size?: number; className?: string }> = ({
  size = 150,
  className = '',
}) => {
  return (
    <motion.div
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, height: size * 0.82 }}
    >
      {/* Floating Happy Heart */}
      <motion.div
        animate={{
          scale: [0.9, 1.2, 0.9],
          y: [-2, -14, -2],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-5 left-1/2 -translate-x-1/2 text-lg z-30 pointer-events-none"
      >
        💕
      </motion.div>

      <motion.div
        animate={{
          y: [0, -4, 0],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full h-full"
      >
        <svg
          viewBox="0 0 160 130"
          className="w-full h-full drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)] overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* BUBU (LEFT) */}
          <g>
            <circle cx="30" cy="28" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="30" cy="28" r="6" fill="#FBCFE8" />
            <circle cx="68" cy="28" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="68" cy="28" r="6" fill="#FBCFE8" />

            <ellipse cx="48" cy="76" rx="23" ry="19" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <ellipse cx="34" cy="94" rx="7" ry="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
            <ellipse cx="60" cy="94" rx="7" ry="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />

            <circle cx="48" cy="48" r="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

            {/* Happy Eyes */}
            <circle cx="38" cy="46" r="4" fill="#1E293B" />
            <circle cx="39.5" cy="44.5" r="1.5" fill="#FFFFFF" />
            <circle cx="58" cy="46" r="4" fill="#1E293B" />
            <circle cx="59.5" cy="44.5" r="1.5" fill="#FFFFFF" />

            <ellipse cx="48" cy="51" rx="2.8" ry="1.8" fill="#334155" />
            <path d="M44 54 Q48 58 52 54" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" fill="none" />

            <ellipse cx="28" cy="54" rx="6" ry="4" fill="#FB7185" opacity="0.8" />
            <ellipse cx="68" cy="54" rx="6" ry="4" fill="#FB7185" opacity="0.8" />

            {/* Outer Hand waving */}
            <circle cx="25" cy="68" r="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
          </g>

          {/* DUDU (RIGHT) */}
          <g>
            <circle cx="92" cy="28" r="11" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
            <circle cx="92" cy="28" r="6" fill="#F8B4B4" opacity="0.6" />
            <circle cx="130" cy="28" r="11" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
            <circle cx="130" cy="28" r="6" fill="#F8B4B4" opacity="0.6" />

            <ellipse cx="112" cy="76" rx="23" ry="19" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />
            <ellipse cx="100" cy="94" rx="7" ry="5" fill="#8C593B" stroke="#6F4227" strokeWidth="1.8" />
            <ellipse cx="126" cy="94" rx="7" ry="5" fill="#8C593B" stroke="#6F4227" strokeWidth="1.8" />

            <circle cx="112" cy="48" r="26" fill="#8C593B" stroke="#6F4227" strokeWidth="2" />

            <ellipse cx="112" cy="52" rx="11" ry="8" fill="#F3E3D3" />
            <ellipse cx="112" cy="49" rx="2.8" ry="1.8" fill="#2C1810" />

            {/* Happy Eyes */}
            <circle cx="102" cy="46" r="4" fill="#2C1810" />
            <circle cx="103.5" cy="44.5" r="1.5" fill="#FFFFFF" />
            <circle cx="122" cy="46" r="4" fill="#2C1810" />
            <circle cx="123.5" cy="44.5" r="1.5" fill="#FFFFFF" />

            <path d="M108 54 Q112 57 116 54" stroke="#2C1810" strokeWidth="1.8" strokeLinecap="round" fill="none" />

            <ellipse cx="92" cy="54" rx="6" ry="4" fill="#FB7185" opacity="0.8" />
            <ellipse cx="132" cy="54" rx="6" ry="4" fill="#FB7185" opacity="0.8" />

            {/* Outer Hand */}
            <circle cx="135" cy="68" r="5" fill="#8C593B" stroke="#6F4227" strokeWidth="1.8" />
          </g>

          {/* INTERLOCKED HOLDING HANDS IN THE MIDDLE with swinging motion */}
          <motion.g
            animate={{
              y: [-2, 3, -2],
              rotate: [-4, 4, -4],
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 72px' }}
          >
            {/* Bubu's Arm stretching right */}
            <path d="M64 74 Q74 76 80 72" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" fill="none" />
            {/* Dudu's Arm stretching left */}
            <path d="M96 74 Q86 76 80 72" stroke="#8C593B" strokeWidth="8" strokeLinecap="round" fill="none" />

            {/* Clasping Paws Heart Shape */}
            <circle cx="78" cy="72" r="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
            <circle cx="82" cy="72" r="5.5" fill="#8C593B" stroke="#6F4227" strokeWidth="1.8" />
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
};

/**
 * High-Fidelity Bubu & Dudu Romantic Slow Dance Scene
 * Features romantic partner dance hold, rhythmic swaying waltz motion, stepping feet, floating musical notes, and sparkling stardust.
 */
export const BubuDuduDancing: React.FC<{ size?: number; className?: string; isTwirling?: boolean }> = ({
  size = 175,
  className = '',
  isTwirling = false,
}) => {
  return (
    <div
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, height: size * 0.92 }}
    >
      {/* Dancing Musical Notes Floating in Wave Paths */}
      <motion.div
        animate={{
          y: [-2, -26, -2],
          x: [-6, 6, -6],
          opacity: [0.6, 1, 0.6],
          rotate: [-8, 8, -8],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-7 left-1/4 -translate-x-1/2 text-lg pointer-events-none z-30"
      >
        <span className="filter drop-shadow-[0_0_10px_rgba(244,114,182,0.9)]">🎵</span>
      </motion.div>

      <motion.div
        animate={{
          y: [-4, -30, -4],
          x: [6, -6, 6],
          opacity: [0.5, 1, 0.5],
          rotate: [8, -8, 8],
        }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute -top-8 right-1/4 translate-x-1/2 text-lg pointer-events-none z-30"
      >
        <span className="filter drop-shadow-[0_0_10px_rgba(251,191,36,0.9)]">🎶</span>
      </motion.div>

      <motion.div
        animate={{
          scale: [0.8, 1.25, 0.8],
          opacity: [0.4, 0.9, 0.4],
          y: [-1, -12, -1],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-5 left-1/2 -translate-x-1/2 text-sm pointer-events-none z-30"
      >
        <span className="filter drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]">💖</span>
      </motion.div>

      {/* Dancing Spotlight Glow on the Floor */}
      <motion.div
        animate={{
          scale: [0.95, 1.1, 0.95],
          opacity: [0.4, 0.75, 0.4],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-8 rounded-full bg-gradient-to-r from-pink-500/20 via-purple-500/30 to-pink-500/20 blur-md pointer-events-none"
      />

      {/* Swaying & Waltzing Couple Stage */}
      <motion.div
        animate={
          isTwirling
            ? {
                rotate: [0, 360],
                scale: [1, 1.1, 1],
              }
            : {
                rotate: [-5, 5, -5],
                y: [0, -6, 0],
                x: [-3, 3, -3],
              }
        }
        transition={
          isTwirling
            ? { duration: 0.9, ease: 'easeInOut' }
            : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className="w-full h-full"
        style={{ transformOrigin: '50% 85%' }}
      >
        <svg
          viewBox="0 0 170 145"
          className="w-full h-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)] overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DUDU (LEFT - GENTLEMAN DANCER) */}
          <motion.g
            animate={{
              rotate: [2, -3, 2],
              y: [0, -2, 0],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '50px 105px' }}
          >
            {/* Dudu Left Ear */}
            <circle cx="30" cy="28" r="12" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
            <circle cx="30" cy="28" r="6.5" fill="#F8B4B4" opacity="0.6" />

            {/* Dudu Right Ear */}
            <circle cx="70" cy="28" r="12" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
            <circle cx="70" cy="28" r="6.5" fill="#F8B4B4" opacity="0.6" />

            {/* Dudu Body */}
            <ellipse cx="52" cy="85" rx="25" ry="22" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />
            <ellipse cx="52" cy="86" rx="14" ry="11" fill="#EAD7C5" />

            {/* Dudu Dancing Feet (Stepping in rhythm) */}
            <motion.ellipse
              animate={{ cy: [106, 102, 106], rx: [8, 9, 8] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              cx="36"
              cy="106"
              rx="8"
              ry="6"
              fill="#8C593B"
              stroke="#6F4227"
              strokeWidth="2"
            />
            <motion.ellipse
              animate={{ cy: [102, 106, 102], rx: [8, 9, 8] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              cx="58"
              cy="106"
              rx="8"
              ry="6"
              fill="#8C593B"
              stroke="#6F4227"
              strokeWidth="2"
            />

            {/* Cute Red/Pink Bow Tie */}
            <path
              d="M48 68 L56 64 L56 72 Z M56 64 L64 68 L56 72 Z"
              fill="#F43F5E"
              stroke="#BE123C"
              strokeWidth="1"
            />
            <circle cx="56" cy="68" r="2.2" fill="#FFE4E6" />

            {/* Dudu Head */}
            <circle cx="50" cy="48" r="28" fill="#8C593B" stroke="#6F4227" strokeWidth="2.2" />

            {/* Dudu Snout */}
            <ellipse cx="54" cy="53" rx="12" ry="9" fill="#F3E3D3" />
            <ellipse cx="55" cy="50" rx="3.2" ry="2.2" fill="#2C1810" />

            {/* Dudu Happy Winking Dancing Eyes */}
            <circle cx="40" cy="44" r="4.2" fill="#2C1810" />
            <circle cx="41.5" cy="42.5" r="1.6" fill="#FFFFFF" />
            {/* Winking happy eye right */}
            <path d="M60 45 Q65 39 70 45" stroke="#2C1810" strokeWidth="2.8" strokeLinecap="round" fill="none" />

            {/* Sweet Dance Smile */}
            <path d="M51 57 Q56 61 61 57" stroke="#2C1810" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Rosy Cheeks */}
            <ellipse cx="33" cy="54" rx="7" ry="5" fill="#FB7185" opacity="0.85" />
            <ellipse cx="69" cy="54" rx="7" ry="5" fill="#FB7185" opacity="0.85" />

            {/* Dudu's Right Hand gently holding Bubu's waist in dance */}
            <path
              d="M62 76 C 78 74, 94 77, 108 81"
              stroke="#8C593B"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="108" cy="81" r="5.5" fill="#8C593B" stroke="#6F4227" strokeWidth="1.8" />
          </motion.g>

          {/* BUBU (RIGHT - DANCING LADY IN WHITE WITH FLOWER) */}
          <motion.g
            animate={{
              rotate: [-2, 3, -2],
              y: [0, -2, 0],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
            style={{ transformOrigin: '120px 105px' }}
          >
            {/* Bubu Left Ear */}
            <circle cx="100" cy="28" r="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
            <circle cx="100" cy="28" r="6.5" fill="#FBCFE8" />

            {/* Bubu Right Ear */}
            <circle cx="140" cy="28" r="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
            <circle cx="140" cy="28" r="6.5" fill="#FBCFE8" />

            {/* Cute Pink Blossom in Bubu's Ear */}
            <circle cx="132" cy="23" r="4.5" fill="#F472B6" />
            <circle cx="132" cy="23" r="2" fill="#FEF08A" />

            {/* Bubu Body with flared flowing skirt/dress feel */}
            <ellipse cx="118" cy="85" rx="26" ry="23" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />
            <ellipse cx="118" cy="86" rx="15" ry="12" fill="#F8FAFC" />

            {/* Bubu Dancing Feet (Stepping in dance cadence) */}
            <motion.ellipse
              animate={{ cy: [102, 106, 102], rx: [8, 9, 8] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              cx="112"
              cy="106"
              rx="8"
              ry="6"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <motion.ellipse
              animate={{ cy: [106, 102, 106], rx: [8, 9, 8] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              cx="134"
              cy="106"
              rx="8"
              ry="6"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
            />

            {/* Bubu Head */}
            <circle cx="120" cy="48" r="28" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.2" />

            {/* Closed Blissful Eyes in Romantic Dance `( ˘ ᵕ ˘ )` */}
            <path d="M106 44 Q112 38 118 44" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M126 44 Q132 38 138 44" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />

            {/* Bubu Nose & Gentle Sweet Smile */}
            <ellipse cx="122" cy="50" rx="3.2" ry="2.2" fill="#334155" />
            <path d="M117 56 Q122 59.5 127 56" stroke="#334155" strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Rosy Glowing Cheeks */}
            <ellipse cx="102" cy="54" rx="7.5" ry="5.5" fill="#FB7185" opacity="0.85" />
            <ellipse cx="138" cy="54" rx="7.5" ry="5.5" fill="#FB7185" opacity="0.85" />

            {/* Bubu's Left Hand resting on Dudu's shoulder in dance hold */}
            <path
              d="M106 74 C 92 72, 78 72, 64 74"
              stroke="#FFFFFF"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="64" cy="74" r="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
          </motion.g>

          {/* HIGH CLASPED DANCE HANDS (Dudu's Left hand + Bubu's Right hand holding high in classic ballroom pose) */}
          <motion.g
            animate={{
              y: [-4, 4, -4],
              x: [-2, 2, -2],
              rotate: [-6, 6, -6],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '85px 45px' }}
          >
            {/* Clasping Hand Arcs */}
            <path
              d="M32 72 C 22 56, 32 38, 50 34 C 65 30, 80 34, 85 42"
              stroke="#8C593B"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M138 72 C 148 56, 138 38, 120 34 C 105 30, 90 34, 85 42"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />

            {/* Interlocked Paws at the Apex with Sparkle */}
            <circle cx="83" cy="40" r="5.5" fill="#8C593B" stroke="#6F4227" strokeWidth="1.8" />
            <circle cx="87" cy="40" r="5.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />

            {/* Dance Sparkle on Joined Hands */}
            <motion.path
              animate={{
                scale: [0.8, 1.4, 0.8],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 1.2, repeat: Infinity }}
              d="M85 30 L87 34 L91 36 L87 38 L85 42 L83 38 L79 36 L83 34 Z"
              fill="#FBBF24"
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
};

/**
 * Interactive Bubu & Dudu Couple Widget with Modes (Dance / Hug / Kiss / Handhold) & Interactive Click Bursts!
 */
export const BubuDuduInteractiveCouple: React.FC<{ defaultMode?: 'dance' | 'hug' | 'kiss' | 'hands' }> = ({
  defaultMode = 'dance',
}) => {
  const [mode, setMode] = useState<'dance' | 'hug' | 'kiss' | 'hands'>(defaultMode);
  const [isTwirling, setIsTwirling] = useState<boolean>(false);
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);

  const handleSpawnHeart = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 12;
    const y = e.clientY - rect.top - 12;

    if (mode === 'dance') {
      setIsTwirling(true);
      setTimeout(() => setIsTwirling(false), 950);
    }

    const emojis =
      mode === 'dance'
        ? ['💃', '🕺', '🎵', '🎶', '✨', '💖', '⭐']
        : mode === 'kiss'
        ? ['💋', '💖', '💕', '✨']
        : ['💖', '🤗', '💕', '🌸', '✨'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const newHeart = { id: Date.now() + Math.random(), x, y, emoji };
    setHearts((prev) => [...prev.slice(-12), newHeart]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center relative select-none">
      {/* Interactive Cartoon Stage */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSpawnHeart}
        className="relative cursor-pointer p-2 rounded-3xl group"
      >
        <AnimatePresence mode="wait">
          {mode === 'dance' && (
            <motion.div
              key="dance"
              initial={{ opacity: 0, scale: 0.88, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <BubuDuduDancing size={185} isTwirling={isTwirling} />
            </motion.div>
          )}

          {mode === 'hug' && (
            <motion.div
              key="hug"
              initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.88, rotate: 4 }}
              transition={{ duration: 0.35 }}
            >
              <BubuDuduHugging size={175} />
            </motion.div>
          )}

          {mode === 'kiss' && (
            <motion.div
              key="kiss"
              initial={{ opacity: 0, scale: 0.88, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.88, rotate: -4 }}
              transition={{ duration: 0.35 }}
            >
              <BubuDuduKissing size={180} />
            </motion.div>
          )}

          {mode === 'hands' && (
            <motion.div
              key="hands"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.35 }}
            >
              <BubuDuduHoldingHands size={170} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Click Heart / Music Note Bubbles */}
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 1, scale: 0.6, x: h.x, y: h.y }}
            animate={{ opacity: 0, scale: 1.5, y: h.y - 70, x: h.x + (Math.random() * 20 - 10) }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute pointer-events-none z-40 text-xl filter drop-shadow-[0_0_8px_rgba(244,114,182,0.9)]"
          >
            {h.emoji}
          </motion.div>
        ))}
      </motion.div>

      {/* Mode Switcher Pills */}
      <div className="flex items-center gap-1.5 mt-2 bg-white/10 border border-white/15 backdrop-blur-md rounded-full p-1 shadow-lg">
        <button
          onClick={() => setMode('dance')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all cursor-pointer ${
            mode === 'dance'
              ? 'bg-gradient-to-r from-pink-500/50 to-purple-500/50 text-white border border-pink-400/60 shadow-[0_0_15px_rgba(244,114,182,0.5)] font-bold'
              : 'text-white/60 hover:text-white/90'
          }`}
        >
          💃 Slow Dance
        </button>
        <button
          onClick={() => setMode('hug')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all cursor-pointer ${
            mode === 'hug'
              ? 'bg-pink-500/40 text-white border border-pink-400/50 shadow-[0_0_12px_rgba(244,114,182,0.4)] font-bold'
              : 'text-white/60 hover:text-white/90'
          }`}
        >
          🤗 Hug
        </button>
        <button
          onClick={() => setMode('kiss')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all cursor-pointer ${
            mode === 'kiss'
              ? 'bg-pink-500/40 text-white border border-pink-400/50 shadow-[0_0_12px_rgba(244,114,182,0.4)] font-bold'
              : 'text-white/60 hover:text-white/90'
          }`}
        >
          💋 Kiss
        </button>
        <button
          onClick={() => setMode('hands')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wide transition-all cursor-pointer ${
            mode === 'hands'
              ? 'bg-pink-500/40 text-white border border-pink-400/50 shadow-[0_0_12px_rgba(244,114,182,0.4)] font-bold'
              : 'text-white/60 hover:text-white/90'
          }`}
        >
          🤝 Hands
        </button>
      </div>

      <p className="text-[11px] text-pink-200/60 mt-2 tracking-widest uppercase font-sans font-medium">
        {mode === 'dance' ? 'Tap the dancing couple to spin & twirl ✨' : 'Tap the cute bears for love bursts ✨'}
      </p>
    </div>
  );
};
