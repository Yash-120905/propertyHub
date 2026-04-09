import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from './Toast';

const Navbar = ({ onSearch, onToggleTheme, theme }) => {
    const { user, logout } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [favoriteCount, setFavoriteCount] = useState(0);
    const dropdownRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    // Listen for favorite count updates
    useEffect(() => {
        const updateCount = () => {
            const count = parseInt(localStorage.getItem('favoriteCount') || '0');
            setFavoriteCount(count);
        };
        updateCount();
        window.addEventListener('favoritesUpdated', updateCount);
        return () => window.removeEventListener('favoritesUpdated', updateCount);
    }, []);

    const handleSearch = () => {
        if (onSearch) onSearch(searchValue.trim());
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSearch();
    };

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
        showToast('Logged out successfully!', 'success');
        navigate('/');
    };

    const initials = user ? (user.firstName[0] + user.lastName[0]).toUpperCase() : '';

    return (
        <nav className="navbar" role="navigation" aria-label="Main navigation">
            <div className="nav-container">
                <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>
                    <i className="fas fa-home"></i>
                    <span>PropertyHub</span>
                </Link>

                <div className="nav-search" role="search">
                    <input
                        type="text"
                        placeholder="Search properties by location..."
                        className="search-input"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        aria-label="Search properties"
                    />
                    <button className="search-btn" onClick={handleSearch} aria-label="Search">
                        <i className="fas fa-search"></i>
                    </button>
                </div>

                <div className="nav-actions">
                    <button className="nav-btn" aria-label="View favorites"
                        onClick={() => {
                            if (onSearch) onSearch('__favorites__');
                        }}
                    >
                        <i className="fas fa-heart"></i>
                        <span>{favoriteCount}</span>
                    </button>

                    <button className="nav-btn" aria-label="Post a new property"
                        onClick={() => {
                            if (!user) {
                                showToast('Please login to post a property', 'error');
                                navigate('/login');
                                return;
                            }
                            window.dispatchEvent(new Event('openPostModal'));
                        }}
                    >
                        <i className="fas fa-plus"></i> Post Property
                    </button>

                    <button
                        className="nav-btn theme-toggle-btn"
                        onClick={onToggleTheme}
                        aria-label="Toggle dark mode"
                    >
                        <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
                    </button>

                    {!user ? (
                        <Link to="/login" className="nav-btn" aria-label="Login or Sign up">
                            <i className="fas fa-sign-in-alt"></i> Login
                        </Link>
                    ) : (
                        <div className="user-menu" ref={dropdownRef}>
                            <button
                                className="user-avatar-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setDropdownOpen(!dropdownOpen);
                                }}
                                aria-label="User menu"
                            >
                                <div className="user-avatar-circle">{initials}</div>
                                <span>{user.firstName}</span>
                                <i className="fas fa-chevron-down" style={{ fontSize: '0.625rem' }}></i>
                            </button>
                            <div className={`user-dropdown ${dropdownOpen ? 'active' : ''}`}>
                                <div className="user-dropdown-header">
                                    <p>{user.firstName} {user.lastName}</p>
                                    <span>{user.email}</span>
                                </div>
                                <button className="user-dropdown-item" onClick={() => {
                                    showToast('Profile page coming soon!', 'success');
                                    setDropdownOpen(false);
                                }}>
                                    <i className="fas fa-user"></i> My Profile
                                </button>
                                <button className="user-dropdown-item" onClick={() => {
                                    showToast('My Listings page coming soon!', 'success');
                                    setDropdownOpen(false);
                                }}>
                                    <i className="fas fa-building"></i> My Listings
                                </button>
                                <button className="user-dropdown-item logout" onClick={handleLogout}>
                                    <i className="fas fa-sign-out-alt"></i> Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
