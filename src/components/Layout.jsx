import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BookOpen, User, BarChart2, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import Logo from '@/components/Logo';

const navItems = [
  { href: '/dashboard', icon: BookOpen, label: 'Lecciones' },
  { href: '/practice', icon: BarChart2, label: 'Práctica' },
  { href: '/profile', icon: User, label: 'Perfil' },
];

const Layout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F8EEDD]">
      <aside className="fixed bottom-0 left-0 right-0 md:relative md:w-20 lg:w-64 bg-[#243B55] text-white flex md:flex-col justify-around md:justify-start md:p-4 z-50">
        <div className="hidden md:flex items-center justify-center lg:justify-start mb-10 p-2">
            <Logo />
        </div>

        <nav className="flex-1 flex md:flex-col items-center justify-around md:justify-start md:gap-4">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-1 lg:gap-4 p-3 rounded-lg transition-colors w-16 lg:w-full ${
                  isActive
                    ? 'bg-[#A7D3F3] text-[#243B55]'
                    : 'hover:bg-white/10'
                }`
              }
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs lg:text-base font-medium hidden lg:inline">{item.label}</span>
              <span className="text-xs lg:hidden">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="hidden md:flex flex-col items-center justify-center mt-auto gap-4">
            <Button onClick={handleLogout} variant="ghost" className="flex flex-col lg:flex-row items-center justify-center gap-1 lg:gap-4 p-3 rounded-lg text-white hover:bg-white/10 hover:text-white w-16 lg:w-full">
                <LogOut className="w-6 h-6" />
                <span className="text-xs lg:text-base font-medium hidden lg:inline">Salir</span>
                 <span className="text-xs lg:hidden">Salir</span>
            </Button>
        </div>
      </aside>

      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;