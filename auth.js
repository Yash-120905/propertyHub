//  AUTH PAGE LOGIC  //

class AuthManager {
    constructor() {
        this.init();
    }

    init() {
        this.cacheElements();
        this.attachEventListeners();
        this.initTheme();
        this.checkExistingSession();
    }

    cacheElements() {
        // Tabs
        this.loginTab = document.getElementById('loginTab');
        this.signupTab = document.getElementById('signupTab');
        this.tabIndicator = document.getElementById('tabIndicator');

        // Forms
        this.loginForm = document.getElementById('loginForm');
        this.signupForm = document.getElementById('signupForm');

        // Login fields
        this.loginEmail = document.getElementById('loginEmail');
        this.loginPassword = document.getElementById('loginPassword');
        this.rememberMe = document.getElementById('rememberMe');

        // Signup fields
        this.signupFirstName = document.getElementById('signupFirstName');
        this.signupLastName = document.getElementById('signupLastName');
        this.signupEmail = document.getElementById('signupEmail');
        this.signupPhone = document.getElementById('signupPhone');
        this.signupPassword = document.getElementById('signupPassword');
        this.signupConfirmPassword = document.getElementById('signupConfirmPassword');
        this.agreeTerms = document.getElementById('agreeTerms');

        // Password strength
        this.strengthFill = document.getElementById('strengthFill');
        this.strengthText = document.getElementById('strengthText');

        // Toast
        this.toast = document.getElementById('toast');

        // Password toggles
        this.passwordToggles = document.querySelectorAll('.password-toggle');

        // Switch links
        this.goToSignup = document.getElementById('goToSignup');
        this.goToLogin = document.getElementById('goToLogin');
    }

