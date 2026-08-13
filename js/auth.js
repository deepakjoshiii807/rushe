// Local-only authentication for showcase/localhost purposes
// No Firebase — uses localStorage to simulate sessions

document.addEventListener('DOMContentLoaded', function () {

    const loginForm      = document.getElementById('login-form');
    const registerForm   = document.getElementById('register-form');
    const signInBtn      = document.getElementById('sign-in-btn');
    const registerBtn    = document.getElementById('register-btn');
    const googleSignInBtn = document.getElementById('google-signin-btn');
    const toggleFormText = document.getElementById('toggle-form');
    const forgotPasswordLink = document.getElementById('forgot-password');

    let isLoginMode = true;

    // ── helpers ──────────────────────────────────────────────────────────────

    function getUsers() {
        return JSON.parse(localStorage.getItem('rushe_users') || '[]');
    }

    function saveUsers(users) {
        localStorage.setItem('rushe_users', JSON.stringify(users));
    }

    function setSession(user) {
        // preserve existing createdAt if re-logging in
        const existing = JSON.parse(localStorage.getItem('rushe_user') || 'null');
        localStorage.setItem('rushe_user', JSON.stringify({
            uid:         user.email,
            displayName: user.name,
            email:       user.email,
            createdAt:   (existing && existing.email === user.email && existing.createdAt)
                            ? existing.createdAt
                            : new Date().toISOString()
        }));
    }

    function redirectAfterLogin() {
        const dest = sessionStorage.getItem('rushe_redirect_after_login') || 'index.html';
        sessionStorage.removeItem('rushe_redirect_after_login');
        window.location.href = dest;
    }

    // ── form toggle ──────────────────────────────────────────────────────────

    function toggleAuthMode() {
        isLoginMode = !isLoginMode;

        if (isLoginMode) {
            loginForm.style.display    = 'block';
            registerForm.style.display = 'none';
            toggleFormText.innerHTML   =
                `Don't have an account? <a href="#" class="auth-link" id="show-register">Create one</a>`;
        } else {
            loginForm.style.display    = 'none';
            registerForm.style.display = 'block';
            toggleFormText.innerHTML   =
                `Already have an account? <a href="#" class="auth-link" id="show-login">Sign in</a>`;
        }

        toggleFormText.querySelector('a').addEventListener('click', (e) => {
            e.preventDefault();
            toggleAuthMode();
        });

        clearErrors();
    }

    document.getElementById('show-register').addEventListener('click', (e) => {
        e.preventDefault();
        toggleAuthMode();
    });

    // ── sign in ──────────────────────────────────────────────────────────────

    signInBtn.addEventListener('click', () => {
        const email    = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        if (!validateLoginForm(email, password)) return;

        setLoading(signInBtn, true);

        setTimeout(() => {
            const users = getUsers();
            const user  = users.find(u => u.email === email && u.password === password);

            if (user) {
                setSession(user);
                showToast('Welcome back to RUSHÉ!', 'success');
                setTimeout(redirectAfterLogin, 900);
            } else {
                // Check if email exists to give a helpful message
                const emailExists = users.find(u => u.email === email);
                if (emailExists) {
                    showToast('Incorrect password. Please try again.', 'error');
                    showFieldError('password-error', 'Incorrect password');
                } else {
                    showToast('No account found with this email.', 'error');
                    showFieldError('email-error', 'No account found with this email');
                }
                setLoading(signInBtn, false);
            }
        }, 600); // slight delay to feel real
    });

    // ── register ─────────────────────────────────────────────────────────────

    registerBtn.addEventListener('click', () => {
        const name            = document.getElementById('reg-name').value.trim();
        const email           = document.getElementById('reg-email').value.trim();
        const password        = document.getElementById('reg-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        if (!validateRegisterForm(name, email, password, confirmPassword)) return;

        setLoading(registerBtn, true);

        setTimeout(() => {
            const users = getUsers();

            if (users.find(u => u.email === email)) {
                showToast('An account with this email already exists.', 'error');
                showFieldError('reg-email-error', 'Email already registered');
                setLoading(registerBtn, false);
                return;
            }

            users.push({ name, email, password });
            saveUsers(users);
            setSession({ name, email });
            showToast('Account created! Welcome to RUSHÉ!', 'success');
            setTimeout(redirectAfterLogin, 900);
        }, 600);
    });

    // ── Google (mock) ─────────────────────────────────────────────────────────

    googleSignInBtn.addEventListener('click', () => {
        setLoading(googleSignInBtn, true);

        setTimeout(() => {
            // Simulate a Google sign-in with a demo account
            const mockUser = { name: 'Google User', email: 'google@demo.rushe' };
            const users    = getUsers();

            if (!users.find(u => u.email === mockUser.email)) {
                users.push({ ...mockUser, password: '' });
                saveUsers(users);
            }

            setSession(mockUser);
            showToast('Welcome to RUSHÉ!', 'success');
            setTimeout(redirectAfterLogin, 900);
        }, 700);
    });

    // ── forgot password ───────────────────────────────────────────────────────

    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        const email = prompt('Enter your email address to reset your password:');
        if (!email) return;

        const users = getUsers();
        if (users.find(u => u.email === email)) {
            showToast('Password reset link sent! (demo — check console)', 'success');
            console.info('[RUSHÉ demo] Password reset requested for:', email);
        } else {
            showToast('No account found with that email.', 'error');
        }
    });

    // ── enter key ────────────────────────────────────────────────────────────

    document.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            isLoginMode ? signInBtn.click() : registerBtn.click();
        }
    });

    // ── validation ────────────────────────────────────────────────────────────

    function validateLoginForm(email, password) {
        clearErrors();
        let ok = true;

        if (!email) {
            showFieldError('email-error', 'Email is required');
            ok = false;
        } else if (!isValidEmail(email)) {
            showFieldError('email-error', 'Please enter a valid email');
            ok = false;
        }

        if (!password) {
            showFieldError('password-error', 'Password is required');
            ok = false;
        }

        return ok;
    }

    function validateRegisterForm(name, email, password, confirmPassword) {
        clearErrors();
        let ok = true;

        if (!name) {
            showFieldError('name-error', 'Full name is required');
            ok = false;
        }

        if (!email) {
            showFieldError('reg-email-error', 'Email is required');
            ok = false;
        } else if (!isValidEmail(email)) {
            showFieldError('reg-email-error', 'Please enter a valid email');
            ok = false;
        }

        if (!password) {
            showFieldError('reg-password-error', 'Password is required');
            ok = false;
        } else if (password.length < 6) {
            showFieldError('reg-password-error', 'Password must be at least 6 characters');
            ok = false;
        }

        if (password !== confirmPassword) {
            showFieldError('confirm-password-error', 'Passwords do not match');
            ok = false;
        }

        return ok;
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(el => (el.textContent = ''));
        document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));
    }

    function showFieldError(errorId, message) {
        const errorEl = document.getElementById(errorId);
        errorEl.textContent = message;
        // Walk back to find the input (sibling before the underline div)
        const group = errorEl.closest('.form-group');
        if (group) group.querySelector('.form-input').classList.add('error');
    }

    // ── loading state ─────────────────────────────────────────────────────────

    function setLoading(button, isLoading) {
        if (isLoading) {
            button.classList.add('loading');
            button.querySelector('span').textContent = 'Please wait...';
        } else {
            button.classList.remove('loading');
            if (button === signInBtn)       button.querySelector('span').textContent = 'Sign In';
            else if (button === registerBtn) button.querySelector('span').textContent = 'Create Account';
            else                             button.querySelector('span').textContent = 'Continue with Google';
        }
    }

    // ── toast ─────────────────────────────────────────────────────────────────

    function showToast(message, type = 'info') {
        let container = document.getElementById('toastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id        = 'toastContainer';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span>${message}</span>`;
        container.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add('show'));

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
});
