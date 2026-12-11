import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Volume2, Sparkles, Gamepad2, BookOpen } from 'lucide-react';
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
  const [selectedIdx, setSelectedIdx] = useState(0);

  const current = ALPHABET_LETTERS[selectedIdx];

  const handleSelectLetter = (idx: number) => {
    setSelectedIdx(idx);
    const letter = ALPHABET_LETTERS[idx];
    onRobotSay(`${letter.pronunciation}. ${letter.word}!`, 'happy');
  };

  return (
    <div className="space-y-5 pb-6">
      {/* Simple Top Bar: Title + Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#182848]">
            Alifbo olami
          </h1>
          <p className="text-sm font-bold text-slate-500">
            Harfni bosing va unga mos so‘zni ko‘ring!
          </p>
        </div>

        <div className="flex bg-white p-1 rounded-2xl border-2 border-[#DCE8FA] gap-1">
          <button
            type="button"
            onClick={() => setMode('learn')}
            className={`min-h-[44px] px-4 rounded-xl font-extrabold text-sm flex items-center gap-1.5 cursor-pointer transition-all ${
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
              onRobotSay('Rasmga qara va bosh harfini top!', 'happy');
            }}
            className={`min-h-[44px] px-4 rounded-xl font-extrabold text-sm flex items-center gap-1.5 cursor-pointer transition-all ${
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
          {/* Updated Letters Quick Strip (from chart) */}
          <div className="bg-white rounded-2xl border-2 border-[#FFD2CC] px-4 py-3 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs sm:text-sm font-extrabold">
            <span className="text-[#D93829] flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              Yangilangan harflar:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829]">
                G‘ g‘ → Ğ ğ
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829]">
                O‘ o‘ → Ö ö
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829]">
                Sh sh → Ş ş
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-[#FFF1EF] text-[#D93829]">
                Ch ch → Ç ç
              </span>
            </div>
          </div>

          {/* Big Active Letter Spotlight Card */}
          <motion.div
            key={current.order}
            initial={{ opacity: 0.7, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`card-3d rounded-[2rem] p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5 ${
              current.isUpdated
                ? 'bg-gradient-to-br from-[#FFF7F6] to-white border-[#FFB7AE]'
                : 'bg-gradient-to-br from-[#EEF5FF] to-white'
            }`}
          >
            {/* Left: Huge Letter Display */}
            <div className="flex items-center gap-4">
              <div
                className={`w-28 h-28 sm:w-32 sm:h-32 rounded-3xl flex flex-col items-center justify-center shadow-lg border-4 border-white ${
                  current.isUpdated
                    ? 'bg-gradient-to-br from-[#FF6B6B] to-[#E03E3E] text-white'
                    : 'bg-gradient-to-br from-[#3D8DF5] to-[#2878E8] text-white'
                }`}
              >
                <span className="font-display text-5xl sm:text-6xl font-bold leading-none">
                  {current.upper === current.lower
                    ? current.upper
                    : `${current.upper}${current.lower}`}
                </span>
                <span className="text-xs font-extrabold mt-1 opacity-90">
                  [{current.pronunciation}]
                </span>
              </div>

              <div className="text-left space-y-1">
                {current.isUpdated && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFE4E0] text-[#D93829] text-xs font-extrabold">
                    Avvalgi: {current.oldForm}
                  </span>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-4xl sm:text-5xl">{current.emoji}</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#182848]">
                    {current.word}
                  </h2>
                </div>
                <p className="text-sm sm:text-base font-bold text-slate-600">{current.hint}</p>
              </div>
            </div>

            {/* Right: Listen & Prev/Next */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
              <button
                type="button"
                onClick={() => handleSelectLetter(Math.max(0, selectedIdx - 1))}
                disabled={selectedIdx === 0}
                aria-label="Oldingi harf"
                className="btn-3d-white min-h-[50px] min-w-[50px] rounded-2xl flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onRobotSay(`${current.pronunciation}. ${current.word}!`, 'talking')
                }
                className="btn-3d-accent min-h-[50px] px-5 rounded-2xl font-display font-bold text-base text-[#533500] flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                <span>Tinglash</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleSelectLetter(Math.min(ALPHABET_LETTERS.length - 1, selectedIdx + 1))
                }
                disabled={selectedIdx === ALPHABET_LETTERS.length - 1}
                aria-label="Keyingi harf"
                className="btn-3d-white min-h-[50px] min-w-[50px] rounded-2xl flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Clean 29-Letter Interactive Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5 sm:gap-3">
            {ALPHABET_LETTERS.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.order}
                  type="button"
                  onClick={() => handleSelectLetter(idx)}
                  className={`min-h-[96px] rounded-2xl p-2.5 flex flex-col items-center justify-between border-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2878E8] text-white border-[#1B56B2] shadow-lg scale-[1.03]'
                      : item.isUpdated
                      ? 'bg-[#FFF5F4] text-[#D93829] border-[#FFC7C0] hover:border-[#E03E3E]'
                      : 'bg-white text-[#182848] border-[#DCE8FA] hover:border-[#2878E8]'
                  }`}
                >
                  <div className="w-full flex items-center justify-between text-[11px] font-extrabold opacity-70">
                    <span>{item.order}</span>
                    <span>{item.pronunciation}</span>
                  </div>

                  <div className="font-display text-2xl sm:text-3xl font-bold leading-none">
                    {item.upper === item.lower ? item.upper : `${item.upper} ${item.lower}`}
                  </div>

                  <div className="flex items-center justify-center gap-1 text-[11px] sm:text-xs font-extrabold max-w-full leading-tight">
                    <span className="shrink-0">{item.emoji}</span>
                    <span className="break-words">{item.word}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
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
