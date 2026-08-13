// Auth Guard - local-only version (no Firebase)
// Checks localStorage for a session set by auth.js

(function () {
    'use strict';

    // Don't guard the login pages themselves
    const path = window.location.pathname;
    if (path.includes('login.html') || path.includes('login-simple.html')) {
        return;
    }

    // Read the session
    const user = localStorage.getItem('rushe_user');

    if (!user) {
        // Not logged in — save destination and redirect
        sessionStorage.setItem('rushe_redirect_after_login', window.location.href);
        window.location.href = 'login.html';
        return;
    }

    // Logged in — fade the page in nicely
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease-out';

    document.addEventListener('DOMContentLoaded', function () {
        document.body.style.opacity = '1';
    });

    // Sign-out in another tab
    window.addEventListener('storage', function (e) {
        if (e.key === 'rushe_user' && !e.newValue) {
            window.location.href = 'login.html';
        }
    });
})();
