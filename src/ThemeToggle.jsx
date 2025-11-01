// ThemeToggle.js
import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <button onClick={toggleTheme} className="theme-toggle-button">
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
        <div className="text-center-container">
        </div>
    </div>
);
};

export default ThemeToggle;