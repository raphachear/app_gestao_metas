
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import type { User } from '../types';
import { Button } from '../components/ui';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login
        const mockUser: User = {
            name: 'Alex',
            email: 'alex@example.com',
            avatar: 'https://picsum.photos/100',
            points: 1250,
            badges: [],
        };
        login(mockUser);
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-teal-light dark:bg-dark-primary flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white dark:bg-dark-card rounded-2xl shadow-xl p-8">
                <h1 className="text-3xl font-bold text-center text-teal-primary mb-2">Bem-vindo ao Zenith</h1>
                <p className="text-center text-gray-600 dark:text-gray-300 mb-8">Alcance seus objetivos, um passo de cada vez.</p>
                
                <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
                    <button 
                        onClick={() => setIsLogin(true)}
                        className={`w-1/2 py-3 font-semibold text-center transition-colors ${isLogin ? 'text-coral-accent border-b-2 border-coral-accent' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Entrar
                    </button>
                    <button 
                        onClick={() => setIsLogin(false)}
                        className={`w-1/2 py-3 font-semibold text-center transition-colors ${!isLogin ? 'text-coral-accent border-b-2 border-coral-accent' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Cadastrar
                    </button>
                </div>
                
                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="mb-4">
                            <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="name">Nome</label>
                            <input className="w-full px-3 py-2 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-dark-secondary border rounded-lg focus:outline-none focus:border-teal-primary" id="name" type="text" placeholder="Seu nome" />
                        </div>
                    )}
                    <div className="mb-4">
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="email">Email</label>
                        <input className="w-full px-3 py-2 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-dark-secondary border rounded-lg focus:outline-none focus:border-teal-primary" id="email" type="email" placeholder="seu@email.com" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="password">Senha</label>
                        <input className="w-full px-3 py-2 text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-dark-secondary border rounded-lg focus:outline-none focus:border-teal-primary" id="password" type="password" placeholder="********" />
                    </div>
                    <Button type="submit" className="w-full">
                        {isLogin ? 'Entrar' : 'Criar Conta'}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default AuthPage;
