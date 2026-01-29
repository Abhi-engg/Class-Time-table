/**
 * Error Handler Utilities
 * Centralized error handling logic
 */
import { AppError } from './AppError';
import logger from '../logger/Logger';

/**
 * Handle and format errors for user display
 * @param {Error} error - Error object
 * @returns {Object} - Formatted error object
 */
export const handleError = (error) => {
  logger.error('Error occurred:', error);
  
  if (error instanceof AppError) {
    return {
      message: error.message,
      statusCode: error.statusCode,
      errors: error.errors || {},
      isOperational: error.isOperational
    };
  }
  
  // Firebase errors
  if (error.code && error.code.startsWith('auth/')) {
    return {
      message: getFirebaseErrorMessage(error.code),
      statusCode: 401,
      isOperational: true
    };
  }
  
  // Network errors
  if (error.message === 'Network Error' || !navigator.onLine) {
    return {
      message: 'Network error. Please check your internet connection.',
      statusCode: 503,
      isOperational: true
    };
  }
  
  // Default error
  return {
    message: import.meta.env.DEV 
      ? error.message 
      : 'An unexpected error occurred. Please try again.',
    statusCode: 500,
    isOperational: false
  };
};

/**
 * Get user-friendly Firebase error messages
 * @param {string} code - Firebase error code
 * @returns {string} - User-friendly message
 */
const getFirebaseErrorMessage = (code) => {
  const messages = {
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/network-request-failed': 'Network error. Please check your connection.',
    'auth/requires-recent-login': 'Please log in again to complete this action.'
  };
  
  return messages[code] || 'An authentication error occurred.';
};

/**
 * Create error toast configuration
 * @param {Error} error - Error object
 * @returns {Object} - Toast configuration
 */
export const createErrorToast = (error) => {
  const errorInfo = handleError(error);
  
  return {
    type: 'error',
    title: 'Error',
    message: errorInfo.message,
    duration: 5000
  };
};

/**
 * Retry logic for failed operations
 * @param {Function} fn - Function to retry
 * @param {number} retries - Number of retries
 * @param {number} delay - Delay between retries in ms
 * @returns {Promise} - Result of function
 */
export const retryOperation = async (fn, retries = 3, delay = 1000) => {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) {
      throw error;
    }
    
    logger.warn(`Operation failed, retrying... (${retries} attempts left)`);
    await new Promise(resolve => setTimeout(resolve, delay));
    return retryOperation(fn, retries - 1, delay * 2);
  }
};