    attachEventListeners() {
        // Tab switching
        this.loginTab.addEventListener('click', () => this.switchTab('login'));
        this.signupTab.addEventListener('click', () => this.switchTab('signup'));
        this.goToSignup.addEventListener('click', (e) => { e.preventDefault(); this.switchTab('signup'); });
        this.goToLogin.addEventListener('click', (e) => { e.preventDefault(); this.switchTab('login'); });

        // Form submissions
        this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        this.signupForm.addEventListener('submit', (e) => this.handleSignup(e));

        // Password visibility toggles
        this.passwordToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const wrapper = toggle.closest('.input-icon-wrapper');
                const input = wrapper.querySelector('input[type="password"], input[type="text"]');
                const icon = toggle.querySelector('i');

                if (input.type === 'password') {
                    input.type = 'text';
                    icon.className = 'fas fa-eye-slash';
                } else {
                    input.type = 'password';
                    icon.className = 'fas fa-eye';
                }
            });
        });

        // Password strength meter
        this.signupPassword.addEventListener('input', () => {
            this.updatePasswordStrength(this.signupPassword.value);
        });

        // Real-time validation clear — remove error on input
        document.querySelectorAll('.form-group input').forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                if (group) group.classList.remove('invalid');
            });
        });

        // Social login buttons (demo)
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const provider = btn.classList.contains('google-btn') ? 'Google' : 'GitHub';
                this.showToast(`${provider} login is not available in this demo`, 'error');
            });
        });

        // Forgot password (demo)
        document.querySelector('.forgot-link')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showToast('Password reset is not available in this demo', 'error');
        });
    }

    // ==================== THEME ==================== //
    initTheme() {
        const savedTheme = localStorage.getItem('propertyHubTheme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    // ==================== SESSION CHECK ==================== //
    checkExistingSession() {
        const user = this.getCurrentUser();
        if (user) {
            // Already logged in, redirect to home
            window.location.href = 'index.html';
        }
    }

    getCurrentUser() {
        try {
            const user = localStorage.getItem('propertyHubUser');
            return user ? JSON.parse(user) : null;
        } catch {
            return null;
        }
    }

    // TAB SWITCHING  //
    switchTab(tab) {
        if (tab === 'login') {
            this.loginTab.classList.add('active');
            this.signupTab.classList.remove('active');
            this.loginForm.classList.add('active');
            this.signupForm.classList.remove('active');
            this.tabIndicator.style.transform = 'translateX(0)';
        } else {
            this.signupTab.classList.add('active');
            this.loginTab.classList.remove('active');
            this.signupForm.classList.add('active');
            this.loginForm.classList.remove('active');
            this.tabIndicator.style.transform = 'translateX(100%)';
        }

        // Clear validation states
        document.querySelectorAll('.form-group').forEach(g => g.classList.remove('invalid'));
    }

    //  PASSWORD STRENGTH //
    updatePasswordStrength(password) {
        let strength = 0;
        let text = '';
        let color = '';

        if (password.length >= 6) strength++;
        if (password.length >= 10) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        switch (strength) {
            case 0:
            case 1:
                text = 'Weak';
                color = '#ef4444';
                break;
            case 2:
                text = 'Fair';
                color = '#f59e0b';
                break;
            case 3:
                text = 'Good';
                color = '#3b82f6';
                break;
            case 4:
            case 5:
                text = 'Strong';
                color = '#10b981';
                break;
        }

        const percent = (strength / 5) * 100;
        this.strengthFill.style.width = `${percent}%`;
        this.strengthFill.style.backgroundColor = color;
        this.strengthText.textContent = password.length > 0 ? text : '';
        this.strengthText.style.color = color;
    }

    // VALIDATION  //
    validateLoginForm() {
        let valid = true;

        // Email
        if (!this.loginEmail.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.loginEmail.value)) {
            this.loginEmail.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        // Password
        if (!this.loginPassword.value || this.loginPassword.value.length < 6) {
            this.loginPassword.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        return valid;
    }

    validateSignupForm() {
        let valid = true;

        // First name
        if (!this.signupFirstName.value.trim()) {
            this.signupFirstName.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        // Last name
        if (!this.signupLastName.value.trim()) {
            this.signupLastName.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        // Email
        if (!this.signupEmail.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.signupEmail.value)) {
            this.signupEmail.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        // Phone
        if (!this.signupPhone.value || !/^[0-9]{10}$/.test(this.signupPhone.value)) {
            this.signupPhone.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        // Password
        if (!this.signupPassword.value || this.signupPassword.value.length < 6) {
            this.signupPassword.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        // Confirm password
        if (this.signupConfirmPassword.value !== this.signupPassword.value) {
            this.signupConfirmPassword.closest('.form-group').classList.add('invalid');
            valid = false;
        }

        // Terms
        if (!this.agreeTerms.checked) {
            this.showToast('Please agree to the Terms of Service', 'error');
            valid = false;
        }

        return valid;
    }

    //  LOGIN //
    handleLogin(e) {
        e.preventDefault();

        if (!this.validateLoginForm()) {
            this.showToast('Please fix the errors in the form', 'error');
            return;
        }

        const email = this.loginEmail.value.trim();
        const password = this.loginPassword.value;

        // Check stored users
        const users = this.getStoredUsers();
        const user = users.find(u => u.email === email);

        if (!user) {
            this.showToast('No account found with this email. Please sign up.', 'error');
            return;
        }

        if (user.password !== password) {
            this.showToast('Incorrect password. Please try again.', 'error');
            return;
        }

        // Login success
        const sessionUser = {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone
        };

        localStorage.setItem('propertyHubUser', JSON.stringify(sessionUser));

        this.showToast(`Welcome back, ${user.firstName}!`, 'success');

        // Redirect after brief delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }

    // ==================== SIGNUP ==================== //
    handleSignup(e) {
        e.preventDefault();

        if (!this.validateSignupForm()) {
            this.showToast('Please fix the errors in the form', 'error');
            return;
        }

        const newUser = {
            firstName: this.signupFirstName.value.trim(),
            lastName: this.signupLastName.value.trim(),
            email: this.signupEmail.value.trim(),
            phone: this.signupPhone.value.trim(),
            password: this.signupPassword.value
        };

        // Check if email already exists
        const users = this.getStoredUsers();
        if (users.find(u => u.email === newUser.email)) {
            this.showToast('An account with this email already exists', 'error');
            return;
        }

        // Store user
        users.push(newUser);
        localStorage.setItem('propertyHubUsers', JSON.stringify(users));

        // Auto-login
        const sessionUser = {
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
            phone: newUser.phone
        };
        localStorage.setItem('propertyHubUser', JSON.stringify(sessionUser));

        this.showToast(`Account created successfully! Welcome, ${newUser.firstName}!`, 'success');

        // Redirect after brief delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1200);
    }

    // ==================== STORAGE ==================== //
    getStoredUsers() {
        try {
            const users = localStorage.getItem('propertyHubUsers');
            return users ? JSON.parse(users) : [];
        } catch {
            return [];
        }
    }

    // ==================== TOAST ==================== //
    showToast(message, type = 'success') {
        this.toast.textContent = message;
        this.toast.className = `toast show ${type}`;
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
}

// ==================== INITIALIZE ==================== //
document.addEventListener('DOMContentLoaded', () => {
    new AuthManager();
});
