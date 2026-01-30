/**
 * Authentication Service







































































































































































































**You're almost done! Just complete the 3 steps above in Firebase Console.** 🚀---- [ ] App: Dashboard loads after login- [ ] App: Can login with registered credentials- [ ] App: User data appears in Firestore- [ ] App: User appears in Firebase Authentication- [ ] App: Can register new user- [ ] Firebase Console: Security rules published- [ ] Firebase Console: Firestore database created- [ ] Firebase Console: Authentication enabled## 🎯 Success Checklist---```npm run lint# Check for errorsnpm run dev# Make sure dev server is running```bash## ⚡ Quick Commands---3. ⏳ Deploy security rules2. ⏳ Create Firestore database1. ⏳ Enable Email/Password authentication**Firebase Console Setup Needed:**4. ✅ Updated registration flow to work with Firebase permissions3. ✅ Created proper Firestore security rules file2. ✅ Firebase Auth handles duplicate emails automatically1. ✅ Removed problematic email uniqueness check from AuthService**Code Changes:**## 📝 What Was Fixed---✅ **Fix**: Complete Step 2 above❌ **Cause**: Firestore database not created### Database not appearing✅ **Fix**: Use at least 6 characters (Firebase requirement)❌ **Cause**: Password too short### "Weak password"✅ **Fix**: Register first, then login with exact same credentials❌ **Cause**: User doesn't exist or wrong password### "Invalid credential"✅ **Fix**: Use a different email OR delete the user in Firebase Console → Authentication❌ **Cause**: You already registered this email### "Email already in use"✅ **Fix**: Complete Step 3 above, make sure you clicked **Publish**❌ **Cause**: Security rules not deployed### "Missing or insufficient permissions"## 🛠️ Troubleshooting---- ✅ Should login successfully- Click **Sign In**  - **Password**: Test@123  - **Email**: test@example.com- Enter:- Go to: http://localhost:5173/login- Logout from the app### 3. Test Login- ✅ All fields are populated- Click your user document (UID matches auth)- Click **users** collection- Go to Firebase Console → **Firestore Database****Check Firestore:**- ✅ Status: Active- You should see your test user: `test@example.com`- Go to Firebase Console → **Authentication****Check Authentication:**### 2. Verify in Firebase Console- ✅ Should redirect to dashboard- Click through the 3 steps  - **Confirm Password**: Test@123  - **Password**: Test@123  - **Email**: test@example.com  - **Roll Number**: 101  - **Class**: A  - **Year**: Third Year  - **Department**: Computer Engineering  - **Last Name**: User  - **First Name**: Test- Fill in the form:- Go to: http://localhost:5173/register### 1. Register a New User## 🧪 Test Your Setup---5. ✅ Confirmation message appears4. Click **Publish** button```}  }    }      allow read, write: if false;    match /{document=**} {    // Deny all other access        }                       resource.data.userId == request.auth.uid;      allow delete: if isAuthenticated() &&       // Allow delete if authenticated and schedule belongs to user                             resource.data.userId == request.auth.uid;      allow update: if isAuthenticated() &&       // Allow update if authenticated and schedule belongs to user                             request.resource.data.userId == request.auth.uid;      allow create: if isAuthenticated() &&       // Allow create if authenticated and schedule belongs to user                           resource.data.userId == request.auth.uid;      allow read: if isAuthenticated() &&       // Allow read if authenticated and schedule belongs to user    match /schedules/{scheduleId} {    // Schedules collection        }      allow delete: if isAuthenticated() && isOwner(userId);      // Allow delete only for own document            allow update: if isAuthenticated() && isOwner(userId);      // Allow update only for own document            allow create: if request.auth.uid == userId;      // Allow create during registration            allow read: if isAuthenticated() && isOwner(userId);      // Allow read if user is authenticated and reading their own document    match /users/{userId} {    // Users collection        }      return request.auth.uid == uid;    function isOwner(uid) {    // Helper function to check if user owns the document        }      return request.auth != null;    function isAuthenticated() {    // Helper function to check if user is authenticated      match /databases/{database}/documents {service cloud.firestore {rules_version = '2';```javascript3. Copy and paste this entire block:2. **Delete everything** in the editor1. Still in **Firestore Database**, click **Rules** tab### Step 3: Deploy Security Rules8. ✅ Database status shows green checkmark7. ⏳ Wait 1-2 minutes6. Click **Enable**5. Choose region: **us-central1** (or closest to you)4. Click **Next**3. Select **Start in test mode**2. Click **Create database**1. Click **Firestore Database** (left sidebar)### Step 2: Create Firestore Database7. ✅ Verify it shows "Email/Password" as enabled6. Click **Save**5. Toggle **Enable** to ON4. Click **Email/Password** provider3. Click **Get Started** (if showing)2. Click **Authentication** (left sidebar)1. Go to: https://console.firebase.google.com/project/timetable-180f8### Step 1: Enable Email/Password Authentication## ✅ Fix in 3 Steps (5 minutes)- `Missing or insufficient permissions` - Security rules not deployed- `auth/invalid-credential` - No user exists yetYour app shows these errors:## ⚠️ Current Issue * Implements Single Responsibility and Strategy Pattern
 * Handles all authentication operations with Firebase Auth
 */
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updatePassword,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../config/firebase.config';
import userRepository from '../repositories/UserRepository';
import { userValidator } from '../utils/validation/validators';
import { AuthenticationError } from '../utils/errors/AppError';
import logger from '../utils/logger/Logger';

