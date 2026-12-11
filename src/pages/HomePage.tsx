import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Gamepad2, CheckCircle2, Sparkles, Star, RotateCcw } from 'lucide-react';
import { PageId, StudentProgress } from '../types';
import { LESSON_MODULES, ROBOT_PHRASES } from '../data/curriculum';
import { RobotAvatar } from '../components/AssistantTeacher';

interface HomePageProps {
  progress: StudentProgress;
  onNavigate: (page: PageId) => void;
  onSpeakWelcome: () => void;
  onResetProgress: () => void;
  isSpeaking: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  progress,
  onNavigate,
  onSpeakWelcome,
  onResetProgress,
  isSpeaking,
}) => {
  const completedCount = progress.completedModules.length;

  const menuCards = [
    {
      id: 'alphabet' as PageId,
      title: 'Alifbo',
      subtitle: 'Harflar va so‘zlar',
      emoji: '🔤',
      gradient: 'from-[#FF8A3D] to-[#FF6B6B]',
      icon: Sparkles,
    },
    {
      id: 'lessons' as PageId,
      title: 'Darslar',
      subtitle: 'Internet va kasblar',
      emoji: '💻',
      gradient: 'from-[#3D8DF5] to-[#2878E8]',
      icon: BookOpen,
    },
    {
      id: 'games' as PageId,
      title: 'O‘yinlar',
      subtitle: '4 ta qiziqarli o‘yin',
      emoji: '🎮',
      gradient: 'from-[#9174F7] to-[#7C5CE7]',
      icon: Gamepad2,
    },
    {
      id: 'test' as PageId,
      title: 'Test',
      subtitle: '10 ta oson savol',
      emoji: '🏆',
      gradient: 'from-[#52CC94] to-[#42B883]',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-5 pb-6">
      {/* Friendly Hero */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] bg-gradient-to-br from-[#2878E8] to-[#7C5CE7] text-white p-5 sm:p-7 shadow-lg flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left"
      >
        <button
          type="button"
          onClick={onSpeakWelcome}
          className="bg-white/15 rounded-3xl p-2 border border-white/25 shrink-0 cursor-pointer hover:scale-105 transition-transform"
          title="Robotni tinglash"
        >
          <RobotAvatar mood="happy" size="md" isSpeaking={isSpeaking} />
        </button>

        <div className="space-y-2 flex-1">
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Internet olamiga sayohat!
          </h1>
          <p className="text-white/95 font-bold text-base sm:text-lg">
            {ROBOT_PHRASES.welcome}
          </p>
          <p className="text-[#FFC857] font-extrabold text-sm">
            “O‘rganamiz, o‘ynaymiz va kashf qilamiz!”
          </p>
        </div>
      </motion.section>

      {/* 4 Big Simple Menu Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4">
        {menuCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => onNavigate(card.id)}
              className={`rounded-3xl p-5 sm:p-6 text-left text-white bg-gradient-to-br ${card.gradient} shadow-md hover:-translate-y-1 transition-transform cursor-pointer flex flex-col justify-between min-h-[146px]`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-3xl sm:text-4xl">{card.emoji}</span>
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">{card.title}</h2>
                <p className="text-white/90 text-xs sm:text-sm font-bold">{card.subtitle}</p>
              </div>
            </motion.button>
          );
        })}
      </section>

      {/* Simple Score Strip */}
      <section className="card-3d rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFC857]/25 flex items-center justify-center">
            <Star className="w-7 h-7 text-[#E59C00] fill-[#FFC857]" />
          </div>
          <div>
            <div className="font-display text-xl font-bold text-[#182848]">
              {progress.totalPoints} ball • {completedCount}/{LESSON_MODULES.length} dars
            </div>
            <div className="text-xs sm:text-sm font-bold text-slate-500">
              To‘g‘ri javoblar: {progress.correctAnswers} ta
            </div>
          </div>
        </div>

        {progress.totalPoints > 0 && (
          <button
            type="button"
            onClick={onResetProgress}
            className="min-h-[44px] px-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Yangilash</span>
          </button>
        )}
      </section>
    </div>
  );
};
