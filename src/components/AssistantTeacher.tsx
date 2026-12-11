import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { RobotMood } from '../types';

interface RobotAvatarProps {
  mood?: RobotMood;
  size?: 'sm' | 'md' | 'lg';
  isSpeaking?: boolean;
}

export const RobotAvatar: React.FC<RobotAvatarProps> = ({
  mood = 'happy',
  size = 'md',
  isSpeaking = false,
}) => {
  const sizeClass =
    size === 'lg'
      ? 'w-44 h-44 sm:w-52 sm:h-52'
      : size === 'sm'
      ? 'w-16 h-16 sm:w-20 sm:h-20'
      : 'w-24 h-24 sm:w-28 sm:h-28';

  const bounceAnim =
    mood === 'celebrating'
      ? { y: [0, -10, 0, -6, 0], rotate: [0, -4, 4, -2, 0] }
      : mood === 'encouraging'
      ? { y: [0, -4, 0], rotate: [0, -3, 0] }
      : { y: [0, -6, 0] };

  return (
    <motion.div
      className={`relative select-none ${sizeClass} flex items-center justify-center shrink-0`}
      animate={bounceAnim}
      transition={{
        duration: mood === 'celebrating' ? 1.4 : 3.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {/* Soft radial glow behind robot */}
      <div
        className="absolute inset-2 rounded-full blur-xl opacity-55 pointer-events-none"
        style={{
          background:
            mood === 'celebrating'
              ? 'radial-gradient(circle, #FFC857 0%, #2878E8 70%, transparent 100%)'
              : 'radial-gradient(circle, #7CC4FF 0%, #2878E8 65%, transparent 100%)',
        }}
      />

      <svg
        viewBox="0 0 220 220"
        className="w-full h-full drop-shadow-[0_12px_18px_rgba(40,120,232,0.28)] relative z-10"
        aria-label="Assistant Teacher 3D robot"
      >
        <defs>
          <linearGradient id="robotBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#EAF2FF" />
            <stop offset="100%" stopColor="#C8DCFF" />
          </linearGradient>
          <linearGradient id="robotBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5AA4FF" />
            <stop offset="55%" stopColor="#2878E8" />
            <stop offset="100%" stopColor="#1A57B8" />
          </linearGradient>
          <linearGradient id="visorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1A2C4E" />
            <stop offset="100%" stopColor="#0E1B33" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE18C" />
            <stop offset="100%" stopColor="#FFB52E" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="110" cy="206" rx="46" ry="8" fill="#2878E8" opacity="0.16" />

        {/* Antenna */}
        <rect x="106" y="18" width="8" height="22" rx="4" fill="url(#robotBlueGrad)" />
        <motion.circle
          cx="110"
          cy="15"
          r="9"
          fill="url(#goldGrad)"
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <circle cx="107" cy="12" r="3" fill="#FFFFFF" opacity="0.85" />

        {/* Left & Right Ear Headphones */}
        <rect x="30" y="72" width="18" height="36" rx="9" fill="url(#robotBlueGrad)" />
        <rect x="172" y="72" width="18" height="36" rx="9" fill="url(#robotBlueGrad)" />
        <circle cx="37" cy="90" r="4" fill="#FFC857" />
        <circle cx="183" cy="90" r="4" fill="#FFC857" />

        {/* Robot Head (3D white rounded shell) */}
        <rect
          x="42"
          y="36"
          width="136"
          height="100"
          rx="42"
          fill="url(#robotBodyGrad)"
          stroke="#BBD4FA"
          strokeWidth="3"
        />
        {/* Top glossy highlight */}
        <ellipse cx="95" cy="48" rx="34" ry="7" fill="#FFFFFF" opacity="0.85" />

        {/* Face Visor Screen */}
        <rect x="56" y="54" width="108" height="66" rx="26" fill="url(#visorGrad)" />
        <rect
          x="60"
          y="57"
          width="100"
          height="20"
          rx="12"
          fill="#FFFFFF"
          opacity="0.08"
        />

        {/* Expressive Eyes */}
        {mood === 'celebrating' ? (
          <>
            {/* Happy arched eyes */}
            <path
              d="M74 84 Q86 70 98 84"
              fill="none"
              stroke="#67E8F9"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M122 84 Q134 70 146 84"
              fill="none"
              stroke="#67E8F9"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <motion.g
              animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
              style={{ transformOrigin: '110px 83px' }}
            >
              <circle cx="86" cy="83" r="13" fill="#4AE3FF" />
              <circle cx="86" cy="83" r="8" fill="#0B5CAD" />
              <circle cx="90" cy="78" r="4.2" fill="#FFFFFF" />
              <circle cx="82" cy="87" r="2" fill="#FFFFFF" opacity="0.7" />

              <circle cx="134" cy="83" r="13" fill="#4AE3FF" />
              <circle cx="134" cy="83" r="8" fill="#0B5CAD" />
              <circle cx="138" cy="78" r="4.2" fill="#FFFFFF" />
              <circle cx="130" cy="87" r="2" fill="#FFFFFF" opacity="0.7" />
            </motion.g>
          </>
        )}

        {/* Rosy cute cheeks */}
        <ellipse cx="70" cy="98" rx="6" ry="3.5" fill="#FF8DA1" opacity="0.75" />
        <ellipse cx="150" cy="98" rx="6" ry="3.5" fill="#FF8DA1" opacity="0.75" />

        {/* Mouth (animates when talking) */}
        {isSpeaking || mood === 'talking' ? (
          <motion.ellipse
            cx="110"
            cy="104"
            rx="10"
            ry="6"
            fill="#FFC857"
            animate={{ ry: [3, 7, 4, 6, 3] }}
            transition={{ duration: 0.55, repeat: Infinity }}
          />
        ) : mood === 'encouraging' ? (
          <path
            d="M99 103 Q110 109 121 103"
            fill="none"
            stroke="#67E8F9"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M96 101 Q110 113 124 101"
            fill="none"
            stroke="#4AE3FF"
            strokeWidth="5"
            strokeLinecap="round"
          />
        )}

        {/* Neck */}
        <rect x="96" y="133" width="28" height="10" rx="5" fill="#2878E8" />

        {/* Left Arm (waving!) */}
        <motion.g
          animate={
            mood === 'celebrating' || mood === 'happy'
              ? { rotate: [0, -16, 4, -14, 0] }
              : { rotate: [0, -5, 0] }
          }
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '60px 152px' }}
        >
          <rect x="26" y="144" width="32" height="16" rx="8" fill="url(#robotBlueGrad)" />
          <circle cx="26" cy="152" r="10" fill="url(#robotBodyGrad)" stroke="#BBD4FA" strokeWidth="2.5" />
        </motion.g>

        {/* Right Arm */}
        <motion.g
          animate={mood === 'celebrating' ? { rotate: [0, 18, -4, 18, 0] } : { rotate: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '160px 152px' }}
        >
          <rect x="162" y="144" width="32" height="16" rx="8" fill="url(#robotBlueGrad)" />
          <circle cx="194" cy="152" r="10" fill="url(#robotBodyGrad)" stroke="#BBD4FA" strokeWidth="2.5" />
        </motion.g>

        {/* Torso */}
        <rect
          x="62"
          y="140"
          width="96"
          height="54"
          rx="26"
          fill="url(#robotBodyGrad)"
          stroke="#BBD4FA"
          strokeWidth="3"
        />
        {/* Blue Chest Plate */}
        <rect x="80" y="150" width="60" height="32" rx="14" fill="url(#robotBlueGrad)" />
        {/* Smart Class Heart/Star Emblem */}
        <circle cx="110" cy="166" r="10" fill="#FFFFFF" opacity="0.22" />
        <path
          d="M110 158 L112.6 163.4 L118.5 164.2 L114.2 168.4 L115.2 174.2 L110 171.4 L104.8 174.2 L105.8 168.4 L101.5 164.2 L107.4 163.4 Z"
          fill="#FFC857"
        />
      </svg>

      {mood === 'celebrating' && (
        <motion.div
          className="absolute -top-1 -right-1 text-[#FFC857]"
          animate={{ scale: [0.9, 1.25, 0.9], rotate: [0, 20, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <Sparkles className="w-7 h-7 fill-[#FFC857]" />
        </motion.div>
      )}
    </motion.div>
  );
};

interface AssistantTeacherProps {
  message: string;
  mood?: RobotMood;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  onSpeakAgain?: () => void;
  isSpeaking?: boolean;
  compact?: boolean;
}

export const AssistantTeacher: React.FC<AssistantTeacherProps> = ({
  message,
  mood = 'happy',
  voiceEnabled,
  onToggleVoice,
  onSpeakAgain,
  isSpeaking = false,
  compact = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card-3d rounded-3xl ${
        compact ? 'p-3 sm:p-4' : 'p-4 sm:p-5'
      } flex flex-col sm:flex-row items-center gap-3 sm:gap-4 relative overflow-hidden`}
    >
      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
        <div className="flex items-center gap-3">
          <RobotAvatar mood={mood} size={compact ? 'sm' : 'md'} isSpeaking={isSpeaking} />
          <div className="sm:hidden">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2878E8]/10 text-[#2878E8] font-bold text-xs">
              <span className="w-2 h-2 rounded-full bg-[#42B883] animate-pulse" />
              Assistant Teacher
            </span>
          </div>
        </div>

        {/* Mobile voice button */}
        <button
          type="button"
          onClick={onToggleVoice}
          aria-label={voiceEnabled ? 'Ovozni o‘chirish' : 'Ovozni yoqish'}
          className={`sm:hidden min-h-[48px] min-w-[48px] px-3 rounded-2xl flex items-center justify-center gap-1.5 font-bold text-sm transition-colors ${
            voiceEnabled
              ? 'bg-[#2878E8] text-white shadow-md'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>
      </div>

      {/* Speech Bubble */}
      <div className="flex-1 w-full">
        <div className="hidden sm:flex items-center justify-between mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#2878E8]/10 text-[#2878E8] font-extrabold text-xs">
            <span className="w-2 h-2 rounded-full bg-[#42B883] animate-pulse" />
            Assistant Teacher
          </span>

          <div className="flex items-center gap-2">
            {onSpeakAgain && voiceEnabled && (
              <button
                type="button"
                onClick={onSpeakAgain}
                className="text-xs font-bold text-[#2878E8] hover:underline px-2 py-1"
              >
                Qayta tinglash
              </button>
            )}
            <button
              type="button"
              onClick={onToggleVoice}
              className={`min-h-[40px] px-3 rounded-xl flex items-center gap-1.5 font-bold text-xs transition-all cursor-pointer ${
                voiceEnabled
                  ? 'bg-[#2878E8] text-white shadow-sm hover:bg-[#1E67CF]'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {voiceEnabled ? (
                <>
                  <Volume2 className="w-4 h-4" />
                  Ovoz: Yoqilgan
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  Ovoz: O‘chirilgan
                </>
              )}
            </button>
          </div>
        </div>

        <motion.div
          key={message}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-2xl px-4 py-3 border-2 ${
            mood === 'celebrating'
              ? 'bg-[#42B883]/10 border-[#42B883]/30 text-[#135D3E]'
              : mood === 'encouraging'
              ? 'bg-[#FFC857]/18 border-[#FFC857]/50 text-[#694800]'
              : 'bg-[#F4F8FF] border-[#2878E8]/18 text-[#182848]'
          }`}
        >
          <p className="text-base sm:text-lg font-bold leading-snug">{message}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};
