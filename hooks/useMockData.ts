import { useState } from 'react';
import type { User, Habit, Goal, Challenge, Badge } from '../types';

const initialBadges: Badge[] = [
    { id: 'b1', name: 'Início Perfeito', description: 'Completou seu primeiro hábito.', icon: 'trophy', dateEarned: new Date().toISOString() },
    { id: 'b2', name: 'Meta Conquistada', description: 'Alcançou sua primeira meta.', icon: 'target', dateEarned: new Date().toISOString() },
];

const initialUser: User = {
    name: 'Alex',
    email: 'alex@example.com',
    avatar: 'https://picsum.photos/100',
    points: 1250,
    badges: initialBadges,
};

const initialHabits: Habit[] = [
    { id: 'h1', name: 'Beber 2L de água', icon: 'water', frequency: 'daily', completedDates: ['2024-07-20', '2024-07-21'] },
    { id: 'h2', name: 'Meditar 10 min', icon: 'lotus', frequency: 'daily', completedDates: ['2024-07-21'] },
    { id: 'h3', name: 'Ler 1 capítulo', icon: 'book', frequency: 'daily', completedDates: [] },
    { id: 'h4', name: 'Exercício físico', icon: 'activity', frequency: 'weekly', completedDates: ['2024-07-20'] },
];

const initialGoals: Goal[] = [
    { id: 'g1', title: 'Aprender React Avançado', description: 'Concluir um curso online sobre hooks e gerenciamento de estado.', progress: 50, dueDate: '2024-09-30', journalEntries: [] },
    { id: 'g2', title: 'Correr 5km', description: 'Treinar 3 vezes por semana para a corrida.', progress: 25, dueDate: '2024-08-30', journalEntries: [] },
];

const initialChallenges: Challenge[] = [
    { id: 'c1', title: 'Desafio de Hidratação de 7 Dias', description: 'Beba 2 litros de água todos os dias por uma semana.', durationDays: 7, rewardPoints: 100, isActive: true, progress: 28 },
    { id: 'c2', title: 'Desafio de Leitura de 21 Dias', description: 'Leia por pelo menos 15 minutos todos os dias.', durationDays: 21, rewardPoints: 300, isActive: false, progress: 0 },
    { id: 'c3', title: 'Detox Digital de Fim de Semana', description: 'Fique longe das redes sociais por 48 horas.', durationDays: 2, rewardPoints: 150, isActive: false, progress: 0 },
];

export const useMockData = () => {
    const [user, setUser] = useState<User>(initialUser);
    const [habits, setHabits] = useState<Habit[]>(initialHabits);
    const [goals, setGoals] = useState<Goal[]>(initialGoals);
    const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);

    const toggleHabitCompletion = (habitId: string, date: string) => {
        setHabits(prevHabits => 
            prevHabits.map(habit => {
                if (habit.id === habitId) {
                    const completed = habit.completedDates.includes(date);
                    const newCompletedDates = completed
                        ? habit.completedDates.filter(d => d !== date)
                        : [...habit.completedDates, date];
                    
                    if (!completed) {
                        setUser(prevUser => ({...prevUser, points: prevUser.points + 10}));
                    } else {
                         setUser(prevUser => ({...prevUser, points: prevUser.points - 10}));
                    }
                    
                    return { ...habit, completedDates: newCompletedDates };
                }
                return habit;
            })
        );
    };
    
    // Add other functions to modify data as needed
    // e.g., addGoal, updateGoalProgress, etc.

    return { user, habits, goals, challenges, toggleHabitCompletion };
};