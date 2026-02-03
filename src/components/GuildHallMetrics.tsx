import { useEffect, useState, type FC } from 'react';
import './GuildHallMetrics.css';

interface GuildHallMetricsProps {
  members: number;
  revenue: number;
  month: string;
  year: number;
  sessionsHosted: number;
  eventsRun: number;
  avgRating: number;
  goalProgress: number;
}

export const GuildHallMetrics: FC<GuildHallMetricsProps> = ({
  members,
  revenue,
  month,
  year,
  sessionsHosted,
  eventsRun,
  avgRating,
  goalProgress,
}) => {
  const [animatedMembers, setAnimatedMembers] = useState(0);
  const [animatedRevenue, setAnimatedRevenue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const interval = duration / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      
      setAnimatedMembers(Math.floor(members * eased));
      setAnimatedRevenue(Math.floor(revenue * eased));
      
      if (step >= steps) {
        clearInterval(timer);
        setAnimatedMembers(members);
        setAnimatedRevenue(revenue);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [members, revenue]);

  return (
    <div className="guildhall-section">
      <div className="section-header">
        <div className="section-title">
          <span className="title-icon">🏰</span>
          <h2>GuildHall</h2>
        </div>
        <p className="section-subtitle">{month} {year} Performance Report</p>
      </div>

      <div className="metrics-grid">
        <MetricCard
          icon="🎲"
          label="Community Members"
          value={animatedMembers.toLocaleString()}
          subtext="+12 from last month"
          color="#6366f1"
          delay={0}
        />
        
        <MetricCard
          icon="💰"
          label="Total Revenue"
          value={`$${animatedRevenue.toLocaleString()}`}
          subtext="On track for $10K goal"
          color="#10b981"
          delay={0.2}
        />
      </div>

      <div className="stats-row">
        <StatBadge icon="⚔️" label="Sessions" value={sessionsHosted.toString()} />
        <StatBadge icon="🎭" label="Events" value={eventsRun.toString()} />
        <StatBadge icon="⭐" label="Rating" value={avgRating.toString()} />
        <StatBadge icon="🎯" label="Goal" value={`${goalProgress}%`} />
      </div>
    </div>
  );
};

interface MetricCardProps {
  icon: string;
  label: string;
  value: string;
  subtext: string;
  color: string;
  delay: number;
}

const MetricCard: FC<MetricCardProps> = ({ icon, label, value, subtext, color, delay }) => {
  return (
    <div 
      className="metric-card"
      style={{ animationDelay: `${delay}s` }}
    >
      <div 
        className="card-glow"
        style={{ background: `radial-gradient(circle, ${color}20 0%, transparent 70%)` }}
      />
      
      <div className="card-content">
        <div className="card-header">
          <span className="card-icon">{icon}</span>
          <span className="card-label">{label}</span>
        </div>
        
        <div 
          className="card-value"
          style={{ color, textShadow: `0 0 40px ${color}40` }}
        >
          {value}
        </div>
        
        <div className="card-subtext">
          <span className="trend-icon">↗</span>
          <span>{subtext}</span>
        </div>
      </div>
    </div>
  );
};

interface StatBadgeProps {
  icon: string;
  label: string;
  value: string;
}

const StatBadge: FC<StatBadgeProps> = ({ icon, label, value }) => {
  return (
    <div className="stat-badge">
      <span className="stat-icon">{icon}</span>
      <div className="stat-info">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
    </div>
  );
};
