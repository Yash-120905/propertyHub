import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider, useToast } from './components/Toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import './App.css';

const BackToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 400);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <button
            className={`back-to-top ${visible ? 'visible' : ''}`}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
        >
            <i className="fas fa-chevron-up"></i>
        </button>
    );
};

const AppContent = () => {
    const { showToast } = useToast();
    const [theme, setTheme] = useState(localStorage.getItem('propertyHubTheme') || 'light');
    const [searchTrigger, setSearchTrigger] = useState(undefined);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        localStorage.setItem('propertyHubTheme', next);
        showToast(`${next === 'dark' ? '🌙 Dark' : '☀️ Light'} mode activated`, 'success');
    };

    const handleNavSearch = useCallback((value) => {
        setSearchTrigger(value);
        // Reset after setting so next identical search also triggers
        setTimeout(() => setSearchTrigger(undefined), 100);
    }, []);

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="*" element={
                    <>
                        <Navbar onSearch={handleNavSearch} onToggleTheme={toggleTheme} theme={theme} />
                        <Home searchTrigger={searchTrigger} />
                        <BackToTop />
                    </>
                } />
            </Routes>
        </Router>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <ToastProvider>
                <AppContent />
            </ToastProvider>
        </AuthProvider>
    );
};

export default App;
