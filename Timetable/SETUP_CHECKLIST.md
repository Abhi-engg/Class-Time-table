# ✅ Firebase Setup Checklist

## Pre-Setup Requirements
- [ ] Firebase account created
- [ ] Firebase project "timetable-180f8" accessible
- [ ] Browser access to Firebase Console
- [ ] Terminal/Command line available
- [ ] Node.js v16+ installed
- [ ] npm installed

## Local Setup
- [ ] `.env` file exists in `Timetable/` directory
- [ ] `.env` contains all Firebase credentials
- [ ] `firebase` package installed (`npm list firebase`)
- [ ] All other npm dependencies installed (`npm install`)
- [ ] No compile errors (`npm run lint`)

## Firebase Console Setup

### Authentication
- [ ] Visit: https://console.firebase.google.com/project/timetable-180f8
- [ ] Go to **Authentication**
- [ ] Click **Get Started**
- [ ] Select **Email/Password**
- [ ] Toggle **Enable** to ON
- [ ] Click **Save**
- [ ] Status shows "Email/Password" is enabled ✓

### Firestore Database
- [ ] Go to **Firestore Database**
- [ ] Click **Create database**
- [ ] Select **Start in test mode**
- [ ] Choose region: **us-central1** (default)
- [ ] Click **Create**
- [ ] Wait for database to be ready (shows green checkmark)

### Security Rules
- [ ] Still in **Firestore Database**
- [ ] Click **Rules** tab
- [ ] Copy rules from [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) (Security Rules section)
- [ ] Paste into the rules editor
- [ ] Remove all existing content first
- [ ] Click **Publish**
- [ ] Confirmation message appears

## Local Testing

### Start Development Server
- [ ] Run `npm run dev` in `Timetable/` directory
- [ ] Output shows: "Local: http://localhost:5173"
- [ ] No errors in terminal

### Access Application
- [ ] Open http://localhost:5173 in browser
- [ ] App loads without errors
- [ ] Can navigate to `/register` page

### Test User Registration
- [ ] Navigate to http://localhost:5173/register
- [ ] Fill in registration form:
  - [ ] Email: Use a test email
  - [ ] Password: At least 6 characters
  - [ ] First Name: Any name
  - [ ] Last Name: Any name
  - [ ] Department: Any department
  - [ ] Year: Any year
  - [ ] Class: Any class
  - [ ] Roll Number: Any number
- [ ] Click Register
- [ ] Registration completes
- [ ] Automatically redirected to dashboard
- [ ] No error messages shown

### Verify Data in Firebase Console
- [ ] Go to Firebase Console → **Authentication**
- [ ] New user appears in the users list ✓
- [ ] Go to Firebase Console → **Firestore Database**
- [ ] Click **users** collection
- [ ] Your registered user appears with all data ✓

### Test User Login
- [ ] Click on user profile or logout button
- [ ] Navigate to http://localhost:5173/login
- [ ] Enter registered email and password
- [ ] Click Login
- [ ] Login completes successfully
- [ ] Redirected to dashboard

### Explore Dashboard
- [ ] **Daily View**: Shows schedule for today
- [ ] **Weekly View**: Shows week's schedule
- [ ] **Calendar View**: Shows calendar interface
- [ ] **Settings**: Can view user settings
- [ ] **Exams**: Shows exam schedules
- [ ] No errors in browser console

## Firestore Collections Verification

### users Collection
- [ ] Go to Firestore Database → **users** collection
- [ ] Click on your user document
- [ ] Verify fields:
  - [ ] uid - matches Firebase Auth UID
  - [ ] email - matches registration email
  - [ ] firstName - matches registration
  - [ ] lastName - matches registration
  - [ ] name - full name combination
  - [ ] department - matches registration
  - [ ] year - matches registration
  - [ ] className - matches registration
  - [ ] rollNumber - matches registration
  - [ ] accountStatus - shows "active"
  - [ ] createdAt - shows timestamp ✓
  - [ ] updatedAt - shows timestamp ✓

