import React from 'react';
import type { Challenge } from '../types';
import { useMockData } from '../hooks/useMockData';
import { Card, Button, ProgressBar } from '../components/ui';

const ChallengeCard: React.FC<{ challenge: Challenge }> = ({ challenge }) => {
    return (
        <Card className="flex flex-col">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">{challenge.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2 mb-4 flex-grow">{challenge.description}</p>
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                <p>Duração: {challenge.durationDays} dias</p>
                <p>Recompensa: {challenge.rewardPoints} pontos</p>
            </div>
            {challenge.isActive ? (
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-300">Progresso</span>
                        <span className="text-sm font-bold text-coral-accent">{challenge.progress}%</span>
                    </div>
                    <ProgressBar progress={challenge.progress} />
                </div>
            ) : (
                <Button variant="secondary" className="w-full">
                    Iniciar Desafio
                </Button>
            )}
        </Card>
    );
};

const ChallengesPage = () => {
    const { challenges } = useMockData();
    const activeChallenges = challenges.filter(c => c.isActive);
    const availableChallenges = challenges.filter(c => !c.isActive);

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Desafios</h2>

            {activeChallenges.length > 0 && (
                 <div className="mb-10">
                    <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Meus Desafios Ativos</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {activeChallenges.map(challenge => (
                            <ChallengeCard key={challenge.id} challenge={challenge} />
                        ))}
                    </div>
                </div>
            )}
            
            <div>
                <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Desafios Disponíveis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {availableChallenges.map(challenge => (
                        <ChallengeCard key={challenge.id} challenge={challenge} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChallengesPage;