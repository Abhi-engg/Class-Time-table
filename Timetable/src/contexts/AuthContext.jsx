/**
 * Auth Context - Refactored with Dependency Inversion Principle
 * Depends on AuthService abstraction, not localStorage implementation
 */
import { createContext, useState, useContext, useEffect } from 'react';
import PropTypes from 'prop-types';
import authService from '../services/AuthService';
import userRepository from '../repositories/UserRepository';
import { handleError } from '../utils/errors/errorHandler';
import logger from '../utils/logger/Logger';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Subscribe to Firebase Auth state changes
    const unsubscribe = authService.onAuthStateChanged(async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // Fetch user data from Firestore
          const userData = await userRepository.findById(firebaseUser.uid);
          setCurrentUser(userData);
          logger.info('User session restored:', firebaseUser.uid);
        } else {
          setCurrentUser(null);
        }
      } catch (error) {
        logger.error('Error restoring session:', error);
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const register = async (userData) => {
    try {
      setError(null);
      setLoading(true);
      
      const user = await authService.register(userData);
      setCurrentUser(user);
      
      return user;
    } catch (error) {
      const errorInfo = handleError(error);
      setError(errorInfo.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      setError(null);
      setLoading(true);
      
      const user = await authService.login(credentials.email, credentials.password);
      setCurrentUser(user);
      
      return user;
    } catch (error) {
      const errorInfo = handleError(error);
      setError(errorInfo.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await authService.logout();
      setCurrentUser(null);
    } catch (error) {
      const errorInfo = handleError(error);
      setError(errorInfo.message);
      throw error;
    }
  };

  const updateProfile = async (userId, updates) => {
    try {
      setError(null);
      const updatedUser = await userRepository.update(userId, updates);
      
      // Update current user if it's the same user
      if (currentUser?.id === userId) {
        setCurrentUser(updatedUser);
      }
      
      return updatedUser;
    } catch (error) {
      const errorInfo = handleError(error);
      setError(errorInfo.message);
      throw error;
    }
  };

  const resetPassword = async (email) => {
    try {
      setError(null);
      await authService.resetPassword(email);
    } catch (error) {
      const errorInfo = handleError(error);
      setError(errorInfo.message);
      throw error;
    }
  };

  const value = {
    currentUser,
    isAuthenticated: !!currentUser,
    register,
    login, 
    logout,
    updateProfile,
    resetPassword,
    loading,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthProvider;