/**
 * Authentication Service
 * Implements Single Responsibility and Strategy Pattern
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
      
      // Check if user already exists
      const existingUser = await userRepository.findByEmail(userData.email);
      if (existingUser) {
        throw new AuthenticationError('User with this email already exists');
      }
      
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
