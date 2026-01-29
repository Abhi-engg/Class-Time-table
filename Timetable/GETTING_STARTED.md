# 🚀 Getting Started - Class Timetable with Firebase

## What You Have

✅ **Production-ready React app** with:
- Firebase Authentication
- Firestore Database Integration
- SOLID principles & design patterns
- Custom hooks for all features
- Comprehensive error handling
- Fully configured environment variables

## 5-Minute Quick Start

### 1. Install Dependencies (if not done)
```bash
cd Timetable
npm install
```

### 2. Verify Firebase Configuration
Check that `.env` file exists with your Firebase credentials:
```bash
cat .env | grep VITE_FIREBASE
```

Should show:
```
VITE_FIREBASE_PROJECT_ID=timetable-180f8
VITE_FIREBASE_API_KEY=AIzaSyAwpv2bXiZ9WuJ1LXonbiEywwa20rRFwBA
... (and other keys)
```

### 3. Start the App
```bash
npm run dev
```

Opens at: **http://localhost:5173**

### 4. Set Up Firebase Console (First Time Only)

Go to: https://console.firebase.google.com/project/timetable-180f8

**Step A: Enable Authentication**
1. Left sidebar → Authentication
2. Click "Get Started"
3. Select "Email/Password"
4. Toggle "Enable"
5. Click "Save"

**Step B: Create Firestore Database**
1. Left sidebar → Firestore Database
2. Click "Create database"
3. Select "Start in test mode"
4. Choose region → "us-central1" (default)
5. Click "Create"

**Step C: Deploy Security Rules**
1. Still in Firestore → Rules tab
2. Copy from [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) (Security Rules section)
3. Paste into the rules editor
4. Click "Publish"

**That's it!** Your Firebase is ready.

### 5. Test the App

1. **Register a new account**
   - Go to http://localhost:5173/register
   - Fill in all fields:
     ```
     Email: test@example.com
     Password: Test@1234
     First Name: John
     Last Name: Doe
     Department: Computer Science
     Year: 2nd Year
     Class: CSE-A
     Roll Number: 12345
     ```
   - Click Register
   - You should be logged in automatically

2. **Check Firebase Console**
   - Go to https://console.firebase.google.com
   - Authentication → Users
   - You should see your user!
   - Firestore → users collection
   - You should see your user data!

3. **Explore the Dashboard**
   - Daily View - Shows today's schedule
   - Weekly View - Shows full week
   - Calendar View - Calendar interface
   - Settings - User preferences
   - Exams - Exam schedule

4. **Create a Schedule (Optional)**
   - The app currently shows demo schedules
   - To add real schedules, use Firebase Console or create via app (if implemented)

## 📁 Key Files to Know

| File | Purpose |
|------|---------|
| `.env` | Your Firebase credentials (NEVER COMMIT) |
| `src/config/firebase.config.js` | Firebase initialization |
| `src/services/AuthService.js` | Login/register logic |
| `src/services/ScheduleService.js` | Schedule logic |
| `src/hooks/useAuth.js` | Use in components for auth |
| `src/hooks/useSchedule.js` | Use in components for schedules |
| `src/contexts/AuthContext.jsx` | Provides auth context |
| `src/App.jsx` | Main app with routing |

## 🎯 Common Tasks

### Display Current User
```javascript
import { useAuth } from './hooks/useAuth';

export const MyComponent = () => {
  const { currentUser } = useAuth();
  
  if (!currentUser) return <div>Not logged in</div>;
  
  return <div>Welcome, {currentUser.firstName}!</div>;
};
```

### Show Schedule for a Day
```javascript
import { useSchedule } from './hooks/useSchedule';

export const DaySchedule = () => {
  const { schedules, loading } = useSchedule('monday');
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      {schedules.map(s => (
        <div key={s.id}>
          {s.time} - {s.subject} ({s.type})
        </div>
      ))}
    </div>
  );
};
```

