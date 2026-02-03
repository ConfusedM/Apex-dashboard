import { useEffect, useState, type FC } from 'react';
import './HabitTracker.css';

interface Habit {
  name: string;
  icon: string;
  streak: number;
  completed: boolean;
  color: string;
}

interface HabitTrackerProps {
  habits: Habit[];
  smokeFreeDays: number;
  currentWeight: number;
  targetWeight: number;
  energyLevel: number;
  date: string;
  weekNumber: number;
}

export const HabitTracker: FC<HabitTrackerProps> = ({
  habits,
  smokeFreeDays,
  currentWeight,
  targetWeight,
  energyLevel,
  date,
  weekNumber,
}) => {
  const [animatedSmokeDays, setAnimatedSmokeDays] = useState(0);
  const [animatedWeight, setAnimatedWeight] = useState(100);
  const [completionRate, setCompletionRate] = useState(0);

  useEffect(() => {
    const completedCount = habits.filter(h => h.completed).length;
    const rate = Math.round((completedCount / habits.length) * 100);
    
    const duration = 1500;
    const steps = 60;
    const interval = duration / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      
      setAnimatedSmokeDays(Math.floor(smokeFreeDays * eased));
      setAnimatedWeight(Math.floor(100 - (100 - currentWeight) * eased));
      setCompletionRate(Math.floor(rate * eased));
      
      if (step >= steps) {
        clearInterval(timer);
        setAnimatedSmokeDays(smokeFreeDays);
        setAnimatedWeight(currentWeight);
        setCompletionRate(rate);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [smokeFreeDays, currentWeight, habits]);

  const weightProgress = ((100 - targetWeight) - (animatedWeight - targetWeight)) / (100 - targetWeight);
  const weightPercent = Math.round(weightProgress * 100);

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const completed = [true, true, false, true, true, false, true];

  return (
    <div className="habit-section">
      <div className="habit-header">
        <div>
          <h2 className="habit-title">
            <span>🏔️</span> Apex Habit Tracker
          </h2>
          <p className="habit-date">{date} • Week {weekNumber}</p>
        </div>
        
        <div className="completion-badge">
          <div className="completion-label">Daily Completion</div>
          <div className="completion-value" style={{ color: '#22c55e' }}>{completionRate}%</div>
        </div>
      </div>

      <div className="habit-grid">
        <div className="habits-list">
          <h3 className="column-title">Today's Habits</h3>
          {habits.map((habit, index) => (
            <HabitCard key={habit.name} habit={habit} index={index} />
          ))}
        </div>

        <div className="stats-column">
          <h3 className="column-title">Key Metrics</h3>
          
          <StatCard
            icon="🔥"
            title="Smoke Free Streak"
            value={`${animatedSmokeDays} days`}
            subtitle="Keep the fire burning!"
            color="#f97316"
            delay={0}
          />
          
          <div className="weight-card" style={{ animationDelay: '0.1s' }}>
            <div className="weight-header">
              <div>
                <div className="weight-title">Weight Progress</div>
                <div className="weight-value">{animatedWeight}kg → {targetWeight}kg</div>
              </div>
              <div className="weight-percent">
                <div className="percent-value" style={{ color: '#10b981' }}>{weightPercent}%</div>
                <div className="percent-label">on track</div>
              </div>
            </div>
            
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${weightPercent}%` }}
              />
            </div>
          </div>
          
          <div className="energy-card" style={{ animationDelay: '0.2s' }}>
            <div className="energy-title">⚡ Energy Level</div>
            
            <div className="energy-bars">
              {Array.from({ length: 10 }, (_, i) => (
                <div
                  key={i}
                  className={`energy-bar ${i < energyLevel ? 'filled' : ''}`}
                  style={{ animationDelay: `${0.3 + i * 0.05}s` }}
                />
              ))}
            </div>
            
            <div className="energy-level">
              {energyLevel}/10 - {energyLevel >= 7 ? 'Great!' : energyLevel >= 5 ? 'Good' : 'Rest needed'}
            </div>
          </div>
          
          <div className="weekly-card" style={{ animationDelay: '0.3s' }}>
            <div className="weekly-title">📅 This Week</div>
            
            <div className="weekly-days">
              {days.map((day, i) => (
                <div key={i} className="day-item">
                  <div className={`day-circle ${completed[i] ? 'completed' : ''}`}>
                    {completed[i] && '✓'}
                  </div>
                  <div className="day-label">{day}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <p className="habit-quote">
        "We are what we repeatedly do. Excellence, then, is not an act, but a habit."
      </p>
    </div>
  );
};

interface HabitCardProps {
  habit: Habit;
  index: number;
}

const HabitCard: FC<HabitCardProps> = ({ habit, index }) => {
  return (
    <div 
      className={`habit-card ${habit.completed ? 'completed' : ''}`}
      style={{ 
        borderColor: habit.completed ? habit.color : 'rgba(255,255,255,0.1)',
        animationDelay: `${index * 0.1}s`
      }}
    >
      <div 
        className="habit-icon"
        style={{ background: habit.completed ? habit.color : 'rgba(255,255,255,0.1)' }}
      >
        {habit.icon}
      </div>
      
      <div className="habit-info">
        <div className="habit-name">{habit.name}</div>
        <div className="habit-streak">🔥 {habit.streak} day streak</div>
      </div>
      
      <div 
        className="habit-check"
        style={{ 
          borderColor: habit.completed ? habit.color : '#64748b',
          background: habit.completed ? habit.color : 'transparent'
        }}
      >
        {habit.completed && '✓'}
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: string;
  title: string;
  value: string;
  subtitle: string;
  color: string;
  delay: number;
}

const StatCard: FC<StatCardProps> = ({ icon, title, value, subtitle, color, delay }) => {
  return (
    <div 
      className="stat-card"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="stat-card-header">
        <span className="stat-card-icon">{icon}</span>
        <span className="stat-card-title">{title}</span>
      </div>
      
      <div 
        className="stat-card-value"
        style={{ color, textShadow: `0 0 40px ${color}40` }}
      >
        {value}
      </div>
      
      <div className="stat-card-subtitle">{subtitle}</div>
    </div>
  );
};
