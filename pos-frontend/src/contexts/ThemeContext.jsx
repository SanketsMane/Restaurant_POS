import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        // Check localStorage first, then system preference
        const saved = localStorage.getItem('theme');
        if (saved) {
            return saved === 'dark';
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        
        // Apply theme to document root
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
    };

    const theme = {
        isDarkMode,
        toggleTheme,
        colors: {
            // Brand colors
            primary: isDarkMode ? '#3b82f6' : '#2563eb',
            secondary: isDarkMode ? '#8b5cf6' : '#7c3aed',
            accent: '#f59e0b',
            success: isDarkMode ? '#34d399' : '#10b981',
            warning: '#f59e0b',
            error: isDarkMode ? '#f87171' : '#ef4444',
            info: isDarkMode ? '#60a5fa' : '#3b82f6',
            
            // Background colors
            background: isDarkMode ? '#0f172a' : '#ffffff',
            cardBg: isDarkMode ? '#1e293b' : '#ffffff',
            sidebarBg: isDarkMode ? '#1e293b' : '#f8fafc',
            headerBg: isDarkMode ? '#1e293b' : '#ffffff',
            
            // Interactive elements
            inputBg: isDarkMode ? '#334155' : '#f1f5f9',
            activeBg: isDarkMode ? '#475569' : '#e2e8f0',
            hoverBg: isDarkMode ? '#334155' : '#f1f5f9',
            
            // Text colors
            textPrimary: isDarkMode ? '#f1f5f9' : '#0f172a',
            textSecondary: isDarkMode ? '#cbd5e1' : '#475569',
            textMuted: isDarkMode ? '#94a3b8' : '#64748b',
            
            // Borders and dividers
            border: isDarkMode ? '#475569' : '#e2e8f0',
            divider: isDarkMode ? '#334155' : '#f1f5f9',
            
            // Shadows
            shadow: isDarkMode ? '0 1px 3px 0 rgb(0 0 0 / 0.3), 0 1px 2px -1px rgb(0 0 0 / 0.3)' : '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
            shadowMd: isDarkMode ? '0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3)' : '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            shadowLg: isDarkMode ? '0 10px 15px -3px rgb(0 0 0 / 0.3), 0 4px 6px -4px rgb(0 0 0 / 0.3)' : '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            
            // Gradients
            gradientPrimary: isDarkMode ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' : 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
            gradientSecondary: isDarkMode ? 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' : 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
            gradientAccent: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            gradientHeader: isDarkMode ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' : 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
            
            // Status colors
            statusReady: isDarkMode ? '#22c55e' : '#10b981',
            statusProgress: isDarkMode ? '#f59e0b' : '#d97706',
            statusComplete: isDarkMode ? '#3b82f6' : '#2563eb',
            statusPending: isDarkMode ? '#94a3b8' : '#64748b',
        }
    };

    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    );
};
