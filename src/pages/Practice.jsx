import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Practice = () => {
    const { toast } = useToast();

    const handlePractice = () => {
        toast({
            title: "🚧 ¡Próximamente!",
            description: "La sección de práctica libre está en construcción. ¡Vuelve pronto! 🚀",
        });
    };

    return (
        <div className="min-h-screen bg-[#F8EEDD] text-[#1A1A1A] p-4 sm:p-6 lg:p-8 flex items-center justify-center">
            <Helmet>
                <title>Modo Práctica - BrainUp</title>
                <meta name="description" content="Afila tus habilidades de cálculo con ejercicios ilimitados en el modo práctica." />
            </Helmet>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="w-full max-w-2xl text-center bg-white rounded-2xl shadow-lg p-8 sm:p-12"
            >
                <div className="mx-auto mb-6 w-20 h-20 rounded-full flex items-center justify-center bg-[#A7D3F3]">
                    <BrainCircuit className="w-12 h-12 text-[#243B55]" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#243B55] mb-4">
                    Modo Práctica Libre
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                    ¡Aquí podrás resolver ejercicios ilimitados para convertirte en un maestro del cálculo! Esta sección está casi lista.
                </p>
                <Button
                    onClick={handlePractice}
                    className="bg-[#FF8C42] text-white hover:bg-[#E94B3C] text-lg font-bold py-6 px-10 rounded-xl transition-all transform hover:scale-105"
                >
                    Comenzar a Practicar
                </Button>
            </motion.div>
        </div>
    );
};

export default Practice;