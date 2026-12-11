import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Lightbulb,
  User,
  Play,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { getShuffledTestQuestions, LESSON_MODULES, ROBOT_PHRASES } from '../data/curriculum';
import { RobotMood, ShuffledTestQuestion, StudentProgress } from '../types';
import { sendTestResultToTelegram } from '../utils/telegram';

interface TestPageProps {
  progress: StudentProgress;
  onRecordAnswer: (isCorrect: boolean, points: number) => void;
  onFinishTest: (correctCount: number, totalCount: number) => void;
  onResetProgress: () => void;
  onRobotSay: (text: string, mood?: RobotMood) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C'];
const NAME_STORAGE_KEY = 'smart_class_student_name';

export const TestPage: React.FC<TestPageProps> = ({
  progress,
  onRecordAnswer,
  onFinishTest,
  onResetProgress,
  onRobotSay,
}) => {
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return window.localStorage.getItem(NAME_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [nameError, setNameError] = useState('');
  const [started, setStarted] = useState(false);

  const [questions, setQuestions] = useState<ShuffledTestQuestion[]>(() =>
    getShuffledTestQuestions()
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const [sendStatus, setSendStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sendError, setSendError] = useState('');

  const currentQuestion = questions[currentIdx];
  const progressPercent = Math.round(((currentIdx + (checked ? 1 : 0)) / questions.length) * 100);

  const handleStartTest = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = studentName.trim();
    if (!trimmed) {
      setNameError('Iltimos, avval ismingizni yozing!');
      onRobotSay('Testni boshlashdan oldin ismingni yoz!', 'encouraging');
      return;
    }

    try {
      window.localStorage.setItem(NAME_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage failure
    }

    setStudentName(trimmed);
    setNameError('');
    setQuestions(getShuffledTestQuestions());
    setCurrentIdx(0);
    setSelectedIdx(null);
    setChecked(false);
    setScore(0);
    setCorrectCount(0);
    setFinished(false);
    setSendStatus('idle');
    setSendError('');
    setStarted(true);
    onRobotSay(`Omad, ${trimmed}! Savollarga diqqat bilan javob ber!`, 'happy');
  };

  const triggerTelegramSend = async (
    finalCorrect: number,
    finalScore: number,
    finalTotalPoints: number
  ) => {
    setSendStatus('sending');
    setSendError('');
    const result = await sendTestResultToTelegram({
      studentName: studentName.trim() || 'O‘quvchi',
      correctCount: finalCorrect,
      wrongCount: questions.length - finalCorrect,
      totalQuestions: questions.length,
      testScore: finalScore,
      totalPoints: finalTotalPoints,
    });

    if (result.ok) {
      setSendStatus('sent');
    } else {
      setSendStatus('error');
      setSendError(result.error || 'Yuborib bo‘lmadi');
    }
  };

  const handleCheck = () => {
    if (selectedIdx === null || checked) return;
    setChecked(true);
    const isCorrect = selectedIdx === currentQuestion.correctIndex;

    if (isCorrect) {
      setScore((s) => s + 10);
      setCorrectCount((c) => c + 1);
      onRecordAnswer(true, 10);
      onRobotSay(ROBOT_PHRASES.correct, 'celebrating');
    } else {
      onRecordAnswer(false, 0);
      onRobotSay(ROBOT_PHRASES.wrong, 'encouraging');
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
      setChecked(false);
    } else {
      setFinished(true);
      onFinishTest(correctCount, questions.length);
      onRobotSay(ROBOT_PHRASES.testFinish, 'celebrating');
      void triggerTelegramSend(correctCount, score, progress.totalPoints);
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setFinished(false);
    setCurrentIdx(0);
    setSelectedIdx(null);
    setChecked(false);
    setScore(0);
    setCorrectCount(0);
    setSendStatus('idle');
    setSendError('');
    onRobotSay('Testni qayta topshirish uchun ismingni tekshir!', 'happy');
  };

  /* 1. Name Prompt Screen Before Starting Test */
  if (!started) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-3d rounded-[2rem] p-6 sm:p-8 max-w-lg mx-auto space-y-5 text-center"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#3D8DF5] to-[#2878E8] mx-auto flex items-center justify-center shadow-md text-white">
          <User className="w-10 h-10" />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#182848]">
            Ismingizni yozing
          </h1>
          <p className="text-sm sm:text-base font-bold text-slate-600">
            Test natijangiz o‘qituvchining Telegram kanaliga yuboriladi!
          </p>
        </div>

        <form onSubmit={handleStartTest} className="space-y-3 text-left">
          <label htmlFor="student-name" className="block text-sm font-extrabold text-[#182848]">
            O‘quvchining ismi va familiyasi
          </label>
          <input
            id="student-name"
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              if (nameError) setNameError('');
            }}
            placeholder="Masalan: Ali Valiyev"
            maxLength={50}
            className="w-full min-h-[56px] px-4 rounded-2xl bg-[#F4F8FF] border-2 border-[#DCE8FA] focus:border-[#2878E8] focus:outline-none font-bold text-lg text-[#182848]"
          />

          {nameError && (
            <p className="text-sm font-extrabold text-[#D64545]">{nameError}</p>
          )}

          <button
            type="submit"
            className="btn-3d-primary w-full min-h-[56px] rounded-2xl font-display font-bold text-lg text-white flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>Testni boshlash</span>
          </button>
        </form>
      </motion.div>
    );
  }