### Add a New Schedule
```javascript
import { useSchedule } from './hooks/useSchedule';

export const AddSchedule = () => {
  const { createSchedule } = useSchedule();
  
  const handleAdd = async () => {
    await createSchedule({
      dayOfWeek: 'monday',
      time: '10:00 AM',
      subject: 'React Course',
      room: 'Lab-5',
      type: 'Lecture',
      teacher: 'Prof. Smith'
    });
  };
  
  return <button onClick={handleAdd}>Add Schedule</button>;
};
```

### Handle Errors
```javascript
import { useAuth } from './hooks/useAuth';

export const LoginForm = () => {
  const { login, error, loading } = useAuth();
  
  const handleLogin = async (email, password) => {
    try {
      await login({ email, password });
    } catch (err) {
      // Error is in 'error' state
      console.log(error); // User-friendly message
    }
  };
  
  return (
    <>
      {error && <div className="error">{error}</div>}
      {/* Login form JSX */}
    </>
  );
};
```

## 🔍 Debugging Tips

### Check Firebase Connection
Open browser console and paste:
```javascript
import { db } from './config/firebase.config.js';
console.log('Firebase DB:', db);
```

### View Auth State
```javascript
import authService from './services/AuthService';
authService.onAuthStateChanged(user => {
  console.log('Current user:', user);
});
```

### Check Logs
```javascript
import logger from './utils/logger/Logger';

logger.info('This is an info message');
logger.error('This is an error', new Error('test'));
```

## 📊 Monitor Performance

### In Firebase Console
1. **Authentication** - Check registered users
2. **Firestore Database** → **Data** - View collections
3. **Firestore Database** → **Usage** - Monitor read/write operations
4. **Firestore Database** → **Indexes** - View recommended indexes

### In Browser
1. Open DevTools (F12)
2. Console tab - Check for errors
3. Network tab - Monitor Firebase calls
4. Application → Storage → View data

## ⚠️ Important Reminders

1. **Never Commit `.env`**
   - It's in `.gitignore` (protected)
   - Contains your API keys
   - Guard it carefully!

2. **Security Rules**
   - Test mode rules: OK for development
   - Production rules: STRICT (see FIREBASE_SETUP.md)

3. **Firebase Console Access**
   - Use strong password
   - Enable 2FA if possible
   - Don't share access

4. **Firestore Costs**
   - Test mode: Free (with limits)
   - Production: Pay-as-you-go
   - Monitor usage regularly

## 🆘 Troubleshooting

### "Cannot find module 'firebase'"
```bash
npm install firebase
```

### "Firebase config is invalid"
Check `.env` file has all required keys from [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

### "Firestore: Permission denied"
1. Check security rules are deployed in Firebase Console
2. Ensure user is authenticated
3. Check browser console for specific error

### "Authentication failed"
1. Check Firebase Console → Authentication is enabled
2. Verify credentials in `.env`
3. Check browser console error message

### App won't load
1. Check if dev server is running: `npm run dev`
2. Ensure port 5173 is available
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check browser console for errors

## 📚 Documentation

- **Full Setup Guide**: [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
- **Quick Reference**: [FIREBASE_QUICK_REF.md](./FIREBASE_QUICK_REF.md)
- **Project README**: [README.md](./README.md)
- **Copilot Instructions**: [../.github/copilot-instructions.md](../.github/copilot-instructions.md)

## 🎉 What's Next?

### After You Get It Running
1. ✅ Test login/register
2. ✅ Check Firebase Console for data
3. ✅ Explore dashboard views
4. ✅ Customize as needed

### Future Enhancements
- [ ] Add exam schedule management
- [ ] Export schedule to PDF
- [ ] Calendar integration
- [ ] Push notifications
- [ ] Admin dashboard
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Unit & integration tests

## 💬 Need Help?

1. **Check Documentation**
   - This file
   - FIREBASE_SETUP.md
   - FIREBASE_QUICK_REF.md

2. **Firebase Help**
   - https://firebase.google.com/docs
   - https://firebase.google.com/support

3. **React Help**
   - https://react.dev
   - https://stackoverflow.com (tag: reactjs)

4. **Your Project**
   - Check browser console for errors
   - Check Firebase Console for database issues
   - Review code in src/services and src/hooks

---

**Status**: ✅ App is ready! Follow steps 1-5 above to get started.

**Time to first run**: ~5 minutes ⏱️
