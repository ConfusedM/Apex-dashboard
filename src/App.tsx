import type { FC } from 'react';
import { GuildHallMetrics } from './components/GuildHallMetrics';
import { HabitTracker } from './components/HabitTracker';
import { Header } from './components/Header';
import './App.css';

const App: FC = () => {
  return (
    <div className="app">
      <div className="background-effects">
        <div className="glow-top-right"></div>
        <div className="glow-bottom-left"></div>
        <div className="grid-overlay"></div>
      </div>
      
      <div className="container">
        <Header />
        
        <main className="main-content">
          <section className="section">
            <GuildHallMetrics 
              members={73}
              revenue={8360}
              month="January"
              year={2026}
              sessionsHosted={24}
              eventsRun={8}
              avgRating={4.8}
              goalProgress={84}
            />
          </section>
          
          <section className="section">
            <HabitTracker 
              habits={[
                {name: 'No Smoking', icon: '🚭', streak: 33, completed: true, color: '#f97316'},
                {name: 'Exercise', icon: '💪', streak: 5, completed: true, color: '#3b82f6'},
                {name: 'Read 30min', icon: '📚', streak: 12, completed: false, color: '#8b5cf6'},
                {name: 'Meditate', icon: '🧘', streak: 3, completed: true, color: '#10b981'},
                {name: 'Sleep 8hrs', icon: '😴', streak: 7, completed: false, color: '#6366f1'},
                {name: 'Healthy Eating', icon: '🥗', streak: 4, completed: true, color: '#22c55e'},
              ]}
              smokeFreeDays={33}
              currentWeight={100}
              targetWeight={80}
              energyLevel={7}
              date="February 3, 2026"
              weekNumber={5}
            />
          </section>
        </main>
        
        <footer className="footer">
          <p>Apex Dashboard • Built for Gerry</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