  /* 2. Final Results & Telegram Send Status Screen */
  if (finished) {
    const wrongCount = questions.length - correctCount;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-3d rounded-[2rem] p-6 sm:p-8 text-center space-y-5 max-w-xl mx-auto"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#FFE18C] to-[#FFC857] mx-auto flex items-center justify-center shadow-md">
          <Trophy className="w-10 h-10 text-white" />
        </div>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2878E8]/12 text-[#2878E8] text-sm font-extrabold">
            <User className="w-4 h-4" />
            <span>{studentName}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#182848]">
            {ROBOT_PHRASES.testFinish}
          </h1>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-2xl bg-[#F4F8FF] p-3 border border-[#DCE8FA]">
            <div className="text-xs font-extrabold text-[#2878E8]">Test bali</div>
            <div className="font-display text-2xl font-bold text-[#182848]">{score}</div>
          </div>
          <div className="rounded-2xl bg-[#42B883]/12 p-3 border border-[#42B883]/30">
            <div className="text-xs font-extrabold text-[#1F8256]">To‘g‘ri</div>
            <div className="font-display text-2xl font-bold text-[#1F8256]">{correctCount} ta</div>
          </div>
          <div className="rounded-2xl bg-[#FF6B6B]/12 p-3 border border-[#FF6B6B]/30">
            <div className="text-xs font-extrabold text-[#D64545]">Xato</div>
            <div className="font-display text-2xl font-bold text-[#D64545]">{wrongCount} ta</div>
          </div>
          <div className="rounded-2xl bg-[#7C5CE7]/12 p-3 border border-[#7C5CE7]/30">
            <div className="text-xs font-extrabold text-[#5E3FD6]">Modullar</div>
            <div className="font-display text-2xl font-bold text-[#5E3FD6]">
              {progress.completedModules.length}/{LESSON_MODULES.length}
            </div>
          </div>
        </div>

        {/* Telegram Delivery Status */}
        <div
          className={`rounded-2xl p-3.5 border-2 flex flex-wrap items-center justify-center gap-2 text-sm font-extrabold ${
            sendStatus === 'sent'
              ? 'bg-[#42B883]/14 border-[#42B883]/40 text-[#115939]'
              : sendStatus === 'error'
              ? 'bg-[#FF6B6B]/14 border-[#FF6B6B]/40 text-[#8F1D1D]'
              : 'bg-[#F4F8FF] border-[#DCE8FA] text-[#2878E8]'
          }`}
        >
          {sendStatus === 'sending' && (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Natija Telegram kanalga yuborilmoqda...</span>
            </>
          )}
          {sendStatus === 'sent' && (
            <>
              <Send className="w-5 h-5" />
              <span>Natija Telegram kanalga yuborildi!</span>
            </>
          )}
          {sendStatus === 'error' && (
            <>
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>Yuborishda xatolik: {sendError}</span>
              <button
                type="button"
                onClick={() =>
                  void triggerTelegramSend(correctCount, score, progress.totalPoints)
                }
                className="ml-2 px-3 py-1.5 rounded-xl bg-white text-[#8F1D1D] border border-[#FF6B6B]/40 text-xs font-extrabold cursor-pointer"
              >
                Qayta yuborish
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={handleRestart}
            className="btn-3d-primary flex-1 min-h-[52px] rounded-2xl font-display font-bold text-lg text-white flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Qayta ishlash</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onResetProgress();
              handleRestart();
            }}
            className="btn-3d-white flex-1 min-h-[52px] rounded-2xl font-display font-bold text-base text-slate-600 cursor-pointer"
          >
            Hammasini nolga tushirish
          </button>
        </div>
      </motion.div>
    );
  }

