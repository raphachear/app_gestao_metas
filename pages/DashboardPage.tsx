import React from 'react';
import type { Habit, Goal, Challenge } from '../types';
import { useMockData } from '../hooks/useMockData';
import { useAuth } from '../App';
import { Card, ProgressBar, Button } from '../components/ui';
import { CheckIcon } from '../components/icons';

const today = new Date().toISOString().split('T')[0];

const HabitItem: React.FC<{ habit: Habit; onToggle: (id: string, date: string) => void }> = ({ habit, onToggle }) => {
    const isCompleted = habit.completedDates.includes(today);

    return (
        <div className="flex items-center justify-between p-4 bg-teal-light/50 dark:bg-dark-secondary rounded-lg mb-3">
            <span className="font-medium text-gray-700 dark:text-gray-200">{habit.name}</span>
            <button 
                onClick={() => onToggle(habit.id, today)}
                aria-label={`Mark ${habit.name} as ${isCompleted ? 'incomplete' : 'complete'}`}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isCompleted ? 'bg-coral-accent text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-400 hover:bg-gray-300'}`}
            >
                <CheckIcon className="w-5 h-5" />
            </button>
        </div>
    );
};

const GoalItem: React.FC<{ goal: Goal }> = ({ goal }) => (
    <div className="mb-4">
        <div className="flex justify-between items-center mb-1">
            <h4 className="font-semibold text-gray-800 dark:text-gray-100">{goal.title}</h4>
            <span className="text-sm font-medium text-coral-accent">{goal.progress}%</span>
        </div>
        <ProgressBar progress={goal.progress} />
    </div>
);


const DashboardPage = () => {
    const { user: authUser } = useAuth();
    const { user, habits, goals, challenges, toggleHabitCompletion } = useMockData();

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Olá, {authUser?.name}!</h2>
                    <p className="text-gray-600 dark:text-gray-400">Pronto para conquistar seus objetivos hoje?</p>
                </div>
                
                <Card className="mb-6">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Hábitos de Hoje</h3>
                    {habits.filter(h => h.frequency === 'daily').map(habit => (
                        <HabitItem key={habit.id} habit={habit} onToggle={toggleHabitCompletion} />
                    ))}
                </Card>

                <Card>
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Metas Ativas</h3>
                    {goals.map(goal => (
                        <GoalItem key={goal.id} goal={goal} />
                    ))}
                </Card>
            </div>

            <div className="lg:col-span-1 space-y-6">
                <Card className="text-center">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">Pontos Totais</h3>
                    <p className="text-4xl font-extrabold text-teal-primary my-2">{user.points}</p>
                    <p className="text-gray-500 dark:text-gray-400">Continue assim!</p>
                </Card>

                <Card>
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Desafios Sugeridos</h3>
                    {challenges.filter(c => !c.isActive).slice(0, 2).map(challenge => (
                        <div key={challenge.id} className="p-4 bg-teal-light/50 dark:bg-dark-secondary rounded-lg mb-3">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-100">{challenge.title}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{challenge.description}</p>
                            <Button variant="secondary" className="w-full text-sm py-1">Começar Desafio</Button>
                        </div>
                    ))}
                </Card>
            </div>
        </div>
    );
};

export default DashboardPage;