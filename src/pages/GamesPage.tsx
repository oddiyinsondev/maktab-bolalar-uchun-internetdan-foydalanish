import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Gamepad2,
  ShieldCheck,
  Sparkles,
  Link2,
  HelpCircle,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
} from 'lucide-react';
import {
  DETECTIVE_QUESTIONS,
  GUESS_PROFESSION_QUESTIONS,
  MATCH_PAIRS,
  ROBOT_PHRASES,
  TRUE_FALSE_QUESTIONS,
} from '../data/curriculum';
import { RobotMood, StudentProgress } from '../types';
import { Illustration } from '../components/Illustration';

type GameId = 'menu' | 'guess' | 'match' | 'truefalse' | 'detective';

interface GamesPageProps {
  progress: StudentProgress;
  onRecordAnswer: (isCorrect: boolean, points: number) => void;
  onCompleteGame: (gameId: string) => void;
  onRobotSay: (text: string, mood?: RobotMood) => void;
}

export const GamesPage: React.FC<GamesPageProps> = ({
  progress,
  onRecordAnswer,
  onCompleteGame,
  onRobotSay,
}) => {
  const [activeGame, setActiveGame] = useState<GameId>('menu');

  const openGame = (id: GameId, welcomeMsg: string) => {
    setActiveGame(id);
    onRobotSay(welcomeMsg, 'happy');
  };

  if (activeGame === 'menu') {
    const games = [
      {
        id: 'guess' as GameId,
        title: '1-o‘yin: Kasbni top!',
        desc: 'Rasm va ta’rifga qarab qaysi kasb ekanini toping (10 ta savol).',
        color: '#2878E8',
        bg: 'from-[#E9F2FF] to-[#FFFFFF]',
        icon: HelpCircle,
        badge: '10 savol',
      },
      {
        id: 'match' as GameId,
        title: '2-o‘yin: Mosini birlashtir!',
        desc: 'Kasb va uning internetdan foydalanish usulini birlashtiring.',
        color: '#7C5CE7',
        bg: 'from-[#F1ECFF] to-[#FFFFFF]',
        icon: Link2,
        badge: '6 juftlik',
      },
      {
        id: 'truefalse' as GameId,
        title: '3-o‘yin: To‘g‘ri yoki noto‘g‘ri?',
        desc: 'Gapni o‘qing va TO‘G‘RI yoki NOTO‘G‘RI tugmasini bosing.',
        color: '#42B883',
        bg: 'from-[#E8FAF2] to-[#FFFFFF]',
        icon: ThumbsUp,
        badge: '8 savol',
      },
      {
        id: 'detective' as GameId,
        title: '4-o‘yin: Internet detektivi',
        desc: 'Turli vaziyatlarda eng xavfsiz qarorni tanlang!',
        color: '#FF8A3D',
        bg: 'from-[#FFF3E8] to-[#FFFFFF]',
        icon: ShieldCheck,
        badge: '5 vaziyat',
      },
    ];

    return (
      <div className="space-y-6 pb-8">
        <div className="card-3d rounded-[2rem] p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-[#7C5CE7] to-[#2878E8] text-white">
          <div className="space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold">
              <Gamepad2 className="w-4 h-4" />
              <span>Har bir to‘g‘ri javob = +10 ball</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">O‘yinlar maydoni</h1>
            <p className="text-white/90 font-semibold text-sm sm:text-base">
              O‘zingizga yoqqan o‘yinni tanlang va bilimingizni sinab ko‘ring!
            </p>
          </div>
          <div className="px-5 py-3 rounded-2xl bg-white/18 border border-white/30 text-center shrink-0">
            <div className="text-xs font-bold uppercase opacity-90">O‘ynalgan o‘yinlar</div>
            <div className="font-display text-2xl font-bold">
              {progress.gamesCompleted.length} / 4
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {games.map((g, idx) => {
            const Icon = g.icon;
            const done = progress.gamesCompleted.includes(g.id);
            return (
              <motion.button
                key={g.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                onClick={() => openGame(g.id, `${g.title} Qani, boshladik!`)}
                className={`card-3d rounded-3xl p-6 text-left bg-gradient-to-br ${g.bg} hover:-translate-y-1 transition-transform cursor-pointer flex flex-col gap-3 min-h-[180px]`}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md"
                    style={{ backgroundColor: g.color }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-slate-700">
                      {g.badge}
                    </span>
                    {done && (
                      <span className="px-2.5 py-1 rounded-full bg-[#42B883]/18 text-[#1D7A51] text-xs font-extrabold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        O‘ynaldi
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="font-display text-2xl font-bold text-[#182848]">{g.title}</h2>
                <p className="text-sm sm:text-base font-semibold text-slate-600">{g.desc}</p>

                <span
                  className="mt-auto inline-flex items-center gap-1 font-extrabold text-sm"
                  style={{ color: g.color }}
                >
                  O‘yinni boshlash →
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-8">
      <button
        type="button"
        onClick={() => setActiveGame('menu')}
        className="btn-3d-white min-h-[48px] px-4 rounded-2xl font-extrabold text-sm text-[#182848] inline-flex items-center gap-2 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Barcha o‘yinlarga qaytish</span>
      </button>

      {activeGame === 'guess' && (
        <GuessProfessionGame
          onRecordAnswer={onRecordAnswer}
          onComplete={() => onCompleteGame('guess')}
          onRobotSay={onRobotSay}
          onBack={() => setActiveGame('menu')}
        />
      )}

      {activeGame === 'match' && (
        <MatchPairsGame
          onRecordAnswer={onRecordAnswer}
          onComplete={() => onCompleteGame('match')}
          onRobotSay={onRobotSay}
          onBack={() => setActiveGame('menu')}
        />
      )}

      {activeGame === 'truefalse' && (
        <TrueFalseGame
          onRecordAnswer={onRecordAnswer}
          onComplete={() => onCompleteGame('truefalse')}
          onRobotSay={onRobotSay}
          onBack={() => setActiveGame('menu')}
        />
      )}

      {activeGame === 'detective' && (
        <DetectiveGame
          onRecordAnswer={onRecordAnswer}
          onComplete={() => onCompleteGame('detective')}
          onRobotSay={onRobotSay}
          onBack={() => setActiveGame('menu')}
        />
      )}
    </div>
  );
};

/* =========================================================
 * O‘YIN 1: KASBNI TOP! (10 questions)
 * ========================================================= */
interface SubGameProps {
  onRecordAnswer: (isCorrect: boolean, points: number) => void;
  onComplete: () => void;
  onRobotSay: (text: string, mood?: RobotMood) => void;
  onBack: () => void;
}

const GuessProfessionGame: React.FC<SubGameProps> = ({
  onRecordAnswer,
  onComplete,
  onRobotSay,
  onBack,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = GUESS_PROFESSION_QUESTIONS[idx];

  const handlePick = (option: string) => {
    if (picked) return;
    setPicked(option);
    const isCorrect = option === q.correctAnswer;

    if (isCorrect) {
      setScore((s) => s + 10);
      onRecordAnswer(true, 10);
      onRobotSay(ROBOT_PHRASES.correct, 'celebrating');
    } else {
      onRecordAnswer(false, 0);
      onRobotSay(ROBOT_PHRASES.wrong, 'encouraging');
    }
  };

  const handleNext = () => {
    if (idx < GUESS_PROFESSION_QUESTIONS.length - 1) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setDone(true);
      onComplete();
      onRobotSay(`Barakalla! Kasbni top o‘yinida ${score} ball to‘plading!`, 'celebrating');
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <GameFinishedCard
        title="Kasbni top!"
        score={score}
        onReplay={handleRestart}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="card-3d rounded-[2rem] p-5 sm:p-7 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-sm font-extrabold">
        <span className="text-[#2878E8]">
          Savol {idx + 1} / {GUESS_PROFESSION_QUESTIONS.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-[#FFC857]/30 text-[#734C00]">
          Ball: {score}
        </span>
      </div>

      <div className="flex flex-col items-center text-center gap-3">
        <Illustration id={q.illustration} className="w-36 h-36" />
        <h2 className="font-display text-2xl font-bold text-[#182848]">Bu qaysi kasb?</h2>
        <p className="text-base sm:text-lg font-bold text-slate-600 bg-[#F4F8FF] px-4 py-3 rounded-2xl border border-[#DCE8FA]">
          {q.clue}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {q.options.map((opt) => {
          const isCorrectOpt = opt === q.correctAnswer;
          const isPicked = picked === opt;
          let cls = 'btn-3d-white text-[#182848] hover:border-[#2878E8]';
          if (picked && isCorrectOpt) {
            cls = 'bg-[#42B883] text-white border-2 border-[#2B8A60] shadow-md';
          } else if (picked && isPicked && !isCorrectOpt) {
            cls = 'bg-[#FF6B6B] text-white border-2 border-[#D64545]';
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => handlePick(opt)}
              className={`min-h-[56px] px-4 rounded-2xl font-display font-bold text-lg transition-all cursor-pointer disabled:cursor-default ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked && (
        <button
          type="button"
          onClick={handleNext}
          className="btn-3d-primary w-full min-h-[54px] rounded-2xl font-display font-bold text-lg text-white cursor-pointer"
        >
          {idx < GUESS_PROFESSION_QUESTIONS.length - 1 ? 'Keyingi savol →' : 'Yakunlash'}
        </button>
      )}
    </div>
  );
};

/* =========================================================
 * O‘YIN 2: MOSINI BIRLASHTIR! (Tap-to-match + Drag & Drop)
 * ========================================================= */
const MatchPairsGame: React.FC<SubGameProps> = ({
  onRecordAnswer,
  onComplete,
  onRobotSay,
  onBack,
}) => {
  const shuffledTargets = useMemo(() => {
    const arr = [...MATCH_PAIRS];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);

  const [selectedProfId, setSelectedProfId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const attemptMatch = (profId: string, targetId: string) => {
    if (matchedIds.includes(profId) || matchedIds.includes(targetId)) return;

    if (profId === targetId) {
      const nextMatched = [...matchedIds, profId];
      setMatchedIds(nextMatched);
      setSelectedProfId(null);
      setWrongPair(null);
      setScore((s) => s + 10);
      onRecordAnswer(true, 10);
      onRobotSay(ROBOT_PHRASES.correct, 'celebrating');

      if (nextMatched.length === MATCH_PAIRS.length) {
        onComplete();
        onRobotSay('Zo‘r! Barcha kasblarni to‘g‘ri birlashtirding!', 'celebrating');
      }
    } else {
      setWrongPair(`${profId}-${targetId}`);
      setSelectedProfId(null);
      onRecordAnswer(false, 0);
      onRobotSay(ROBOT_PHRASES.wrong, 'encouraging');
      setTimeout(() => setWrongPair(null), 800);
    }
  };

  const handleReset = () => {
    setMatchedIds([]);
    setSelectedProfId(null);
    setWrongPair(null);
    setScore(0);
  };

  const allDone = matchedIds.length === MATCH_PAIRS.length;

  if (allDone) {
    return (
      <GameFinishedCard
        title="Mosini birlashtir!"
        score={score}
        onReplay={handleReset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="card-3d rounded-[2rem] p-5 sm:p-7 max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#182848]">
            Mosini birlashtir!
          </h2>
          <p className="text-sm font-bold text-slate-600">
            Avval kasbni tanlang (yoki sudrab olib boring), keyin unga mos internet vazifasini bosing.
          </p>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#FFC857]/30 text-[#734C00] font-extrabold text-sm">
          {matchedIds.length} / {MATCH_PAIRS.length} • {score} ball
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        {/* Left column: Professions */}
        <div className="space-y-2.5">
          <div className="text-xs font-extrabold uppercase text-[#2878E8] pl-1">Kasblar</div>
          {MATCH_PAIRS.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedProfId === pair.id;
            return (
              <div
                key={pair.id}
                draggable={!isMatched}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', pair.id)}
              >
                <button
                  type="button"
                  disabled={isMatched}
                  onClick={() => setSelectedProfId(isSelected ? null : pair.id)}
                  className={`w-full min-h-[64px] px-3 sm:px-4 py-2 rounded-2xl border-2 font-extrabold text-xs sm:text-base text-left flex items-center justify-between gap-2 transition-all cursor-pointer disabled:cursor-default ${
                    isMatched
                      ? 'bg-[#42B883]/16 border-[#42B883] text-[#115939]'
                      : isSelected
                      ? 'bg-[#2878E8] border-[#1B56B2] text-white shadow-md scale-[1.02]'
                      : 'bg-white border-[#DCE8FA] text-[#182848] hover:border-[#2878E8]'
                  }`}
                >
                  <span className="leading-snug break-words">{pair.profession}</span>
                  {isMatched && <CheckCircle2 className="w-5 h-5 text-[#42B883] shrink-0" />}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right column: Internet uses */}
        <div className="space-y-2.5">
          <div className="text-xs font-extrabold uppercase text-[#7C5CE7] pl-1">
            Internetdan foydalanishi
          </div>
          {shuffledTargets.map((target) => {
            const isMatched = matchedIds.includes(target.id);
            const isWrongFlash = wrongPair?.endsWith(`-${target.id}`);
            return (
              <button
                key={target.id}
                type="button"
                disabled={isMatched}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const draggedProfId = e.dataTransfer.getData('text/plain');
                  if (draggedProfId) {
                    attemptMatch(draggedProfId, target.id);
                  }
                }}
                onClick={() => {
                  if (selectedProfId) {
                    attemptMatch(selectedProfId, target.id);
                  }
                }}
                className={`w-full min-h-[64px] px-3 sm:px-4 py-2 rounded-2xl border-2 font-extrabold text-xs sm:text-base text-left flex items-center justify-between gap-2 transition-all cursor-pointer disabled:cursor-default ${
                  isMatched
                    ? 'bg-[#42B883]/16 border-[#42B883] text-[#115939]'
                    : isWrongFlash
                    ? 'bg-[#FF6B6B]/20 border-[#FF6B6B] text-[#8F1D1D]'
                    : selectedProfId
                    ? 'bg-[#F4F8FF] border-dashed border-[#7C5CE7] text-[#182848] hover:bg-[#7C5CE7]/12'
                    : 'bg-[#F4F8FF] border-[#DCE8FA] text-[#182848]'
                }`}
              >
                <span className="leading-snug break-words">{target.internetUse}</span>
                {isMatched && <CheckCircle2 className="w-5 h-5 text-[#42B883] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
 * O‘YIN 3: TO‘G‘RI YOKI NOTO‘G‘RI?
 * ========================================================= */
const TrueFalseGame: React.FC<SubGameProps> = ({
  onRecordAnswer,
  onComplete,
  onRobotSay,
  onBack,
}) => {
  const [idx, setIdx] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = TRUE_FALSE_QUESTIONS[idx];

  const handleAnswer = (choice: boolean) => {
    if (answered !== null) return;
    setAnswered(choice);
    const isCorrect = choice === q.isTrue;
    if (isCorrect) {
      setScore((s) => s + 10);
      onRecordAnswer(true, 10);
      onRobotSay(`${ROBOT_PHRASES.correct} ${q.explanation}`, 'celebrating');
    } else {
      onRecordAnswer(false, 0);
      onRobotSay(`${ROBOT_PHRASES.wrong} ${q.explanation}`, 'encouraging');
    }
  };

  const handleNext = () => {
    if (idx < TRUE_FALSE_QUESTIONS.length - 1) {
      setIdx((i) => i + 1);
      setAnswered(null);
    } else {
      setDone(true);
      onComplete();
      onRobotSay(`Ajoyib! To‘g‘ri yoki noto‘g‘ri o‘yinini tugatding!`, 'celebrating');
    }
  };

  if (done) {
    return (
      <GameFinishedCard
        title="To‘g‘ri yoki noto‘g‘ri?"
        score={score}
        onReplay={() => {
          setIdx(0);
          setAnswered(null);
          setScore(0);
          setDone(false);
        }}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="card-3d rounded-[2rem] p-5 sm:p-7 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-sm font-extrabold">
        <span className="text-[#42B883]">
          Savol {idx + 1} / {TRUE_FALSE_QUESTIONS.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-[#FFC857]/30 text-[#734C00]">
          Ball: {score}
        </span>
      </div>

      <div className="flex flex-col items-center text-center gap-3">
        <Illustration id={q.illustration} className="w-32 h-32" />
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#182848] leading-snug">
          {q.statement}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <button
          type="button"
          disabled={answered !== null}
          onClick={() => handleAnswer(true)}
          className={`min-h-[64px] rounded-2xl font-display font-bold text-lg sm:text-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-default ${
            answered !== null && q.isTrue
              ? 'bg-[#42B883] text-white ring-4 ring-[#42B883]/30'
              : answered === true && !q.isTrue
              ? 'bg-[#FF6B6B] text-white'
              : 'btn-3d-success text-white'
          }`}
        >
          <ThumbsUp className="w-6 h-6" />
          <span>TO‘G‘RI</span>
        </button>

        <button
          type="button"
          disabled={answered !== null}
          onClick={() => handleAnswer(false)}
          className={`min-h-[64px] rounded-2xl font-display font-bold text-lg sm:text-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-default ${
            answered !== null && !q.isTrue
              ? 'bg-[#42B883] text-white ring-4 ring-[#42B883]/30'
              : answered === false && q.isTrue
              ? 'bg-[#FF6B6B] text-white'
              : 'bg-gradient-to-b from-[#FF7B7B] to-[#EE5253] text-white shadow-[0_5px_0_0_#C0392B]'
          }`}
        >
          <ThumbsDown className="w-6 h-6" />
          <span>NOTO‘G‘RI</span>
        </button>
      </div>

      {answered !== null && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="rounded-2xl p-4 bg-[#F4F8FF] border-2 border-[#2878E8]/20 font-bold text-[#182848]">
            {q.explanation}
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="btn-3d-primary w-full min-h-[54px] rounded-2xl font-display font-bold text-lg text-white cursor-pointer"
          >
            {idx < TRUE_FALSE_QUESTIONS.length - 1 ? 'Keyingi savol →' : 'Yakunlash'}
          </button>
        </motion.div>
      )}
    </div>
  );
};

/* =========================================================
 * O‘YIN 4: INTERNET DETEKTIVI
 * ========================================================= */
const DetectiveGame: React.FC<SubGameProps> = ({
  onRecordAnswer,
  onComplete,
  onRobotSay,
  onBack,
}) => {
  const [idx, setIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = DETECTIVE_QUESTIONS[idx];

  const handleSelect = (optIdx: number) => {
    if (selectedOptIdx !== null) return;
    setSelectedOptIdx(optIdx);
    const chosen = q.options[optIdx];
    if (chosen.isSafe) {
      setScore((s) => s + 10);
      onRecordAnswer(true, 10);
      onRobotSay(`${ROBOT_PHRASES.correct} ${chosen.feedback}`, 'celebrating');
    } else {
      onRecordAnswer(false, 0);
      onRobotSay(`${ROBOT_PHRASES.wrong} ${chosen.feedback}`, 'encouraging');
    }
  };

  const handleNext = () => {
    if (idx < DETECTIVE_QUESTIONS.length - 1) {
      setIdx((i) => i + 1);
      setSelectedOptIdx(null);
    } else {
      setDone(true);
      onComplete();
      onRobotSay('Barakalla! Sen haqiqiy xavfsizlik detektivisan!', 'celebrating');
    }
  };

  if (done) {
    return (
      <GameFinishedCard
        title="Internet detektivi"
        score={score}
        onReplay={() => {
          setIdx(0);
          setSelectedOptIdx(null);
          setScore(0);
          setDone(false);
        }}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="card-3d rounded-[2rem] p-5 sm:p-7 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-sm font-extrabold">
        <span className="text-[#FF8A3D]">
          Vaziyat {idx + 1} / {DETECTIVE_QUESTIONS.length}
        </span>
        <span className="px-3 py-1 rounded-full bg-[#FFC857]/30 text-[#734C00]">
          Ball: {score}
        </span>
      </div>

      <div className="flex flex-col items-center text-center gap-3">
        <Illustration id={q.illustration} className="w-32 h-32" />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF8A3D]/15 text-[#C2530A] text-xs font-extrabold">
          <ShieldCheck className="w-4 h-4" />
          <span>Xavfsiz qarorni tanla</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-[#182848] leading-snug">
          {q.situation}
        </h2>
      </div>

      <div className="space-y-3">
        {q.options.map((opt, optIdx) => {
          const picked = selectedOptIdx === optIdx;
          let cls = 'bg-[#F4F8FF] border-[#DCE8FA] text-[#182848] hover:border-[#FF8A3D]';
          if (selectedOptIdx !== null && opt.isSafe) {
            cls = 'bg-[#42B883]/18 border-[#42B883] text-[#115939]';
          } else if (selectedOptIdx !== null && picked && !opt.isSafe) {
            cls = 'bg-[#FF6B6B]/16 border-[#FF6B6B] text-[#8F1D1D]';
          }

          return (
            <button
              key={opt.text}
              type="button"
              disabled={selectedOptIdx !== null}
              onClick={() => handleSelect(optIdx)}
              className={`w-full min-h-[56px] p-4 rounded-2xl border-2 text-left font-bold text-base flex items-center justify-between gap-3 transition-all cursor-pointer disabled:cursor-default ${cls}`}
            >
              <span>{opt.text}</span>
              {selectedOptIdx !== null && opt.isSafe && (
                <CheckCircle2 className="w-6 h-6 text-[#42B883] shrink-0" />
              )}
              {selectedOptIdx !== null && picked && !opt.isSafe && (
                <XCircle className="w-6 h-6 text-[#FF6B6B] shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {selectedOptIdx !== null && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <div
            className={`rounded-2xl p-4 border-2 font-bold ${
              q.options[selectedOptIdx].isSafe
                ? 'bg-[#42B883]/14 border-[#42B883]/40 text-[#115939]'
                : 'bg-[#FFC857]/22 border-[#FFC857] text-[#694800]'
            }`}
          >
            {q.options[selectedOptIdx].feedback}
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="btn-3d-primary w-full min-h-[54px] rounded-2xl font-display font-bold text-lg text-white cursor-pointer"
          >
            {idx < DETECTIVE_QUESTIONS.length - 1 ? 'Keyingi vaziyat →' : 'Yakunlash'}
          </button>
        </motion.div>
      )}
    </div>
  );
};

/* =========================================================
 * Shared Game Finished Card
 * ========================================================= */
const GameFinishedCard: React.FC<{
  title: string;
  score: number;
  onReplay: () => void;
  onBack: () => void;
}> = ({ title, score, onReplay, onBack }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="card-3d rounded-[2rem] p-6 sm:p-8 max-w-lg mx-auto text-center space-y-5"
  >
    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FFE18C] to-[#FFC857] mx-auto flex items-center justify-center shadow-lg">
      <Sparkles className="w-10 h-10 text-white" />
    </div>
    <h2 className="font-display text-3xl font-bold text-[#182848]">{title}</h2>
    <p className="text-lg font-bold text-[#42B883]">
      Barakalla! Ushbu o‘yinda +{score} ball to‘plading!
    </p>
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        type="button"
        onClick={onReplay}
        className="btn-3d-white flex-1 min-h-[52px] rounded-2xl font-display font-bold text-base text-[#182848] flex items-center justify-center gap-2 cursor-pointer"
      >
        <RotateCcw className="w-5 h-5" />
        <span>Yana o‘ynash</span>
      </button>
      <button
        type="button"
        onClick={onBack}
        className="btn-3d-primary flex-1 min-h-[52px] rounded-2xl font-display font-bold text-base text-white cursor-pointer"
      >
        Boshqa o‘yinlar
      </button>
    </div>
  </motion.div>
);
