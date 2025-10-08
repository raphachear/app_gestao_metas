
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMockData } from '../hooks/useMockData';
import { Card } from '../components/ui';

const chartData = [
  { name: 'Jan', Hábitos: 40 },
  { name: 'Fev', Hábitos: 30 },
  { name: 'Mar', Hábitos: 45 },
  { name: 'Abr', Hábitos: 60 },
  { name: 'Mai', Hábitos: 55 },
  { name: 'Jun', Hábitos: 70 },
];

const HabitCalendar = () => {
  // Mock calendar data for the current month
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);
  
  return (
    <Card>
      <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Calendário de Hábitos - Julho 2024</h3>
      <div className="grid grid-cols-7 gap-2 text-center">
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(day => <div key={day} className="font-semibold text-gray-500 dark:text-gray-400">{day}</div>)}
        {emptyDays.map(i => <div key={`empty-${i}`}></div>)}
        {calendarDays.map(day => {
          const isComplete = Math.random() > 0.4; // Random completion for demo
          const isMissed = !isComplete && Math.random() > 0.8;
          let bgColor = 'bg-gray-100 dark:bg-dark-secondary';
          if (isComplete) bgColor = 'bg-teal-primary/80';
          if (isMissed) bgColor = 'bg-coral-accent/70';
          if (day === today.getDate()) bgColor += ' ring-2 ring-coral-accent';
          
          return (
            <div key={day} className={`w-10 h-10 rounded-full flex items-center justify-center ${bgColor}`}>
              {day}
            </div>
          );
        })}
      </div>
    </Card>
  );
};


const HistoryPage = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Histórico e Progresso</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <HabitCalendar />
                <Card>
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Consistência de Hábitos (Últimos 6 meses)</h3>
                    <div className="w-full h-72">
                      <ResponsiveContainer>
                          <BarChart data={chartData}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.2)" />
                              <XAxis dataKey="name" tick={{ fill: 'currentColor' }} />
                              <YAxis tick={{ fill: 'currentColor' }} />
                              <Tooltip contentStyle={{ backgroundColor: 'black', color: 'white', borderRadius: '0.5rem' }} />
                              <Legend />
                              <Bar dataKey="Hábitos" fill="#FF7F50" radius={[4, 4, 0, 0]} />
                          </BarChart>
                      </ResponsiveContainer>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default HistoryPage;
