import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/toaster';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import LessonDetail from '@/pages/LessonDetail';
import Quiz from '@/pages/Quiz';
import Survey from '@/pages/Survey';
import Profile from '@/pages/Profile';
import Practice from '@/pages/Practice';
import Layout from '@/components/Layout';

const PrivateRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
  const { currentUser } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lesson/:id" element={<LessonDetail />} />
        <Route path="/quiz/:id" element={<Quiz />} />
        <Route path="/survey" element={<Survey />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/practice" element={<Practice />} />
      </Route>
      
      <Route path="/" element={<Navigate to={currentUser ? "/dashboard" : "/login"} />} />
    </Routes>
  );
};


function App() {
  return (
    <AuthProvider>
      <Helmet>
        <title>BrainUp - Aprende Cálculo de Forma Divertida</title>
        <meta name="description" content="PWA educativa gamificada para mejorar tu aprendizaje en Cálculo. Lecciones interactivas, quizzes y seguimiento de progreso." />
      </Helmet>
      <Router>
        <AppRoutes />
      </Router>
      <Toaster />
    </AuthProvider>
  );
}

export default App;