### schedules Collection
- [ ] Go to Firestore Database → **schedules** collection
- [ ] Collection exists (may be empty initially)
- [ ] Can view document structure ✓

## Code Quality
- [ ] Run `npm run lint` - No errors
- [ ] Browser console (F12) - No red errors
- [ ] React DevTools - No component errors

## Security Verification
- [ ] `.env` file NOT tracked by git
- [ ] `.gitignore` includes `.env` ✓
- [ ] No hardcoded credentials in code files
- [ ] Firestore security rules deployed ✓

## Performance Check
- [ ] App loads in < 3 seconds
- [ ] Navigation between pages is smooth
- [ ] No console warnings about deprecated APIs
- [ ] Firebase Network tab shows successful requests

## Final Verification

### Quick Checklist
- [ ] Local dev server runs: `npm run dev`
- [ ] App loads at http://localhost:5173
- [ ] Can register a new user
- [ ] User data appears in Firebase Console
- [ ] Can login with registered credentials
- [ ] Dashboard displays correctly
- [ ] No errors in browser console
- [ ] No errors in terminal

### Firebase Console Checks
- [ ] Authentication shows your user ✓
- [ ] Firestore shows your user in users collection ✓
- [ ] Security rules are published ✓
- [ ] Database status is green/active ✓

## You're Ready When ✅

All checkboxes above are checked, and you have:
- ✅ Working local development environment
- ✅ Firebase project connected
- ✅ Authentication working
- ✅ Firestore database operational
- ✅ Data persisting to Firebase
- ✅ Production-ready codebase

## Troubleshooting Checklist

If something isn't working:

### App won't start
- [ ] Check Node.js version: `node -v` (v16+)
- [ ] Check npm packages: `npm list firebase`
- [ ] Reinstall: `npm install`
- [ ] Clear cache: `npm cache clean --force`
- [ ] Port 5173 not in use: `lsof -i :5173`

### Firebase errors
- [ ] Check `.env` file exists
- [ ] Verify all keys in `.env`
- [ ] Check Firebase project ID matches
- [ ] Verify internet connection
- [ ] Check Firebase console status

### Authentication fails
- [ ] Check Email/Password is enabled in Firebase Console
- [ ] Try test email: test@test.com
- [ ] Clear browser cookies/storage
- [ ] Check browser console error messages
- [ ] Verify password meets requirements (6+ chars)

### No data in Firestore
- [ ] Check Firestore database exists
- [ ] Check security rules are published
- [ ] Check user is actually authenticated
- [ ] Verify registration completed successfully
- [ ] Check Firestore quota not exceeded

### Build/Lint errors
- [ ] Run `npm run lint` to see errors
- [ ] Check all imports are correct
- [ ] Verify all dependencies installed
- [ ] Check for typos in filenames
- [ ] Review recent changes

## Next Steps After Verification

1. **Customize the app**
   - Modify pages in `src/pages/`
   - Update components in `src/components/`
   - Extend services in `src/services/`

2. **Add more features**
   - Follow SOLID principles
   - Use Repository pattern for data access
   - Create custom hooks for features
   - Add proper error handling

3. **Prepare for production**
   - Update Firestore security rules to be strict
   - Set up Firebase Hosting
   - Configure environment for production
   - Set up monitoring and logging

4. **Deploy**
   - Run `npm run build`
   - Deploy to Firebase Hosting
   - Monitor in Firebase Console

## Support Resources

- **This Checklist**: Current file
- **Getting Started**: [GETTING_STARTED.md](./GETTING_STARTED.md)
- **Firebase Setup**: [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
- **Quick Reference**: [FIREBASE_QUICK_REF.md](./FIREBASE_QUICK_REF.md)
- **Project README**: [README.md](./README.md)

---

**Mark items as complete** ✓ **as you verify them.**

**Current Status**: Ready for setup!
