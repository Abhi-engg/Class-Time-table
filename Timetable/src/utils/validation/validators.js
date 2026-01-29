/**
 * Validation Utilities
 * Implements Single Responsibility Principle - Each validator has one purpose
 */
import { ValidationError } from '../errors/AppError';

export const emailValidator = {
  validate(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      throw new ValidationError('Email is required', { email: 'Email is required' });
    }
    if (!emailRegex.test(email)) {
      throw new ValidationError('Invalid email format', { email: 'Invalid email format' });
    }
    return true;
  }
};

export const passwordValidator = {
  validate(password) {
    if (!password) {
      throw new ValidationError('Password is required', { password: 'Password is required' });
    }
    if (password.length < 6) {
      throw new ValidationError('Password too short', { 
        password: 'Password must be at least 6 characters' 
      });
    }
    return true;
  },
  
  validateMatch(password, confirmPassword) {
    if (password !== confirmPassword) {
      throw new ValidationError('Passwords do not match', { 
        confirmPassword: 'Passwords do not match' 
      });
    }
    return true;
  }
};

export const userValidator = {
  validateRegistration(userData) {
    const errors = {};
    
    // Required fields
    const requiredFields = ['email', 'password', 'firstName', 'lastName', 'department', 'year', 'className', 'rollNumber'];
    requiredFields.forEach(field => {
      if (!userData[field]) {
        errors[field] = `${field} is required`;
      }
    });
    
    if (Object.keys(errors).length > 0) {
      throw new ValidationError('Validation failed', errors);
    }
    
    // Email validation
    try {
      emailValidator.validate(userData.email);
    } catch (error) {
      errors.email = error.errors?.email;
    }
    
    // Password validation
    try {
      passwordValidator.validate(userData.password);
      if (userData.confirmPassword) {
        passwordValidator.validateMatch(userData.password, userData.confirmPassword);
      }
    } catch (error) {
      Object.assign(errors, error.errors);
    }
    
    if (Object.keys(errors).length > 0) {
      throw new ValidationError('Validation failed', errors);
    }
    
    return true;
  }
};

export const scheduleValidator = {
  validate(schedule) {
    const errors = {};
    
    if (!schedule.time) errors.time = 'Time is required';
    if (!schedule.subject) errors.subject = 'Subject is required';
    if (!schedule.type) errors.type = 'Type is required';
    
    if (Object.keys(errors).length > 0) {
      throw new ValidationError('Schedule validation failed', errors);
    }
    
    return true;
  }
};
