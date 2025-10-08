
import React from 'react';
import type { Goal } from '../types';
import { useMockData } from '../hooks/useMockData';
import { Card, ProgressBar, Button } from '../components/ui';
import { PlusIcon } from '../components/icons';

const GoalCard: React.FC<{ goal: Goal }> = ({ goal }) => {
    const dueDate = new Date(goal.dueDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    return (
        <Card>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">{goal.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2 mb-4">{goal.description}</p>
            <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-300">Progresso</span>
                    <span className="text-sm font-bold text-coral-accent">{goal.progress}%</span>
                </div>
                <ProgressBar progress={goal.progress} />
            </div>
            <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                <span>Prazo: {dueDate}</span>
                <button className="text-teal-primary font-semibold hover:underline">Ver Diário</button>
            </div>
        </Card>
    );
};

const GoalsPage = () => {
    const { goals } = useMockData();

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Minhas Metas</h2>
                <Button>
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Nova Meta
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {goals.map(goal => (
                    <GoalCard key={goal.id} goal={goal} />
                ))}
            </div>
        </div>
    );
};

export default GoalsPage;
