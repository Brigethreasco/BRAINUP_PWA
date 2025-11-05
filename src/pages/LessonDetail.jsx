import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Play, CheckCircle, Video } from 'lucide-react';
import { LESSONS_DATA } from '@/config/lessons';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const LessonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [videoWatched, setVideoWatched] = useState(false);
  const videoRef = useRef(null);

  const lesson = LESSONS_DATA.find(l => l.id === parseInt(id));

  if (!lesson) {
    return <div className="min-h-screen flex items-center justify-center text-[#1A1A1A]">Lección no encontrada</div>;
  }

  const handleStartQuiz = () => {
    if (!videoWatched) {
      toast({
        title: "Debes ver el video completo",
        description: "Es necesario ver todo el video antes de comenzar el quiz",
        variant: "destructive",
      });
      return;
    }
    navigate(`/quiz/${lesson.id}`);
  };

  const handleVideoReady = () => {
    // Para simular el evento 'onEnded' que es difícil de capturar en iframes de YouTube sin su API
    const videoDuration = 10000; // Simular 10 segundos de video
    setTimeout(() => {
        setVideoWatched(true);
        toast({
            title: "¡Video completado! ✅",
            description: "Ahora puedes comenzar el quiz",
        });
    }, videoDuration);
  };


  return (
    <div className="min-h-screen bg-[#F8EEDD] text-[#1A1A1A] p-4 sm:p-6 lg:p-8">
      <Helmet>
        <title>{lesson.title} - BrainUp</title>
        <meta name="description" content={lesson.description} />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <Button
          onClick={() => navigate('/dashboard')}
          variant="outline"
          className="mb-6 bg-white border-gray-300 text-[#243B55] hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Lecciones
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-[#243B55] mb-4">{lesson.title}</h1>
          <p className="text-gray-600 mb-8">{lesson.description}</p>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#243B55] mb-4 flex items-center gap-3">
              <Video className="w-7 h-7 text-[#FF8C42]" /> Video Explicativo
            </h2>
            <p className="text-gray-500 mb-4">
              Debes ver el video completo antes de poder comenzar el quiz. ¡Presta mucha atención!
            </p>
            
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-inner bg-gray-200">
              <iframe
                ref={videoRef}
                src={lesson.videoUrl}
                title={lesson.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={handleVideoReady}
              />
            </div>

            {videoWatched && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 text-[#6FCF97] font-semibold"
              >
                <CheckCircle className="w-5 h-5" />
                <span>¡Video completado! Ya puedes empezar el quiz.</span>
              </motion.div>
            )}
          </div>

          <div className="bg-blue-50 rounded-xl p-6 mb-8 border border-[#A7D3F3]">
            <h3 className="text-xl font-bold text-[#243B55] mb-3">📝 Sobre el Quiz</h3>
            <ul className="space-y-2 text-gray-600 list-disc list-inside">
              <li>{lesson.questions.filter(q => q.type === 'theory').length} preguntas teóricas</li>
              <li>{lesson.questions.filter(q => q.type === 'practice').length} ejercicios prácticos</li>
              <li>Debes obtener al menos 70% para aprobar.</li>
              <li>Si fallas, deberás repetir desde el inicio.</li>
            </ul>
          </div>

          <Button
            onClick={handleStartQuiz}
            disabled={!videoWatched}
            className="w-full bg-[#243B55] text-white font-semibold py-6 rounded-xl text-lg transition-all transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Play className="w-5 h-5 mr-2" />
            {videoWatched ? 'Comenzar Quiz' : 'Debes ver el video primero'}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default LessonDetail;