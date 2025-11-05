import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/config/firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { User, Flame, Star, Trophy, Award, Lock } from 'lucide-react';
import { LESSONS_DATA } from '@/config/lessons';
import { BADGES_DATA } from '@/config/badges';

const Profile = () => {
    const { userData } = useAuth();
    const [leaderboard, setLeaderboard] = useState([]);
    const [loading, setLoading] = useState(true);
    const [earnedBadges, setEarnedBadges] = useState([]);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const usersRef = collection(db, 'users');
                const q = query(usersRef, orderBy('points', 'desc'), limit(10));
                const querySnapshot = await getDocs(q);
                const users = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setLeaderboard(users);
            } catch (error) {
                console.error("Error fetching leaderboard: ", error);
            } finally {
                setLoading(false);
            }
        };

        const checkEarnedBadges = () => {
            const completed = userData?.completedLessons || [];
            const badges = BADGES_DATA.filter(badge => {
                const lessonsInUnit = LESSONS_DATA.filter(lesson => lesson.unit === badge.unit);
                return lessonsInUnit.every(lesson => completed.includes(lesson.id));
            });
            setEarnedBadges(badges.map(b => b.unit));
        };

        fetchLeaderboard();
        if (userData) {
            checkEarnedBadges();
        }
    }, [userData]);

    const getRankColor = (index) => {
        if (index === 0) return 'text-[#FFD54F]';
        if (index === 1) return 'text-gray-400';
        if (index === 2) return 'text-amber-700';
        return 'text-[#243B55]';
    };

    return (
        <div className="min-h-screen bg-[#F8EEDD] text-[#1A1A1A] p-4 sm:p-6 lg:p-8">
            <Helmet>
                <title>Mi Perfil y Ranking - BrainUp</title>
                <meta name="description" content="Revisa tu progreso, estadísticas y posición en el ranking de BrainUp." />
            </Helmet>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* User Profile Section */}
                <div className="lg:col-span-3">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-8"
                    >
                        <div className="relative">
                            <div className="w-32 h-32 rounded-full bg-[#A7D3F3] flex items-center justify-center">
                                <User className="w-20 h-20 text-[#243B55]" />
                            </div>
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="text-3xl font-bold text-[#243B55]">{userData?.firstName} {userData?.lastName}</h1>
                            <p className="text-gray-500 mb-4">{userData?.email}</p>
                            <div className="flex justify-center md:justify-start gap-6">
                                <div className="flex items-center gap-2">
                                    <Flame className="w-6 h-6 text-[#FF8C42]" />
                                    <span className="text-xl font-bold text-[#243B55]">{userData?.streak || 0}</span>
                                    <span className="text-gray-500">Racha</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Star className="w-6 h-6 text-[#FFD54F]" />
                                    <span className="text-xl font-bold text-[#243B55]">{userData?.points || 0}</span>
                                    <span className="text-gray-500">Puntos</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Badges Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
                    className="lg:col-span-3 bg-white rounded-2xl shadow-lg p-8"
                >
                    <h2 className="text-2xl font-bold text-[#243B55] mb-6 flex items-center gap-3">
                        <Award className="w-7 h-7 text-[#FF8C42]" />
                        Mis Insignias
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {BADGES_DATA.map((badge) => {
                            const isEarned = earnedBadges.includes(badge.unit);
                            const Icon = badge.icon;
                            return (
                                <div key={badge.unit} className={`p-4 rounded-lg ${isEarned ? badge.bgColor : 'bg-gray-100'}`}>
                                    <div className={`relative w-20 h-20 mx-auto rounded-full flex items-center justify-center ${isEarned ? badge.bgColor : 'bg-gray-200'}`}>
                                        <Icon className={`w-10 h-10 ${isEarned ? badge.color : 'text-gray-400'}`} />
                                        {!isEarned && <Lock className="absolute w-5 h-5 text-gray-500" />}
                                    </div>
                                    <h3 className={`mt-3 font-bold ${isEarned ? 'text-[#243B55]' : 'text-gray-500'}`}>{badge.name}</h3>
                                    <p className="text-xs text-gray-500">{isEarned ? badge.description : 'Bloqueada'}</p>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Leaderboard */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
                    className="lg:col-span-3 bg-white rounded-2xl shadow-lg p-8"
                >
                    <h2 className="text-2xl font-bold text-[#243B55] mb-6 flex items-center gap-3">
                        <Trophy className="w-7 h-7 text-[#FFD54F]" />
                        Ranking de Estudiantes
                    </h2>
                    <div className="space-y-3">
                        {loading ? (
                             <p>Cargando ranking...</p>
                        ) : (
                            leaderboard.map((user, index) => (
                                <div key={user.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-[#A7D3F3]/30">
                                    <div className="flex items-center gap-4">
                                        <span className={`text-2xl font-bold w-8 text-center ${getRankColor(index)}`}>{index + 1}</span>
                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                                            <User className="w-6 h-6 text-gray-500" />
                                        </div>
                                        <span className="font-semibold text-lg">{user.firstName}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-lg text-[#243B55]">{user.points}</span>
                                        <Star className="w-5 h-5 text-[#FFD54F]" />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;