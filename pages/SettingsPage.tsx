import React from 'react';
import { Card, Button } from '../components/ui';
import { MoonIcon, SunIcon } from '../components/icons';
import { useAuth } from '../App';

interface SettingsPageProps {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ isDarkMode, setIsDarkMode }) => {
    const { user } = useAuth();

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Configurações</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Preferências de Tema</h3>
                    <div className="flex items-center justify-between p-4 bg-teal-light/50 dark:bg-dark-secondary rounded-lg">
                        <span className="font-medium">Modo Escuro</span>
                        <button
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
                        >
                            {isDarkMode ? <SunIcon className="w-5 h-5"/> : <MoonIcon className="w-5 h-5"/>}
                        </button>
                    </div>
                </Card>

                <Card>
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Gerenciar Notificações</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <label htmlFor="daily-summary" className="cursor-pointer">Resumo diário por email</label>
                            <input type="checkbox" id="daily-summary" className="toggle-checkbox" />
                        </div>
                        <div className="flex items-center justify-between">
                            <label htmlFor="habit-reminders" className="cursor-pointer">Lembretes de hábitos</label>
                            <input type="checkbox" id="habit-reminders" className="toggle-checkbox" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between">
                            <label htmlFor="goal-deadlines" className="cursor-pointer">Prazos de metas</label>
                            <input type="checkbox" id="goal-deadlines" className="toggle-checkbox" defaultChecked />
                        </div>
                    </div>
                </Card>

                <Card className="md:col-span-2">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Informações da Conta</h3>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="name-input">Nome</label>
                            <input id="name-input" type="text" defaultValue={user?.name} className="w-full px-3 py-2 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-dark-secondary border rounded-lg focus:outline-none focus:border-teal-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="email-input">Email</label>
                            <input id="email-input" type="email" defaultValue={user?.email} className="w-full px-3 py-2 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-dark-secondary border rounded-lg focus:outline-none focus:border-teal-primary" />
                        </div>
                        <div className="pt-2">
                            <Button type="button">Salvar Alterações</Button>
                        </div>
                    </form>
                </Card>
            </div>
            
            <style>{`
                .toggle-checkbox {
                    appearance: none;
                    width: 40px;
                    height: 20px;
                    background-color: #d1d5db;
                    border-radius: 9999px;
                    position: relative;
                    cursor: pointer;
                    transition: background-color 0.2s ease-in-out;
                }
                .dark .toggle-checkbox {
                    background-color: #4b5563;
                }
                .toggle-checkbox:checked {
                    background-color: #14B8A6;
                }
                .toggle-checkbox::before {
                    content: '';
                    width: 16px;
                    height: 16px;
                    background-color: white;
                    border-radius: 9999px;
                    position: absolute;
                    top: 2px;
                    left: 2px;
                    transition: transform 0.2s ease-in-out;
                }
                .toggle-checkbox:checked::before {
                    transform: translateX(20px);
                }
            `}</style>
        </div>
    );
};

export default SettingsPage;