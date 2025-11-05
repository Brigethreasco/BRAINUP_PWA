import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { UserPlus, Mail, Lock, User, Phone } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email || !formData.password || !formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive"
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Las contraseñas no coinciden",
        variant: "destructive"
      });
      return;
    }

    if (formData.password.length < 6) {
      toast({
        title: "Error",
        description: "La contraseña debe tener al menos 6 caracteres",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    
    try {
      await signup(formData.email, formData.password, formData.firstName, formData.lastName, formData.phone);
      toast({
        title: "¡Cuenta creada exitosamente! 🎉",
        description: "Bienvenido a BrainUp"
      });
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: "Error al crear cuenta",
        description: error.message || "Intenta nuevamente",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F8EEDD]">
      <Helmet>
        <title>Registro - BrainUp</title>
        <meta name="description" content="Crea tu cuenta en BrainUp y comienza a aprender Cálculo de forma divertida" />
      </Helmet>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="inline-block mb-4"
            >
              <div className="w-20 h-20 bg-[#243B55] rounded-full flex items-center justify-center mx-auto">
                <UserPlus className="w-10 h-10 text-[#A7D3F3]" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-bold text-[#243B55] mb-2">¡Únete a BrainUp!</h1>
            <p className="text-gray-600">Crea tu cuenta y comienza a aprender</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-[#243B55]">Nombre</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-[#A7D3F3]" />
                  <Input
                    id="firstName" name="firstName" type="text" value={formData.firstName} onChange={handleChange}
                    className="pl-10 bg-gray-100 border-gray-300 text-[#1A1A1A] focus:ring-[#FF8C42] focus:border-[#FF8C42]" placeholder="Juan"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-[#243B55]">Apellido</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-[#A7D3F3]" />
                  <Input
                    id="lastName" name="lastName" type="text" value={formData.lastName} onChange={handleChange}
                    className="pl-10 bg-gray-100 border-gray-300 text-[#1A1A1A] focus:ring-[#FF8C42] focus:border-[#FF8C42]" placeholder="Pérez"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[#243B55]">Número de Teléfono</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-5 h-5 text-[#A7D3F3]" />
                <Input
                  id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
                  className="pl-10 bg-gray-100 border-gray-300 text-[#1A1A1A] focus:ring-[#FF8C42] focus:border-[#FF8C42]" placeholder="+593 99 999 9999"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#243B55]">Correo Electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-[#A7D3F3]" />
                <Input
                  id="email" name="email" type="email" value={formData.email} onChange={handleChange}
                  className="pl-10 bg-gray-100 border-gray-300 text-[#1A1A1A] focus:ring-[#FF8C42] focus:border-[#FF8C42]" placeholder="tu@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#243B55]">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-[#A7D3F3]" />
                  <Input
                    id="password" name="password" type="password" value={formData.password} onChange={handleChange}
                    className="pl-10 bg-gray-100 border-gray-300 text-[#1A1A1A] focus:ring-[#FF8C42] focus:border-[#FF8C42]" placeholder="••••••••"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-[#243B55]">Confirmar Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-[#A7D3F3]" />
                  <Input
                    id="confirmPassword" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange}
                    className="pl-10 bg-gray-100 border-gray-300 text-[#1A1A1A] focus:ring-[#FF8C42] focus:border-[#FF8C42]" placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#243B55] hover:bg-opacity-90 text-white font-semibold py-3 rounded-lg"
            >
              {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              ¿Ya tienes cuenta?{' '}
              <Link to="/login" className="text-[#FF8C42] hover:text-[#E94B3C] font-semibold underline">
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;