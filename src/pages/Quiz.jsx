import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Star, BookOpen, BrainCircuit } from 'lucide-react';
import { LESSONS_DATA } from '@/config/lessons';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/config/firebase';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/use-toast';
import { sendTelegramNotification } from '@/config/telegram';

const Quiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, userData, setUserData } = useAuth();
  const { toast } = useToast();

  const lesson = LESSONS_DATA.find(l => l.id === parseInt(id));
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = lesson.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / lesson.questions.length) * 100;
  
  const PASS_PERCENTAGE = 70;

  const handleAnswer = (optionIndex) => {
    if (isAnswered) return;

    setSelectedAnswer(optionIndex);
    setIsAnswered(true);

    if (optionIndex === currentQuestion.correct) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex < lesson.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsAnswered(false);
        setSelectedAnswer(null);
      } else {
        setShowResults(true);
      }
    }, 1500);
  };

  const handleFinishQuiz = async () => {
    const finalScore = (score / lesson.questions.length) * 100;
    
    if (finalScore >= PASS_PERCENTAGE) {
      const pointsEarned = 10;
      const newTotalPoints = (userData.points || 0) + pointsEarned;
      const newStreak = (userData.streak || 0) + 1;

      await updateDoc(doc(db, 'users', currentUser.uid), {
        completedLessons: arrayUnion(lesson.id),
        points: newTotalPoints,
        streak: newStreak,
        lastActivity: new Date().toISOString(),
      });
      
      setUserData(prev => ({ ...prev, points: newTotalPoints, streak: newStreak, completedLessons: [...(prev.completedLessons || []), lesson.id]}));
      
      toast({
        title: "¡Felicidades! Lección completada 🎉",
        description: `Has ganado ${pointsEarned} puntos.`,
        className: 'bg-[#6FCF97] text-white'
      });
      
      await sendTelegramNotification(userData.firstName, newStreak, newTotalPoints);
      
      if (lesson.id === LESSONS_DATA.length) {
          navigate('/survey');
      } else {
          navigate('/dashboard');
      }

    } else {
      toast({
        title: "¡Casi lo logras! 😥",
        description: "Necesitas repasar y volver a intentarlo. ¡No te rindas!",
        variant: "destructive",
      });
      navigate(`/lesson/${lesson.id}`);
    }
  };
  
  if (showResults) {
    const finalScore = (score / lesson.questions.length) * 100;
    const passed = finalScore >= PASS_PERCENTAGE;

    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#F8EEDD]">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl p-8 shadow-lg text-center w-full max-w-md">
          <h2 className="text-3xl font-bold mb-4 text-[#243B55]">{passed ? "¡Felicidades!" : "¡Sigue Intentando!"}</h2>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.2, type: "spring" } }} className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6 ${passed ? 'bg-[#6FCF97]' : 'bg-[#E94B3C]'}`}>
            {passed ? <Star className="w-12 h-12 text-white" /> : <X className="w-12 h-12 text-white" />}
          </motion.div>
          <p className="text-xl mb-2 text-gray-600">Tu puntaje:</p>
          <p className="text-6xl font-bold mb-6" style={{color: passed ? '#6FCF97' : '#E94B3C'}}>{finalScore.toFixed(0)}%</p>
          <p className="mb-8 text-gray-600">{passed ? `¡Excelente! Has superado la lección y ganado 10 puntos.` : `Necesitas un ${PASS_PERCENTAGE}% para aprobar. ¡Tú puedes!`}</p>
          <Button onClick={handleFinishQuiz} className="w-full bg-[#243B55] text-white font-semibold py-4 rounded-lg text-lg hover:bg-opacity-90">
            {passed ? "Continuar" : "Volver a la Lección"}
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-[#F8EEDD] text-[#1A1A1A]">
      <div className="w-full max-w-4xl mt-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-[#243B55]">{lesson.title}</h1>
          <span className="font-semibold text-gray-600">{currentQuestionIndex + 1} / {lesson.questions.length}</span>
        </div>
        <Progress value={progress} className="w-full mb-8 h-3 bg-[#A7D3F3] [&>*]:bg-[#243B55]" />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
          >
            <div className="flex items-center gap-3 mb-6">
              {currentQuestion.type === 'theory' ? <BookOpen className="w-6 h-6 text-[#FF8C42]"/> : <BrainCircuit className="w-6 h-6 text-[#FF8C42]"/>}
              <p className="text-xl font-bold text-[#243B55]">{currentQuestion.question}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => {
                const isCorrect = index === currentQuestion.correct;
                const isSelected = index === selectedAnswer;
                const getButtonClass = () => {
                  if (!isAnswered) return 'bg-gray-100 hover:bg-[#A7D3F3]/50 border-gray-200';
                  if (isCorrect) return 'bg-[#6FCF97] text-white border-[#6FCF97]';
                  if (isSelected && !isCorrect) return 'bg-[#E94B3C] text-white border-[#E94B3C]';
                  return 'bg-gray-100 border-gray-200 opacity-70';
                }

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={isAnswered}
                    className={`p-4 rounded-lg text-left transition-all duration-300 border-2 w-full ${getButtonClass()}`}
                    whileHover={{ scale: isAnswered ? 1 : 1.02 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{option}</span>
                      {isAnswered && isSelected && isCorrect && <Check className="w-6 h-6"/>}
                      {isAnswered && isSelected && !isCorrect && <X className="w-6 h-6"/>}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Quiz;