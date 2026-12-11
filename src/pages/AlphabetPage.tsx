import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles, Gamepad2, BookOpen, X } from 'lucide-react';
import { ALPHABET_LETTERS } from '../data/alphabet';
import { AlphabetLetter, RobotMood } from '../types';

interface AlphabetPageProps {
  onRobotSay: (text: string, mood?: RobotMood) => void;
  onRecordAnswer: (isCorrect: boolean, points: number) => void;
}

export const AlphabetPage: React.FC<AlphabetPageProps> = ({
  onRobotSay,
  onRecordAnswer,
}) => {
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn');
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  const selectedLetter = modalIdx !== null ? ALPHABET_LETTERS[modalIdx] : null;

  const handleOpenLetter = (idx: number) => {
    setModalIdx(idx);
    const letter = ALPHABET_LETTERS[idx];
    onRobotSay(`${letter.pronunciation}. ${letter.word}!`, 'happy');
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Simple Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#182848]">
            Alifbo
          </h1>
          <p className="text-sm font-bold text-slate-500">
            Harfni bosing — unga mos so‘z chiqadi!
          </p>
        </div>

        <div className="flex bg-white p-1 rounded-2xl border-2 border-[#DCE8FA] gap-1 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setMode('learn')}
            className={`flex-1 sm:flex-initial min-h-[46px] px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              mode === 'learn'
                ? 'bg-[#2878E8] text-white shadow-sm'
                : 'text-[#4C5F84] hover:bg-[#F4F8FF]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Harflar</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setModalIdx(null);
              onRobotSay('Rasmga qara va bosh harfini top!', 'happy');
            }}
            className={`flex-1 sm:flex-initial min-h-[46px] px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              mode === 'quiz'
                ? 'bg-[#7C5CE7] text-white shadow-sm'
                : 'text-[#4C5F84] hover:bg-[#F4F8FF]'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Topish o‘yini</span>
          </button>
        </div>
      </div>

      {mode === 'quiz' ? (
        <AlphabetQuiz onRobotSay={onRobotSay} onRecordAnswer={onRecordAnswer} />
      ) : (
        <>
          {/* Compact Updated Letters Strip */}
          <div className="bg-white rounded-2xl border-2 border-[#FFD2CC] px-3 py-2.5 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs sm:text-sm font-extrabold">
            <span className="text-[#D93829] flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              Yangi harflar:
            </span>
            <div className="grid grid-cols-2 sm:flex items-center gap-1.5 sm:gap-2.5 w-full sm:w-auto">
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829] text-center">
                G‘ g‘ → Ğ ğ
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829] text-center">
                O‘ o‘ → Ö ö
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829] text-center">
                Sh sh → Ş ş
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829] text-center">
                Ch ch → Ç ç
              </span>
            </div>
          </div>

          {/* Clean Mobile-First Letter Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2.5 sm:gap-3">
            {ALPHABET_LETTERS.map((item, idx) => {
              const active = idx === modalIdx;
              return (
                <motion.button
                  key={item.order}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleOpenLetter(idx)}
                  className={`aspect-square min-h-[76px] rounded-2xl p-2 flex flex-col items-center justify-center border-2 transition-all cursor-pointer shadow-sm ${
                    active
                      ? 'bg-[#2878E8] text-white border-[#1B56B2] shadow-md'
                      : item.isUpdated
                      ? 'bg-[#FFF5F4] text-[#D93829] border-[#FFB9B0] hover:border-[#E03E3E]'
                      : 'bg-white text-[#182848] border-[#DCE8FA] hover:border-[#2878E8]'
                  }`}
                >
                  <span className="font-display text-2xl sm:text-3xl font-bold leading-none">
                    {item.upper === item.lower ? item.upper : `${item.upper}${item.lower}`}
                  </span>
                  <span
                    className={`text-[11px] sm:text-xs font-extrabold mt-1.5 ${
                      active ? 'text-white/90' : 'opacity-65'
                    }`}
                  >
                    {item.pronunciation}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </>
      )}

      {/* Letter Word Popup Modal */}
      <AnimatePresence>
        {selectedLetter && modalIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalIdx(null)}
            className="fixed inset-0 z-50 bg-[#102040]/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              key={selectedLetter.order}
              initial={{ scale: 0.9, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className={`bg-white rounded-[2rem] max-w-sm w-full p-6 shadow-2xl border-4 relative text-center space-y-4 ${
                selectedLetter.isUpdated ? 'border-[#FF7D70]' : 'border-[#5AA4FF]'
              }`}
            >
              {/* Top Row: Number & Close */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#F4F8FF] text-xs font-extrabold text-[#2878E8]">
                  {selectedLetter.order} / {ALPHABET_LETTERS.length}
                </span>

                <button
                  type="button"
                  onClick={() => setModalIdx(null)}
                  aria-label="Yopish"
                  className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Big Letter Badge */}
              <div
                className={`w-28 h-28 mx-auto rounded-3xl flex flex-col items-center justify-center shadow-lg text-white ${
                  selectedLetter.isUpdated
                    ? 'bg-gradient-to-br from-[#FF6B6B] to-[#E03E3E]'
                    : 'bg-gradient-to-br from-[#3D8DF5] to-[#2878E8]'
                }`}
              >
                <span className="font-display text-5xl font-bold leading-none">
                  {selectedLetter.upper === selectedLetter.lower
                    ? selectedLetter.upper
                    : `${selectedLetter.upper} ${selectedLetter.lower}`}
                </span>
                <span className="text-xs font-extrabold mt-1 opacity-90">
                  [{selectedLetter.pronunciation}]
                </span>
              </div>

              {selectedLetter.isUpdated && (
                <div className="inline-block px-3 py-1 rounded-full bg-[#FFE4E0] text-[#D93829] text-xs font-extrabold">
                  Yangilangan harf (avvalgi: {selectedLetter.oldForm})
                </div>
              )}

              {/* Picture + Word */}
              <div className="rounded-3xl bg-[#F4F8FF] border-2 border-[#DCE8FA] p-4 space-y-1.5">
                <div className="text-6xl leading-none">{selectedLetter.emoji}</div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#182848] pt-1">
                  {selectedLetter.word}
                </h2>
                <p className="text-sm sm:text-base font-bold text-slate-600">
                  {selectedLetter.hint}
                </p>
              </div>

              {/* Prev / Next Navigation Inside Modal */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={modalIdx === 0}
                  onClick={() => handleOpenLetter(modalIdx - 1)}
                  className="btn-3d-white min-h-[52px] rounded-2xl font-extrabold text-base text-[#182848] flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Oldingi</span>
                </button>

                <button
                  type="button"
                  disabled={modalIdx === ALPHABET_LETTERS.length - 1}
                  onClick={() => handleOpenLetter(modalIdx + 1)}
                  className="btn-3d-primary min-h-[52px] rounded-2xl font-extrabold text-base text-white flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  <span>Keyingi</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* =========================================================
 * Simple Kid-Friendly Alphabet Quiz ("So‘z qaysi harfdan?")
 * ========================================================= */
const AlphabetQuiz: React.FC<{
  onRobotSay: (text: string, mood?: RobotMood) => void;
  onRecordAnswer: (isCorrect: boolean, points: number) => void;
}> = ({ onRobotSay, onRecordAnswer }) => {
  const quizPool = useMemo(() => {
    const lettersOnly = ALPHABET_LETTERS.filter((l) => l.upper !== '’');
    const shuffled = [...lettersOnly].sort(() => Math.random() - 0.5).slice(0, 8);
    return shuffled.map((target) => {
      const distractors = lettersOnly
        .filter((l) => l.upper !== target.upper)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
      const options: AlphabetLetter[] = [target, ...distractors].sort(
        () => Math.random() - 0.5
      );
      return { target, options };
    });
  }, []);

  const [idx, setIdx] = useState(0);
  const [pickedUpper, setPickedUpper] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = quizPool[idx];

  const handlePick = (opt: AlphabetLetter) => {
    if (pickedUpper) return;
    setPickedUpper(opt.upper);
    const isCorrect = opt.upper === currentQ.target.upper;
    if (isCorrect) {
      setScore((s) => s + 10);
      onRecordAnswer(true, 10);
      onRobotSay(`Ajoyib! ${currentQ.target.word} — ${currentQ.target.upper} harfidan!`, 'celebrating');
    } else {
      onRecordAnswer(false, 0);
      onRobotSay(`Yana o‘ylab ko‘r! ${currentQ.target.word} — ${currentQ.target.upper} harfidan.`, 'encouraging');
    }
  };

  const handleNext = () => {
    if (idx < quizPool.length - 1) {
      setIdx((i) => i + 1);
      setPickedUpper(null);
    } else {
      setFinished(true);
      onRobotSay(`Barakalla! Alifbo o‘yinida ${score} ball olding!`, 'celebrating');
    }
  };

  if (finished) {
    return (
      <div className="card-3d rounded-[2rem] p-7 text-center space-y-4 max-w-md mx-auto">
        <div className="text-6xl">🎉</div>
        <h2 className="font-display text-3xl font-bold text-[#182848]">Barakalla!</h2>
        <p className="text-lg font-bold text-[#42B883]">+{score} ball to‘plading!</p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setPickedUpper(null);
            setScore(0);
            setFinished(false);
          }}
          className="btn-3d-primary w-full min-h-[52px] rounded-2xl font-display font-bold text-lg text-white cursor-pointer"
        >
          Yana o‘ynash
        </button>
      </div>
    );
  }

  return (
    <div className="card-3d rounded-[2rem] p-6 max-w-xl mx-auto space-y-5 text-center">
      <div className="flex items-center justify-between text-sm font-extrabold">
        <span className="text-[#7C5CE7]">
          Savol {idx + 1} / {quizPool.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-[#FFC857]/30 text-[#734C00]">
          Ball: {score}
        </span>
      </div>

      <div className="space-y-2 py-2">
        <div className="text-7xl">{currentQ.target.emoji}</div>
        <h2 className="font-display text-3xl font-bold text-[#182848]">
          {currentQ.target.word}
        </h2>
        <p className="text-base font-bold text-slate-600">Bu so‘z qaysi harfdan boshlanadi?</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {currentQ.options.map((opt) => {
          const isRight = opt.upper === currentQ.target.upper;
          const isPicked = pickedUpper === opt.upper;
          let cls = 'btn-3d-white text-[#182848]';
          if (pickedUpper && isRight) {
            cls = 'bg-[#42B883] text-white border-2 border-[#2B8A60]';
          } else if (pickedUpper && isPicked && !isRight) {
            cls = 'bg-[#FF6B6B] text-white border-2 border-[#D64545]';
          }
          return (
            <button
              key={opt.upper}
              type="button"
              disabled={pickedUpper !== null}
              onClick={() => handlePick(opt)}
              className={`min-h-[72px] rounded-2xl font-display text-3xl font-bold cursor-pointer ${cls}`}
            >
              {opt.upper} {opt.lower}
            </button>
          );
        })}
      </div>

      {pickedUpper && (
        <button
          type="button"
          onClick={handleNext}
          className="btn-3d-primary w-full min-h-[54px] rounded-2xl font-display font-bold text-lg text-white cursor-pointer"
        >
          {idx < quizPool.length - 1 ? 'Keyingi →' : 'Yakunlash'}
        </button>
      )}
    </div>
  );
};
