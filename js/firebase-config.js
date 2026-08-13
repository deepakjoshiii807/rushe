// Firebase Configuration for RUSHÉ
// Using Authentication only (no Firestore required)

const firebaseConfig = {
    apiKey: "AIzaSyCDSxzktwbNP5-R0koMAK558FhzAujryVA",
    authDomain: "rushe-12a2f.firebaseapp.com",
    projectId: "rushe-12a2f",
    storageBucket: "rushe-12a2f.firebasestorage.app",
    messagingSenderId: "965185795856",
    appId: "1:965185795856:web:5b567f3f948811f2955795"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = firebase.auth();

// Configure auth settings
auth.useDeviceLanguage();

// Google Auth Provider
const googleProvider = new firebase.auth.GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');

// Export for use in other files
window.firebaseAuth = auth;
window.googleProvider = googleProvider;

// Simple admin users list (you can add emails here)
const ADMIN_EMAILS = [
    'your-email@gmail.com', // Replace with your actual email
    'admin@rushe.com'
];

// Auth state observer
auth.onAuthStateChanged((user) => {
    if (user) {
        // User is signed in
        console.log('User signed in:', user.email);
        
        // Check if user is admin
        const isAdmin = ADMIN_EMAILS.includes(user.email.toLowerCase());
        
        // Store user info in localStorage
        const userData = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || user.email.split('@')[0],
            photoURL: user.photoURL,
            emailVerified: user.emailVerified,
            role: isAdmin ? 'admin' : 'user',
            lastLoginAt: new Date().toISOString()
        };
        
        localStorage.setItem('rushe_user', JSON.stringify(userData));
        
        // Redirect to intended page or home
        const redirectUrl = sessionStorage.getItem('rushe_redirect_after_login') || 'index.html';
        sessionStorage.removeItem('rushe_redirect_after_login');
        
        // Don't redirect if already on login page to avoid loops
        if (!window.location.pathname.includes('login.html')) {
            return;
        }
        
        // Redirect based on role
        if (isAdmin) {
            window.location.href = 'admin.html';
        } else {
            window.location.href = redirectUrl;
        }
        
    } else {
        // User is signed out
        console.log('User signed out');
        localStorage.removeItem('rushe_user');
        
        // Redirect to login if on protected page
        const currentPage = window.location.pathname;
        const protectedPages = ['account.html', 'admin.html'];
        
        if (protectedPages.some(page => currentPage.includes(page))) {
            sessionStorage.setItem('rushe_redirect_after_login', currentPage);
            window.location.href = 'login.html';
        }
    }
});

// Helper function to check if user is admin
function checkAdminStatus() {
    const user = auth.currentUser;
    if (!user) return false;
    return ADMIN_EMAILS.includes(user.email.toLowerCase());
}

// Helper function to get current user
function getCurrentUser() {
    return auth.currentUser;
}

// Helper function to check if user is signed in
function isUserSignedIn() {
    return !!auth.currentUser;
}

// Helper function to get user from localStorage
function getStoredUser() {
    try {
        const userData = localStorage.getItem('rushe_user');
        return userData ? JSON.parse(userData) : null;
    } catch (error) {
        console.error('Error parsing stored user:', error);
        return null;
    }
}

// Export helper functions
window.checkAdminStatus = checkAdminStatus;
window.getCurrentUser = getCurrentUser;
window.isUserSignedIn = isUserSignedIn;
window.getStoredUser = getStoredUser;