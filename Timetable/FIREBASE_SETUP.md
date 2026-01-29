# Firebase Configuration & Setup Guide

## Current Configuration

Your Firebase project details:
- **Project ID**: timetable-180f8
- **Auth Domain**: timetable-180f8.firebaseapp.com
- **API Key**: AIzaSyAwpv2bXiZ9WuJ1LXonbiEywwa20rRFwBA

## Environment Setup

### 1. Environment Variables (✅ Already Configured)

Your `.env` file now contains:
```env
VITE_FIREBASE_API_KEY=AIzaSyAwpv2bXiZ9WuJ1LXonbiEywwa20rRFwBA
VITE_FIREBASE_AUTH_DOMAIN=timetable-180f8.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=timetable-180f8
VITE_FIREBASE_STORAGE_BUCKET=timetable-180f8.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=919684348591
VITE_FIREBASE_APP_ID=1:919684348591:web:f239e138bfb82849f3725a
VITE_FIREBASE_MEASUREMENT_ID=G-RKKN7W78SN
```

### 2. Firebase Console Setup

Visit: https://console.firebase.google.com/project/timetable-180f8

#### Enable Email/Password Authentication:
1. Go to **Authentication** → **Sign-in method**
2. Click **Email/Password**
3. Enable both **Email/password** and **Email link (passwordless sign-in)**
4. Save

#### Set Up Firestore Database:
1. Go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (for development)
4. Select your region (e.g., us-central1)
5. Click **Create**

#### Deploy Security Rules:
1. Go to **Firestore Database** → **Rules**
2. Replace all content with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - only user can read/write their own document
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null && request.auth.uid == userId;
      allow delete: if request.auth != null && request.auth.uid == userId;
    }
    
    // Schedules collection - authenticated users can read/write
    match /schedules/{scheduleId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      allow delete: if request.auth != null;
    }
  }
}
```

3. Click **Publish**

## Running the Application

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will be available at: **http://localhost:5173**

### Step 3: Test Firebase Integration

1. **Register a new user:**
   - Navigate to `/register`
   - Fill in all required fields
   - Submit the form

2. **Monitor Firebase Console:**
   - Go to Firebase Console → Authentication
   - You should see your new user listed
   - Go to Firestore → users collection
   - You should see your user data saved

3. **Login:**
   - Navigate to `/login`
   - Use the credentials you just created
   - You should be redirected to the dashboard

4. **View Schedules:**
   - Navigate to Daily/Weekly/Calendar views
   - Schedules should load from Firestore

## Firestore Collection Structure

### Users Collection
```
users/{uid}
├── uid: string
├── email: string
├── firstName: string
├── lastName: string
├── name: string
├── department: string
├── year: string
├── className: string
├── rollNumber: string
├── accountStatus: 'active' | 'inactive'
├── createdAt: timestamp
├── updatedAt: timestamp
└── lastLogin: timestamp
```

### Schedules Collection
```
schedules/{scheduleId}
├── userId: string
├── dayOfWeek: 'monday' | 'tuesday' | ... | 'sunday'
├── time: string (e.g., '9:00 AM')
├── subject: string
├── room: string (optional)
├── type: 'Lecture' | 'Lab' | 'break' | 'exam'
├── teacher: string
├── department: string
├── year: string
├── className: string
├── createdAt: timestamp
└── updatedAt: timestamp
```

## Troubleshooting

### Issue: "Firebase config is missing required key"
**Solution**: Make sure `.env` file exists and has all required variables

### Issue: "Authentication failed"
**Solution**: 
1. Check Firebase Console → Authentication is enabled
2. Verify user was created in Firebase Console
3. Check browser console for specific error

### Issue: "Firestore: Permission denied"
**Solution**:
1. Check Firestore security rules are published
2. Ensure user is authenticated (check console logs)
3. Try test mode rules first for development

### Issue: "Module not found: firebase"
**Solution**: Run `npm install firebase`

## Security Notes

⚠️ **IMPORTANT**:
- **Never commit `.env` file** - It contains sensitive credentials
- The `.env` file is in `.gitignore` (protected)
- Your API key is visible on the client side (this is normal for Firebase web apps)
- Always use Firestore security rules in production
- Test mode rules should NOT be used in production

## Production Deployment

Before deploying to production:

1. **Update Security Rules** to be more restrictive:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /schedules/{scheduleId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

2. **Set up Firebase Hosting**:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

3. **Enable Firestore Backups** in Console

4. **Set up monitoring** in Firebase Console

## Getting Help

- **Firebase Console**: https://console.firebase.google.com/project/timetable-180f8
- **Firebase Documentation**: https://firebase.google.com/docs
- **React + Firebase Guide**: https://firebase.google.com/docs/database/web/start
- **Firestore Security Rules**: https://firebase.google.com/docs/firestore/security/start

## Quick Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Verify setup
bash verify-setup.sh
```

---

**Status**: ✅ Firebase SDK installed, ✅ Configuration ready, ⏳ Waiting for Firestore & Auth setup in Firebase Console
