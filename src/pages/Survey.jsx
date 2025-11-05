import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Textarea } from '@/components/ui/textarea';

const Survey = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [recommend, setRecommend] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (rating === 0 || recommend === null) {
      toast({
        title: "Campos incompletos",
        description: "Por favor, califica la app y dinos si la recomendarías.",
        variant: "destructive",
      });
      return;
    }
    
    console.log({ rating, recommend, feedback });
    
    toast({
      title: "¡Gracias por tu opinión! 🙏",
      description: "Tus comentarios nos ayudan a mejorar.",
      className: "bg-[#6FCF97] text-white"
    });

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F8EEDD]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-[#1A1A1A]"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#243B55] mb-2">¡Felicitaciones!</h1>
          <p className="text-gray-600">Has completado todas las lecciones. ¡Nos encantaría saber tu opinión!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <Label className="text-lg font-semibold mb-4 block text-center text-[#243B55]">¿Qué tan satisfecho estás con la app?</Label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.div key={star} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                  <Star
                    className={`w-10 h-10 cursor-pointer transition-colors ${
                      rating >= star ? 'text-[#FFD54F] fill-[#FFD54F]' : 'text-gray-300'
                    }`}
                    onClick={() => setRating(star)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          
          <div>
            <Label className="text-lg font-semibold mb-4 block text-center text-[#243B55]">¿Recomendarías BrainUp a un amigo?</Label>
            <div className="flex justify-center gap-6">
              <Button
                type="button"
                onClick={() => setRecommend(true)}
                className={`flex-col h-24 w-24 rounded-lg transition-all duration-300 border-2 ${
                  recommend === true ? 'bg-[#6FCF97]/20 border-[#6FCF97]' : 'bg-gray-100 border-gray-200 hover:border-[#6FCF97]'
                }`}
              >
                <ThumbsUp className={`w-8 h-8 mb-1 ${recommend === true ? 'text-[#6FCF97]' : 'text-gray-500'}`} />
                Sí
              </Button>
              <Button
                type="button"
                onClick={() => setRecommend(false)}
                className={`flex-col h-24 w-24 rounded-lg transition-all duration-300 border-2 ${
                  recommend === false ? 'bg-[#E94B3C]/20 border-[#E94B3C]' : 'bg-gray-100 border-gray-200 hover:border-[#E94B3C]'
                }`}
              >
                <ThumbsDown className={`w-8 h-8 mb-1 ${recommend === false ? 'text-[#E94B3C]' : 'text-gray-500'}`} />
                No
              </Button>
            </div>
          </div>
          
          <div>
            <Label htmlFor="feedback" className="text-lg font-semibold mb-2 block text-[#243B55]">¿Algún comentario o sugerencia?</Label>
            <Textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tus ideas son importantes para nosotros..."
              className="bg-gray-100 border-gray-300 text-[#1A1A1A] min-h-[120px] focus:ring-[#FF8C42] focus:border-[#FF8C42]"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#243B55] hover:bg-opacity-90 text-white font-semibold py-3 rounded-lg text-lg"
          >
            Enviar Encuesta
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default Survey;