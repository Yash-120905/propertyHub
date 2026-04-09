import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

const Login = () => {
    const { user, login, register } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('login');
    const [submitting, setSubmitting] = useState(false);

    // Login form
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [loginErrors, setLoginErrors] = useState({});

    // Signup form
    const [signupData, setSignupData] = useState({
        firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: ''
    });
    const [signupErrors, setSignupErrors] = useState({});
    const [agreeTerms, setAgreeTerms] = useState(false);

    // Password visibility
    const [showLoginPass, setShowLoginPass] = useState(false);
    const [showSignupPass, setShowSignupPass] = useState(false);

    // Redirect if already logged in
    useEffect(() => {
        if (user) navigate('/');
    }, [user, navigate]);

    // Theme
    useEffect(() => {
        const savedTheme = localStorage.getItem('propertyHubTheme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }, []);

    // Password strength
    const getPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 6) strength++;
        if (password.length >= 10) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        const levels = [
            { text: 'Weak', color: '#ef4444' },
            { text: 'Weak', color: '#ef4444' },
            { text: 'Fair', color: '#f59e0b' },
            { text: 'Good', color: '#3b82f6' },
            { text: 'Strong', color: '#10b981' },
            { text: 'Strong', color: '#10b981' }
        ];

        return {
            percent: (strength / 5) * 100,
            ...levels[strength]
        };
    };

    const switchTab = (tab) => {
        setActiveTab(tab);
        setLoginErrors({});
        setSignupErrors({});
    };

    // ==================== LOGIN ==================== //
    const validateLogin = () => {
        const errors = {};
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)) errors.email = true;
        if (!loginData.password || loginData.password.length < 6) errors.password = true;
        setLoginErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!validateLogin()) {
            showToast('Please fix the errors in the form', 'error');
            return;
        }
        setSubmitting(true);
        try {
            const data = await login(loginData.email, loginData.password);
            showToast(data.message, 'success');
            setTimeout(() => navigate('/'), 500);
        } catch (error) {
            showToast(error.response?.data?.message || 'Login failed', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    // ==================== SIGNUP ==================== //
    const validateSignup = () => {
        const errors = {};
        if (!signupData.firstName.trim()) errors.firstName = true;
        if (!signupData.lastName.trim()) errors.lastName = true;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupData.email)) errors.email = true;
        if (!/^[0-9]{10}$/.test(signupData.phone)) errors.phone = true;
        if (!signupData.password || signupData.password.length < 6) errors.password = true;
        if (signupData.confirmPassword !== signupData.password) errors.confirmPassword = true;
        if (!agreeTerms) {
            showToast('Please agree to the Terms of Service', 'error');
            errors.terms = true;
        }
        setSignupErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        if (!validateSignup()) {
            showToast('Please fix the errors in the form', 'error');
            return;
        }
        setSubmitting(true);
        try {
            const data = await register({
                firstName: signupData.firstName,
                lastName: signupData.lastName,
                email: signupData.email,
                phone: signupData.phone,
                password: signupData.password
            });
            showToast(data.message, 'success');
            setTimeout(() => navigate('/'), 500);
        } catch (error) {
            showToast(error.response?.data?.message || 'Registration failed', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    const strength = getPasswordStrength(signupData.password);

    return (
        <div className="auth-page">
            {/* Animated Background */}
            <div className="auth-bg">
                <div className="auth-bg-shape shape-1"></div>
                <div className="auth-bg-shape shape-2"></div>
                <div className="auth-bg-shape shape-3"></div>
            </div>

            <div className="auth-container">
                {/* Left Panel - Branding */}
                <div className="auth-branding">
                    <div className="auth-branding-content">
                        <Link to="/" className="auth-logo" style={{ textDecoration: 'none' }}>
                            <i className="fas fa-home"></i>
                            <span>PropertyHub</span>
                        </Link>
                        <h1>Find Your Dream Home</h1>
                        <p>Join thousands of users who trust PropertyHub to find their perfect rental property.</p>

                        <div className="auth-features">
                            <div className="auth-feature-item">
                                <div className="auth-feature-icon"><i className="fas fa-search"></i></div>
                                <div>
                                    <h4>Search Properties</h4>
                                    <p>Browse thousands of verified listings</p>
                                </div>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-icon"><i className="fas fa-heart"></i></div>
                                <div>
                                    <h4>Save Favorites</h4>
                                    <p>Bookmark properties you love</p>
                                </div>
                            </div>
                            <div className="auth-feature-item">
                                <div className="auth-feature-icon"><i className="fas fa-building"></i></div>
                                <div>
                                    <h4>List Your Property</h4>
                                    <p>Reach millions of potential tenants</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Forms */}
                <div className="auth-forms">
                    <div className="auth-form-wrapper">
                        {/* Tab Switcher */}
                        <div className="auth-tabs">
                            <button className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
                                onClick={() => switchTab('login')}>Login</button>
                            <button className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`}
                                onClick={() => switchTab('signup')}>Sign Up</button>
                            <div className="auth-tab-indicator"
                                style={{ transform: activeTab === 'signup' ? 'translateX(100%)' : 'translateX(0)' }}></div>
                        </div>

                        {/* Login Form */}
                        <form className={`auth-form ${activeTab === 'login' ? 'active' : ''}`}
                            onSubmit={handleLogin} noValidate>
                            <div className="auth-form-header">
                                <h2>Welcome back!</h2>
                                <p>Enter your credentials to access your account</p>
                            </div>

                            <div className={`form-group ${loginErrors.email ? 'invalid' : ''}`}>
                                <label htmlFor="loginEmail">Email Address</label>
                                <div className="input-icon-wrapper">
                                    <i className="fas fa-envelope"></i>
                                    <input type="email" id="loginEmail" placeholder="you@example.com"
                                        value={loginData.email}
                                        onChange={(e) => {
                                            setLoginData({...loginData, email: e.target.value});
                                            setLoginErrors({...loginErrors, email: false});
                                        }} />
                                </div>
                                <span className="form-error">Enter a valid email address</span>
                            </div>

                            <div className={`form-group ${loginErrors.password ? 'invalid' : ''}`}>
                                <label htmlFor="loginPassword">Password</label>
                                <div className="input-icon-wrapper">
                                    <i className="fas fa-lock"></i>
                                    <input type={showLoginPass ? 'text' : 'password'} id="loginPassword"
                                        placeholder="Enter your password" minLength="6"
                                        value={loginData.password}
                                        onChange={(e) => {
                                            setLoginData({...loginData, password: e.target.value});
                                            setLoginErrors({...loginErrors, password: false});
                                        }} />
                                    <button type="button" className="password-toggle"
                                        onClick={() => setShowLoginPass(!showLoginPass)}>
                                        <i className={`fas ${showLoginPass ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                                <span className="form-error">Password must be at least 6 characters</span>
                            </div>

                            <div className="form-options">
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Remember me</span>
                                </label>
                                <a href="#" className="forgot-link" onClick={(e) => {
                                    e.preventDefault();
                                    showToast('Password reset is not available in this demo', 'error');
                                }}>Forgot password?</a>
                            </div>

                            <button type="submit" className="btn btn-primary btn-full auth-submit-btn" disabled={submitting}>
                                <i className="fas fa-sign-in-alt"></i> {submitting ? 'Logging in...' : 'Login'}
                            </button>

                            <p className="auth-switch-text">
                                Don't have an account?{' '}
                                <a href="#" onClick={(e) => { e.preventDefault(); switchTab('signup'); }}>Sign up</a>
                            </p>
                        </form>

                        {/* Signup Form */}
                        <form className={`auth-form ${activeTab === 'signup' ? 'active' : ''}`}
                            onSubmit={handleSignup} noValidate>
                            <div className="auth-form-header">
                                <h2>Create Account</h2>
                                <p>Fill in the details to get started</p>
                            </div>

                            <div className="form-row">
                                <div className={`form-group ${signupErrors.firstName ? 'invalid' : ''}`}>
                                    <label htmlFor="signupFirstName">First Name</label>
                                    <div className="input-icon-wrapper">
                                        <i className="fas fa-user"></i>
                                        <input type="text" id="signupFirstName" placeholder="First name"
                                            value={signupData.firstName}
                                            onChange={(e) => {
                                                setSignupData({...signupData, firstName: e.target.value});
                                                setSignupErrors({...signupErrors, firstName: false});
                                            }} />
                                    </div>
                                    <span className="form-error">Enter your first name</span>
                                </div>
                                <div className={`form-group ${signupErrors.lastName ? 'invalid' : ''}`}>
                                    <label htmlFor="signupLastName">Last Name</label>
                                    <div className="input-icon-wrapper">
                                        <i className="fas fa-user"></i>
                                        <input type="text" id="signupLastName" placeholder="Last name"
                                            value={signupData.lastName}
                                            onChange={(e) => {
                                                setSignupData({...signupData, lastName: e.target.value});
                                                setSignupErrors({...signupErrors, lastName: false});
                                            }} />
                                    </div>
                                    <span className="form-error">Enter your last name</span>
                                </div>
                            </div>

                            <div className={`form-group ${signupErrors.email ? 'invalid' : ''}`}>
                                <label htmlFor="signupEmail">Email Address</label>
                                <div className="input-icon-wrapper">
                                    <i className="fas fa-envelope"></i>
                                    <input type="email" id="signupEmail" placeholder="you@example.com"
                                        value={signupData.email}
                                        onChange={(e) => {
                                            setSignupData({...signupData, email: e.target.value});
                                            setSignupErrors({...signupErrors, email: false});
                                        }} />
                                </div>
                                <span className="form-error">Enter a valid email address</span>
                            </div>

                            <div className={`form-group ${signupErrors.phone ? 'invalid' : ''}`}>
                                <label htmlFor="signupPhone">Phone Number</label>
                                <div className="input-icon-wrapper">
                                    <i className="fas fa-phone"></i>
                                    <input type="tel" id="signupPhone" placeholder="9876543210"
                                        value={signupData.phone}
                                        onChange={(e) => {
                                            setSignupData({...signupData, phone: e.target.value});
                                            setSignupErrors({...signupErrors, phone: false});
                                        }} />
                                </div>
                                <span className="form-error">Enter a valid 10-digit phone number</span>
                            </div>

                            <div className={`form-group ${signupErrors.password ? 'invalid' : ''}`}>
                                <label htmlFor="signupPassword">Password</label>
                                <div className="input-icon-wrapper">
                                    <i className="fas fa-lock"></i>
                                    <input type={showSignupPass ? 'text' : 'password'} id="signupPassword"
                                        placeholder="Create a password" minLength="6"
                                        value={signupData.password}
                                        onChange={(e) => {
                                            setSignupData({...signupData, password: e.target.value});
                                            setSignupErrors({...signupErrors, password: false});
                                        }} />
                                    <button type="button" className="password-toggle"
                                        onClick={() => setShowSignupPass(!showSignupPass)}>
                                        <i className={`fas ${showSignupPass ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                    </button>
                                </div>
                                <span className="form-error">Password must be at least 6 characters</span>
                                {signupData.password && (
                                    <div className="password-strength">
                                        <div className="strength-bar">
                                            <div className="strength-fill"
                                                style={{ width: `${strength.percent}%`, backgroundColor: strength.color }}></div>
                                        </div>
                                        <span className="strength-text" style={{ color: strength.color }}>{strength.text}</span>
                                    </div>
                                )}
                            </div>

                            <div className={`form-group ${signupErrors.confirmPassword ? 'invalid' : ''}`}>
                                <label htmlFor="signupConfirmPassword">Confirm Password</label>
                                <div className="input-icon-wrapper">
                                    <i className="fas fa-lock"></i>
                                    <input type="password" id="signupConfirmPassword" placeholder="Confirm your password"
                                        value={signupData.confirmPassword}
                                        onChange={(e) => {
                                            setSignupData({...signupData, confirmPassword: e.target.value});
                                            setSignupErrors({...signupErrors, confirmPassword: false});
                                        }} />
                                </div>
                                <span className="form-error">Passwords do not match</span>
                            </div>

                            <label className="checkbox-label terms-checkbox">
                                <input type="checkbox" checked={agreeTerms}
                                    onChange={(e) => setAgreeTerms(e.target.checked)} />
                                <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></span>
                            </label>

                            <button type="submit" className="btn btn-primary btn-full auth-submit-btn" disabled={submitting}>
                                <i className="fas fa-user-plus"></i> {submitting ? 'Creating Account...' : 'Create Account'}
                            </button>

                            <p className="auth-switch-text">
                                Already have an account?{' '}
                                <a href="#" onClick={(e) => { e.preventDefault(); switchTab('login'); }}>Login</a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
