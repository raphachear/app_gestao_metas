
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { HomeIcon, TargetIcon, ZapIcon, HistoryIcon, UserIcon, SettingsIcon, LogOutIcon, MenuIcon } from './icons';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center p-3 my-1 rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-coral-accent text-white'
          : 'text-gray-600 dark:text-gray-300 hover:bg-teal-light dark:hover:bg-dark-secondary'
      }`
    }
  >
    {icon}
    <span className="ml-4 font-medium">{label}</span>
  </NavLink>
);

const Sidebar: React.FC<{onLinkClick?: () => void}> = ({onLinkClick}) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <aside className="w-64 h-full bg-white dark:bg-dark-card p-4 flex flex-col">
      <div className="text-2xl font-bold text-teal-primary mb-10 text-center">
        Zenith
      </div>
      <nav className="flex-grow">
        <NavItem to="/" label="Dashboard" icon={<HomeIcon className="w-6 h-6" />} onClick={onLinkClick} />
        <NavItem to="/goals" label="Metas" icon={<TargetIcon className="w-6 h-6" />} onClick={onLinkClick} />
        <NavItem to="/challenges" label="Desafios" icon={<ZapIcon className="w-6 h-6" />} onClick={onLinkClick} />
        <NavItem to="/history" label="Histórico" icon={<HistoryIcon className="w-6 h-6" />} onClick={onLinkClick} />
        <NavItem to="/profile" label="Perfil" icon={<UserIcon className="w-6 h-6" />} onClick={onLinkClick} />
        <NavItem to="/settings" label="Configurações" icon={<SettingsIcon className="w-6 h-6" />} onClick={onLinkClick} />
      </nav>
      <div>
        <button
          onClick={handleLogout}
          className="flex items-center p-3 w-full text-left text-gray-600 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-lg transition-colors duration-200"
        >
          <LogOutIcon className="w-6 h-6 text-red-500" />
          <span className="ml-4 font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
};

export default function Layout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user } = useAuth();

    const pageTitles: { [key: string]: string } = {
        '/': 'Dashboard',
        '/goals': 'Minhas Metas',
        '/challenges': 'Desafios',
        '/history': 'Histórico e Progresso',
        '/profile': 'Meu Perfil',
        '/settings': 'Configurações',
    };

    const location = window.location.hash.replace('#', '');
    const pageTitle = pageTitles[location] || 'Zenith Goals';

  return (
    <div className="bg-teal-light dark:bg-dark-primary min-h-screen flex text-gray-800 dark:text-gray-200 font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}>
          <div className="fixed inset-y-0 left-0 z-50" onClick={(e) => e.stopPropagation()}>
            <Sidebar onLinkClick={() => setIsSidebarOpen(false)} />
          </div>
        </div>
      )}

      <main className="flex-1 flex flex-col">
        <header className="bg-white/80 dark:bg-dark-secondary/80 backdrop-blur-sm p-4 flex justify-between items-center sticky top-0 z-30 shadow-sm">
            <button className="lg:hidden text-gray-600 dark:text-gray-300" onClick={() => setIsSidebarOpen(true)}>
                <MenuIcon className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">{pageTitle}</h1>
            <div className="flex items-center">
                <span className="hidden sm:inline mr-3 font-medium">{user?.name}</span>
                <img src={user?.avatar} alt="User Avatar" className="w-10 h-10 rounded-full"/>
            </div>
        </header>
        <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">
            {children}
        </div>
      </main>
    </div>
  );
}
