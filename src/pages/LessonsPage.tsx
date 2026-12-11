import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  X,
  Award,
  Maximize2,
  Minimize2,
  MessageCircleQuestion,
} from 'lucide-react';
import { LESSON_MODULES } from '../data/curriculum';
import { PageId, ProfessionItem, RobotMood, StudentProgress } from '../types';
import { Illustration } from '../components/Illustration';

interface LessonsPageProps {
  progress: StudentProgress;
  onCompleteModule: (moduleId: number) => void;
  onNavigate: (page: PageId) => void;
  onRobotSay: (text: string, mood?: RobotMood) => void;
}

export const LessonsPage: React.FC<LessonsPageProps> = ({
  progress,
  onCompleteModule,
  onNavigate,
  onRobotSay,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProfession, setSelectedProfession] = useState<ProfessionItem | null>(null);
  const [presentationMode, setPresentationMode] = useState(false);
  const [showQA, setShowQA] = useState(false);

  const currentModule = LESSON_MODULES[activeIndex];
  const isCompleted = progress.completedModules.includes(currentModule.id);

  const handleSelectModule = (idx: number) => {
    setActiveIndex(idx);
    setSelectedProfession(null);
    setShowQA(false);
    onRobotSay(LESSON_MODULES[idx].intro, 'talking');
  };

  const handleCompleteAndNext = () => {
    if (!isCompleted) {
      onCompleteModule(currentModule.id);
      onRobotSay(`Barakalla! +20 ball qo‘shildi!`, 'celebrating');
    }
    if (activeIndex < LESSON_MODULES.length - 1) {
      setActiveIndex((prev) => prev + 1);
      setShowQA(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={
        presentationMode
          ? 'fixed inset-0 z-50 bg-[#F4F8FF] overflow-y-auto p-4 sm:p-8 space-y-5'
          : 'space-y-5 pb-6'
      }
    >
      {/* Top Module Pills + Teacher Fullscreen Button */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5 flex-1">
          {LESSON_MODULES.map((mod, idx) => {
            const done = progress.completedModules.includes(mod.id);
            const active = idx === activeIndex;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(idx)}
                className={`min-h-[44px] px-3 sm:px-4 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2878E8] text-white shadow-sm'
                    : done
                    ? 'bg-[#42B883]/18 text-[#1D7A51]'
                    : 'bg-white text-[#4C5F84] border border-[#DCE8FA]'
                }`}
              >
                <span>{mod.id}. {mod.shortTitle}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPresentationMode((v) => !v)}
          className="min-h-[44px] px-3.5 rounded-2xl bg-[#7C5CE7]/12 text-[#5E3FD6] font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
        >
          {presentationMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          <span>{presentationMode ? 'Yopish' : 'Katta ekran'}</span>
        </button>
      </div>

      {/* Module Intro */}
      <div className="card-3d rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 bg-white">
        {currentModule.id === 1 && (
          <Illustration id="internet-network" className="w-24 h-24 sm:w-28 sm:h-28 shrink-0" />
        )}
        <div className="flex-1 text-center sm:text-left space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#182848]">
            {currentModule.title}
          </h1>
          <p className="text-base sm:text-lg font-bold text-[#2E4268]">{currentModule.intro}</p>
        </div>
        {presentationMode && (
          <button
            type="button"
            onClick={() => setShowQA((v) => !v)}
            className="btn-3d-accent min-h-[48px] px-4 rounded-2xl font-extrabold text-sm text-[#533500] flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <MessageCircleQuestion className="w-5 h-5" />
            <span>Savol-javob</span>
          </button>
        )}
      </div>

      {/* Teacher Q&A Box (only shown when toggled in Katta ekran) */}
      {presentationMode && showQA && (
        <div className="rounded-3xl bg-[#FFC857]/22 border-2 border-[#FFC857] p-5 space-y-2">
          <div className="font-display text-xl font-bold text-[#182848]">
            Savol: {currentModule.teacherQuestion}
          </div>
          <div className="font-bold text-base text-[#1D7A51]">
            Javob: {currentModule.teacherAnswer}
          </div>
        </div>
      )}

      {/* Cards Grid */}
      {currentModule.items && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {currentModule.items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onRobotSay(`${item.title}. ${item.description}`, 'talking')}
              className="card-3d rounded-3xl p-5 flex flex-col items-center text-center gap-2.5 hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <Illustration id={item.illustration} className="w-24 h-24 sm:w-28 sm:h-28" />
              <h2 className="font-display text-xl font-bold text-[#182848]">{item.title}</h2>
              <p className="text-sm sm:text-base font-semibold text-slate-600">
                {item.description}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* 6 Profession Cards */}
      {currentModule.professions && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {currentModule.professions.map((prof) => (
            <button
              key={prof.id}
              type="button"
              onClick={() => {
                setSelectedProfession(prof);
                onRobotSay(`${prof.name}. ${prof.shortDesc}`, 'talking');
              }}
              className="card-3d rounded-3xl p-4 sm:p-5 flex flex-col items-center text-center gap-2 hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <Illustration id={prof.illustration} className="w-24 h-24" />
              <h2 className="font-display text-xl font-bold text-[#182848]">
                {prof.badgeEmoji} {prof.name}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-600">{prof.shortDesc}</p>
            </button>
          ))}
        </div>
      )}

      {/* Bottom Prev / Finish / Next */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <button
          type="button"
          disabled={activeIndex === 0}
          onClick={() => handleSelectModule(activeIndex - 1)}
          className="btn-3d-white min-h-[52px] px-5 rounded-2xl font-extrabold text-sm sm:text-base text-[#182848] flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Oldingi</span>
        </button>

        <div className="flex flex-col sm:flex-row gap-3">
          {!isCompleted ? (
            <button
              type="button"
              onClick={handleCompleteAndNext}
              className="btn-3d-success min-h-[52px] px-6 rounded-2xl font-display font-bold text-lg text-white flex items-center justify-center gap-2 cursor-pointer"
            >
              <Award className="w-5 h-5" />
              <span>Tugatish (+20 ball)</span>
            </button>
          ) : activeIndex < LESSON_MODULES.length - 1 ? (
            <button
              type="button"
              onClick={() => handleSelectModule(activeIndex + 1)}
              className="btn-3d-primary min-h-[52px] px-6 rounded-2xl font-display font-bold text-lg text-white flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Keyingi dars</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="btn-3d-accent min-h-[52px] px-6 rounded-2xl font-display font-bold text-lg text-[#533500] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Gamepad2 className="w-5 h-5" />
              <span>O‘yinlarga o‘tish</span>
            </button>
          )}
        </div>
      </div>

      {/* Simple Profession Modal */}
      <AnimatePresence>
        {selectedProfession && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#102040]/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProfession(null)}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] max-w-sm w-full p-6 shadow-2xl border-4 border-[#FFC857] relative space-y-3 text-center"
            >
              <button
                type="button"
                onClick={() => setSelectedProfession(null)}
                aria-label="Yopish"
                className="absolute top-3 right-3 w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center">
                <Illustration id={selectedProfession.illustration} className="w-32 h-32" />
              </div>

              <h3 className="font-display text-2xl font-bold text-[#182848]">
                {selectedProfession.badgeEmoji} {selectedProfession.name}
              </h3>

              <p className="text-base font-bold text-slate-600">{selectedProfession.shortDesc}</p>

              <div className="rounded-2xl bg-[#F4F8FF] p-3.5 text-sm font-bold text-[#2878E8]">
                Misol: {selectedProfession.internetExample}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProfession(null)}
                className="btn-3d-primary w-full min-h-[48px] rounded-2xl text-white font-display font-bold text-base cursor-pointer"
              >
                Tushundim!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