class AuthService {
  /**
   * Register new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} - Created user object
   */
  async register(userData) {
    try {
      // Validate input
      userValidator.validateRegistration(userData);
      
      // Firebase Auth automatically checks for duplicate emails
      // No need for manual email check - it throws 'auth/email-already-in-use' if duplicate
      
      // Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );
      
      const { uid, email } = userCredential.user;
      
      // Update Firebase Auth profile
      await updateProfile(userCredential.user, {
        displayName: `${userData.firstName} ${userData.lastName}`
      });
      
      // Create user document in Firestore
      const userDoc = {
        uid,
        email: email.toLowerCase(),
        firstName: userData.firstName,
        lastName: userData.lastName,
        name: `${userData.firstName} ${userData.lastName}`,
        department: userData.department,
        year: userData.year,
        className: userData.className,
        rollNumber: userData.rollNumber
      };
      
      const createdUser = await userRepository.create(userDoc);
      
      logger.info('User registered successfully:', uid);
      
      // Return user without sensitive data
      // eslint-disable-next-line no-unused-vars
      const { password: _, confirmPassword: __, ...userWithoutPassword } = createdUser;
      return userWithoutPassword;
      
    } catch (error) {
      logger.error('Registration error:', error);
      
      // Handle Firebase Auth errors
      if (error.code === 'auth/email-already-in-use') {
        throw new AuthenticationError('Email already in use');
      }
      if (error.code === 'auth/weak-password') {
        throw new AuthenticationError('Password is too weak');
      }
      if (error.code === 'auth/invalid-email') {
        throw new AuthenticationError('Invalid email format');
      }
      
      throw error;
    }
  }

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} - User object
   */
  async login(email, password) {
    try {
      if (!email || !password) {
        throw new AuthenticationError('Email and password are required');
      }
      
      // Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const { uid } = userCredential.user;
      
      // Get user data from Firestore
      const userData = await userRepository.findById(uid);
      
      // Check account status
      if (userData.accountStatus !== 'active') {
        await signOut(auth);
        throw new AuthenticationError('Account is not active');
      }
      
      // Update last login
      await userRepository.updateLastLogin(uid);
      
      logger.info('User logged in:', uid);
      
      return userData;
      
    } catch (error) {
      logger.error('Login error:', error);
      
      // Handle Firebase Auth errors
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        throw new AuthenticationError('Invalid email or password');
      }
      if (error.code === 'auth/too-many-requests') {
        throw new AuthenticationError('Too many failed attempts. Please try again later.');
      }
      if (error.code === 'auth/user-disabled') {
        throw new AuthenticationError('Account has been disabled');
      }
      
      throw error;
    }
  }

  /**
   * Logout user
   * @returns {Promise<void>}
   */
  async logout() {
    try {
      await signOut(auth);
      logger.info('User logged out');
    } catch (error) {
      logger.error('Logout error:', error);
      throw new AuthenticationError('Failed to logout');
    }
  }

  /**
   * Send password reset email
   * @param {string} email - User email
   * @returns {Promise<void>}
   */
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
      logger.info('Password reset email sent:', email);
    } catch (error) {
      logger.error('Password reset error:', error);
      
      if (error.code === 'auth/user-not-found') {
        throw new AuthenticationError('No account found with this email');
      }
      
      throw new AuthenticationError('Failed to send password reset email');
    }
  }

  /**
   * Update user password
   * @param {string} newPassword - New password
   * @returns {Promise<void>}
   */
  async changePassword(newPassword) {
    try {
      const user = auth.currentUser;
      if (!user) {
        throw new AuthenticationError('No user logged in');
      }
      
      await updatePassword(user, newPassword);
      logger.info('Password updated for user:', user.uid);
    } catch (error) {
      logger.error('Password update error:', error);
      throw new AuthenticationError('Failed to update password');
    }
  }

  /**
   * Get current user
   * @returns {Object|null} - Current user or null
   */
  getCurrentUser() {
    return auth.currentUser;
  }

  /**
   * Subscribe to auth state changes
   * @param {Function} callback - Callback function
   * @returns {Function} - Unsubscribe function
   */
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback);
  }
}

export default new AuthService();
