import type { FC } from 'react';
import './Header.css';

export const Header: FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🏔️</span>
          <h1 className="logo-text">Apex Dashboard</h1>
        </div>
        <p className="tagline">Your personal command center</p>
      </div>
    </header>
  );
};
