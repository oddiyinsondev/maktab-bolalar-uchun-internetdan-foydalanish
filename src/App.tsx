import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageId, RobotMood, StudentProgress } from './types';
import { ROBOT_PHRASES } from './data/curriculum';
import { loadProgress, resetProgressStorage, saveProgress } from './utils/storage';
import { speakText, stopSpeaking } from './utils/speech';
import { Navbar } from './components/Navbar';
import { RobotAvatar } from './components/AssistantTeacher';
import { HomePage } from './pages/HomePage';
import { AlphabetPage } from './pages/AlphabetPage';
import { LessonsPage } from './pages/LessonsPage';
import { GamesPage } from './pages/GamesPage';
import { TestPage } from './pages/TestPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [robotMessage, setRobotMessage] = useState<string>(ROBOT_PHRASES.welcome);
  const [robotMood, setRobotMood] = useState<RobotMood>('happy');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleRobotSay = useCallback(
    (text: string, mood: RobotMood = 'talking') => {
      setRobotMessage(text);
      setRobotMood(mood);
      speakText(
        text,
        voiceEnabled,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    },
    [voiceEnabled]
  );

  const handleToggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeaking();
        setIsSpeaking(false);
      } else {
        speakText(
          robotMessage,
          true,
          () => setIsSpeaking(true),
          () => setIsSpeaking(false)
        );
      }
      return next;
    });
  }, [robotMessage]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (page === 'home') {
      handleRobotSay(ROBOT_PHRASES.welcome, 'happy');
    } else if (page === 'alphabet') {
      handleRobotSay(ROBOT_PHRASES.alphabetStart, 'happy');
    } else if (page === 'lessons') {
      handleRobotSay(ROBOT_PHRASES.lessonStart, 'talking');
    } else if (page === 'games') {
      handleRobotSay(ROBOT_PHRASES.gamesWelcome, 'happy');
    } else if (page === 'test') {
      handleRobotSay('Testga tayyormisan? Omad!', 'happy');
    }
  };

  const handleCompleteModule = (moduleId: number) => {
    setProgress((prev) => {
      if (prev.completedModules.includes(moduleId)) return prev;
      return {
        ...prev,
        completedModules: [...prev.completedModules, moduleId],
        totalPoints: prev.totalPoints + 20,
      };
    });
  };

  const handleRecordAnswer = (isCorrect: boolean, points: number) => {
    setProgress((prev) => ({
      ...prev,
      totalPoints: prev.totalPoints + points,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      wrongAnswers: prev.wrongAnswers + (isCorrect ? 0 : 1),
    }));
  };

  const handleCompleteGame = (gameId: string) => {
    setProgress((prev) => {
      if (prev.gamesCompleted.includes(gameId)) return prev;
      return {
        ...prev,
        gamesCompleted: [...prev.gamesCompleted, gameId],
      };
    });
  };

  const handleFinishTest = (correctCount: number, totalCount: number) => {
    setProgress((prev) => ({
      ...prev,
      lastTestCorrect: correctCount,
      lastTestTotal: totalCount,
    }));
  };

  const handleResetProgress = () => {
    const fresh = resetProgressStorage();
    setProgress(fresh);
    handleRobotSay('Ballar yangilandi! Yana o‘rganamiz!', 'happy');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FF] text-[#182848] overflow-x-hidden">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        totalPoints={progress.totalPoints}
        voiceEnabled={voiceEnabled}
        onToggleVoice={handleToggleVoice}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 pt-4 pb-24 md:pb-8 space-y-4">
        {/* Compact Friendly Assistant Teacher Strip on inner pages */}
        {currentPage !== 'home' && (
          <div className="bg-white rounded-2xl border-2 border-[#DCE8FA] px-3 py-2 flex items-center gap-3 shadow-sm">
            <RobotAvatar mood={robotMood} size="sm" isSpeaking={isSpeaking} />
            <p className="text-sm sm:text-base font-bold text-[#182848] leading-snug flex-1">
              {robotMessage}
            </p>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {currentPage === 'home' && (
              <HomePage
                progress={progress}
                onNavigate={handleNavigate}
                onSpeakWelcome={() => handleRobotSay(ROBOT_PHRASES.welcome, 'happy')}
                onResetProgress={handleResetProgress}
                isSpeaking={isSpeaking}
              />
            )}

            {currentPage === 'alphabet' && (
              <AlphabetPage
                onRobotSay={handleRobotSay}
                onRecordAnswer={handleRecordAnswer}
              />
            )}

            {currentPage === 'lessons' && (
              <LessonsPage
                progress={progress}
                onCompleteModule={handleCompleteModule}
                onNavigate={handleNavigate}
                onRobotSay={handleRobotSay}
              />
            )}

            {currentPage === 'games' && (
              <GamesPage
                progress={progress}
                onRecordAnswer={handleRecordAnswer}
                onCompleteGame={handleCompleteGame}
                onRobotSay={handleRobotSay}
              />
            )}

            {currentPage === 'test' && (
              <TestPage
                progress={progress}
                onRecordAnswer={handleRecordAnswer}
                onFinishTest={handleFinishTest}
                onResetProgress={handleResetProgress}
                onRobotSay={handleRobotSay}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
