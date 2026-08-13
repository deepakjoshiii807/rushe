# Firebase Setup Guide for RUSHÉ

## Overview
RUSHÉ now includes Firebase authentication and Firestore database integration for user management, order storage, and admin functionality.

## Firebase Project Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `rushe-fragrance-store`
4. Enable Google Analytics (optional)
5. Create project

### 2. Enable Authentication
1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable the following providers:
   - **Email/Password** (Enable)
   - **Google** (Enable and configure)
   - For Google: Add your domain to authorized domains

### 3. Create Firestore Database
1. Go to **Firestore Database**
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location close to your users
5. Click "Done"

### 4. Configure Security Rules
Replace the default Firestore rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && 
        exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Orders: users can read their own, admins can read all
    match /orders/{orderId} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow create: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    // Products: everyone can read, only admins can write
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null && 
        exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Admin-only collections
    match /analytics/{document} {
      allow read, write: if request.auth != null && 
        exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### 5. Get Firebase Configuration
1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click "Add app" → Web app
4. Register app with nickname: "RUSHE Web"
5. Copy the configuration object

### 6. Update Firebase Config
Edit `js/firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
    apiKey: "your-api-key-here",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456",
    measurementId: "G-ABCD123456"
};
```

## Database Structure

### Users Collection (`/users/{uid}`)
```javascript
{
  uid: "firebase-auth-uid",
  email: "user@example.com",
  displayName: "John Doe",
  photoURL: "https://...",
  role: "user" | "admin",
  createdAt: Timestamp,
  lastLoginAt: Timestamp,
  preferences: {
    newsletter: false,
    notifications: true
  }
}
```

### Orders Collection (`/orders/{orderId}`)
```javascript
{
  id: "RUSHE-123456",
  userId: "firebase-auth-uid",
  items: [
    {
      id: 1,
      brand: "Tom Ford",
      name: "Oud Wood",
      price: 27075,
      size: "50 ML",
      qty: 1,
      image: "..."
    }
  ],
  subtotal: 27075,
  shipping: 1710,
  total: 28785,
  status: "processing" | "shipped" | "delivered",
  paymentMethod: "razorpay",
  razorpayPaymentId: "pay_...",
  customerInfo: {
    name: "John Doe",
    email: "user@example.com",
    phone: "+91...",
    address: "...",
    city: "...",
    state: "...",
    postalCode: "..."
  },
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Products Collection (`/products/{productId}`) - Optional
For dynamic product management (admin feature):
```javascript
{
  id: 1,
  brand: "Tom Ford",
  name: "Oud Wood",
  price: 27075,
  category: "Eau de Parfum",
  // ... all product fields from products.js
  createdAt: Timestamp,
  updatedAt: Timestamp,
  isActive: true
}
```

## Admin Setup

### Create Admin User
1. Register a regular account through the login page
2. In Firestore Console, find your user document in `/users/{your-uid}`
3. Edit the document and change `role` from `"user"` to `"admin"`
4. Sign out and sign back in to access admin features

## Features Implemented

### Authentication
- ✅ Email/Password registration and login
- ✅ Google OAuth sign-in
- ✅ Password reset functionality
- ✅ Auth state persistence
- ✅ Protected routes (account, admin pages)

### User Management
- ✅ User profile creation and updates
- ✅ Role-based access control (user/admin)
- ✅ Profile editing (display name)
- ✅ Account information display

### Order Management
- ✅ Order storage in Firestore
- ✅ User-specific order history
- ✅ Payment integration with order tracking
- ✅ Admin order viewing (upcoming)

### Integration Points
- ✅ Login page with Firebase auth
- ✅ Account page with Firebase user data
- ✅ Checkout process saves to Firestore
- ✅ Admin dashboard preparation

## Testing

### Test Accounts
Create test accounts for different scenarios:
1. **Regular User**: Any email/password
2. **Admin User**: Set role to "admin" in Firestore
3. **Google User**: Use Google sign-in

### Test Data
The system gracefully falls back to localStorage if Firestore is unavailable, ensuring the demo works even without Firebase setup.

## Production Considerations

### Security
1. **Update Firestore Rules**: Change from test mode to production rules
2. **Environment Variables**: Store Firebase config in environment variables
3. **Domain Restrictions**: Add only your domain to authorized domains
4. **API Key Restrictions**: Restrict API key usage in Google Cloud Console

### Performance
1. **Firestore Indexes**: Create composite indexes for complex queries
2. **Caching**: Implement proper caching strategies
3. **Pagination**: Add pagination for large datasets (orders, users)

### Monitoring
1. **Firebase Analytics**: Enable and configure analytics
2. **Performance Monitoring**: Add Firebase Performance SDK
3. **Crashlytics**: Add error tracking

## Troubleshooting

### Common Issues
1. **Auth not working**: Check Firebase config values
2. **Firestore permissions**: Verify security rules
3. **Google sign-in fails**: Check authorized domains
4. **Redirect issues**: Verify auth domain configuration

### Debug Mode
Add this to `firebase-config.js` for debugging:
```javascript
// Enable Firestore debug mode
firebase.firestore.enableNetwork();
if (location.hostname === 'localhost') {
    console.log('Firebase debug mode enabled');
}
```

## Next Steps
1. Set up Firebase project with provided configuration
2. Test authentication flow
3. Verify user creation and order storage
4. Create admin user for dashboard access
5. Implement admin dashboard functionality