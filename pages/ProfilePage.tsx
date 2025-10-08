import React from 'react';
import type { Badge } from '../types';
import { useAuth } from '../App';
import { useMockData } from '../hooks/useMockData';
import { Card } from '../components/ui';
import { TrophyIcon } from '../components/icons';

const BadgeItem: React.FC<{ badge: Badge }> = ({ badge }) => (
    <div className="flex items-center p-4 bg-teal-light/50 dark:bg-dark-secondary rounded-lg">
        <div className="p-3 bg-peach-accent rounded-full mr-4">
            <TrophyIcon className="w-6 h-6 text-coral-accent" />
        </div>
        <div>
            <h4 className="font-bold text-gray-800 dark:text-white">{badge.name}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">{badge.description}</p>
        </div>
    </div>
);

const StatCard: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
    <Card className="text-center">
        <p className="text-3xl font-bold text-teal-primary">{value}</p>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{label}</p>
    </Card>
);

const ProfilePage = () => {
    const { user } = useAuth();
    const { user: mockUser } = useMockData();
    
    return (
        <div>
            <div className="flex flex-col items-center mb-8">
                <img 
                    src={user?.avatar} 
                    alt="User Avatar" 
                    className="w-32 h-32 rounded-full mb-4 ring-4 ring-coral-accent p-1"
                />
                <h2 className="text-4xl font-bold text-gray-800 dark:text-white">{user?.name}</h2>
                <p className="text-lg text-gray-500 dark:text-gray-400">{user?.email}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard label="Pontos Totais" value={mockUser.points} />
                <StatCard label="Metas Concluídas" value="12" />
                <StatCard label="Maior Sequência" value="14 dias" />
                <StatCard label="Conquistas" value={mockUser.badges.length} />
            </div>

            <Card>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Conquistas e Selos</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockUser.badges.map(badge => (
                        <BadgeItem key={badge.id} badge={badge} />
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default ProfilePage;