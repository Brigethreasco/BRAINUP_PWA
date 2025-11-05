import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Trophy, Star, Lock, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { LESSONS_DATA } from '@/config/lessons';

const Dashboard = () => {
  const { userData } = useAuth();
  const navigate = useNavigate();

  const handleLessonClick = (lessonId) => {
    navigate(`/lesson/${lessonId}`);
  };

  const isLessonUnlocked = (lessonId) => {
    if (lessonId === 1) return true;
    const previousLesson = lessonId - 1;
    const completedLessons = userData?.completedLessons || [];
    return completedLessons.includes(previousLesson);
  };

  const isLessonCompleted = (lessonId) => {
    return userData?.completedLessons?.includes(lessonId);
  };

  const groupedLessons = LESSONS_DATA.reduce((acc, lesson) => {
    if (!acc[lesson.unit]) {
      acc[lesson.unit] = [];
    }
    acc[lesson.unit].push(lesson);
    return acc;
  }, {});

  const unitTitles = {
    1: "🧮 Unidad 1: Derivada de Funciones",
    2: "📈 Unidad 2: Aplicación de las Derivadas",
    3: "∫ Unidad 3: Integrales",
    4: "📏 Unidad 4: Aplicaciones de las Integrales"
  };

  return (
    <div className="min-h-screen bg-[#F8EEDD] text-[#1A1A1A] p-4 sm:p-6 lg:p-8">
      <Helmet>
        <title>Lecciones - BrainUp</title>
        <meta name="description" content="Tu panel de aprendizaje en BrainUp. Accede a lecciones de Cálculo y sigue tu progreso." />
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-[#243B55] mb-2">
            ¡Hola, {userData?.firstName}! 👋
          </h1>
          <p className="text-lg text-gray-600">Continúa tu camino hacia el dominio del Cálculo.</p>
        </motion.div>

        {Object.entries(groupedLessons).map(([unit, lessons]) => (
          <motion.div
            key={unit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h2 className="text-3xl font-bold text-[#243B55] mb-6 border-l-4 border-[#FF8C42] pl-4">{unitTitles[unit]}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {lessons.map((lesson) => {
                const unlocked = isLessonUnlocked(lesson.id);
                const completed = isLessonCompleted(lesson.id);

                return (
                  <motion.div
                    key={lesson.id}
                    whileHover={unlocked ? { scale: 1.03, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" } : {}}
                    className={`bg-white rounded-xl p-6 shadow-md border-t-4 ${
                      completed ? 'border-[#6FCF97]' : unlocked ? 'border-[#A7D3F3]' : 'border-gray-300'
                    } ${!unlocked ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                    onClick={() => unlocked && handleLessonClick(lesson.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-[#243B55] mb-2">{lesson.title}</h3>
                        <p className="text-sm text-gray-500 line-clamp-2">{lesson.description}</p>
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        {completed ? (
                          <CheckCircle className="w-8 h-8 text-[#6FCF97]" />
                        ) : !unlocked ? (
                          <Lock className="w-8 h-8 text-gray-400" />
                        ) : (
                          <Trophy className="w-8 h-8 text-[#FFD54F]" />
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#FFD54F]" />
                        {lesson.questions.length} preguntas
                      </span>
                      {!unlocked && (
                        <span className="text-xs font-semibold text-[#E94B3C]">
                          Bloqueada
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;