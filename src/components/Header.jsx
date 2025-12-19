import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Icon } from 'semantic-ui-react';

const Header = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="app-header">
            {/* Left corner logo: Azure */}
            <div className="header-logo-left">
                <img src="/azure-3d.png" alt="Microsoft Azure" className="logo-3d" />
            </div>

            <div className="title-container">
                <h1 className="app-title">Cloud Quiz Prep</h1>
                <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle Dark Mode">
                    {theme === 'light' ? <Icon name="moon" /> : <Icon name="sun" />}
                </button>
            </div>

            {/* Right corner logo: AWS */}
            <div className="header-logo-right">
                <img src="/aws-3d.png" alt="AWS" className="logo-3d" />
            </div>
        </header>
    );
};

export default Header;