  /* 3. Active Test Questions */
  const isAnswerCorrect = checked && selectedIdx === currentQuestion.correctIndex;

  return (
    <div className="max-w-xl mx-auto space-y-4 pb-6">
      {/* Simple Progress Bar */}
      <div className="card-3d rounded-3xl p-4 space-y-2">
        <div className="flex items-center justify-between text-sm font-extrabold gap-2">
          <span className="text-[#2878E8] shrink-0">
            Savol {currentIdx + 1} / {questions.length}
          </span>
          <span className="text-slate-600 min-w-0 truncate">👤 {studentName}</span>
          <span className="px-3 py-1 rounded-full bg-[#FFC857]/30 text-[#734C00] shrink-0">
            Ball: {score}
          </span>
        </div>

        <div className="w-full h-3.5 rounded-full bg-[#E5EEFF] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#2878E8] to-[#42B883]"
            animate={{ width: `${Math.max(progressPercent, 8)}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        className="card-3d rounded-[2rem] p-5 sm:p-6 space-y-4"
      >
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#182848] leading-snug">
          {currentIdx + 1}. {currentQuestion.question}
        </h1>

        <div className="space-y-2.5">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedIdx === idx;
            const isRightOption = idx === currentQuestion.correctIndex;

            let cardStyle = 'bg-[#F4F8FF] border-[#DCE8FA] text-[#182848] hover:border-[#2878E8]';
            if (!checked && isSelected) {
              cardStyle = 'bg-[#2878E8]/12 border-[#2878E8] text-[#124594]';
            } else if (checked && isRightOption) {
              cardStyle = 'bg-[#42B883]/18 border-[#42B883] text-[#115939]';
            } else if (checked && isSelected && !isRightOption) {
              cardStyle = 'bg-[#FF6B6B]/14 border-[#FF6B6B] text-[#8F1D1D]';
            }

            return (
              <button
                key={option}
                type="button"
                disabled={checked}
                onClick={() => setSelectedIdx(idx)}
                className={`w-full min-h-[54px] p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 ${
                      checked && isRightOption
                        ? 'bg-[#42B883] text-white'
                        : checked && isSelected && !isRightOption
                        ? 'bg-[#FF6B6B] text-white'
                        : isSelected
                        ? 'bg-[#2878E8] text-white'
                        : 'bg-white text-[#2878E8]'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="font-bold text-base">{option}</span>
                </div>

                {checked && isRightOption && <CheckCircle2 className="w-5 h-5 text-[#42B883] shrink-0" />}
                {checked && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-[#FF6B6B] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {checked && (
          <div
            className={`rounded-2xl p-3.5 border-2 flex items-center gap-2.5 text-sm font-bold ${
              isAnswerCorrect
                ? 'bg-[#42B883]/14 border-[#42B883]/40 text-[#115939]'
                : 'bg-[#FFC857]/20 border-[#FFC857] text-[#694800]'
            }`}
          >
            {isAnswerCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-[#2D9969] shrink-0" />
            ) : (
              <Lightbulb className="w-5 h-5 text-[#D68B00] shrink-0" />
            )}
            <span>
              {isAnswerCorrect ? 'Barakalla! +10 ball!' : `Maslahat: ${currentQuestion.hint}`}
            </span>
          </div>
        )}

        {!checked ? (
          <button
            type="button"
            disabled={selectedIdx === null}
            onClick={handleCheck}
            className="btn-3d-primary w-full min-h-[54px] rounded-2xl font-display font-bold text-lg text-white disabled:opacity-45 cursor-pointer"
          >
            Tekshirish
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="btn-3d-success w-full min-h-[54px] rounded-2xl font-display font-bold text-lg text-white flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{currentIdx < questions.length - 1 ? 'Keyingi' : 'Natijani ko‘rish'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </motion.div>
    </div>
  );
};
