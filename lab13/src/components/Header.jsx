import { useState } from 'react';
import ClockWidget from './ClockWidget';
import ThemeToggle from './ThemeToggle';

function Header() {
  const [showClock, setShowClock] = useState(true);

  return (
    <header className="header">
      <div className="header-brand">
        <h1>Study Planner</h1>
        <p className="muted">CS-301L Lab 13 — Hooks, Custom Hooks &amp; Context API</p>
      </div>

      <div className="header-actions">
        <label className="checkbox-inline">
          <input
            type="checkbox"
            checked={showClock}
            onChange={(event) => setShowClock(event.target.checked)}
          />
          <span>Show clock</span>
        </label>

        {showClock && <ClockWidget />}
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;
