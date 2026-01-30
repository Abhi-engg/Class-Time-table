import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Card from '../../components/common/Card';
import { useToast } from '../../hooks/useToast';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    department: '',
    year: '',
    className: '',
    rollNumber: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Add validation state
  const [validationErrors, setValidationErrors] = useState({});
  
  // Password strength calculator
  const getPasswordStrength = (password) => {
    if (!password) return { score: 0, label: '', color: '' };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    
    const strengths = [
      { score: 0, label: '', color: '' },
      { score: 1, label: 'Weak', color: 'bg-red-500' },
      { score: 2, label: 'Fair', color: 'bg-orange-500' },
      { score: 3, label: 'Good', color: 'bg-yellow-500' },
      { score: 4, label: 'Strong', color: 'bg-green-500' },
      { score: 5, label: 'Very Strong', color: 'bg-green-600' },
    ];
    
    return strengths[score];
  };
  
  const passwordStrength = getPasswordStrength(formData.password);
  
  // Smart defaults based on common patterns
  const departmentOptions = [
    { value: 'Comps', label: 'Computer Engineering' },
    { value: 'IT', label: 'Information Technology' },
    { value: 'AIML', label: 'AI & ML' },
    { value: 'Data', label: 'Data Engineering' },
    { value: 'civil', label: 'Civil Engineering'}
  ];

  const yearOptions = [
    { value: 'FE', label: 'First Year' },
    { value: 'SE', label: 'Second Year' },
    { value: 'TE', label: 'Third Year' },
    { value: 'BE', label: 'Fourth Year' }
  ];
 
  // Dynamic class options based on department
  const getClassOptions = (dept) => {
    const baseOptions = ['A', 'B', 'C','D'];
    if (dept === 'Comps' || dept === 'IT') {
      return [...baseOptions, 'D'].map(div => ({
        value: div,
        label: `Division ${div}`
      }));
    }
    return baseOptions.map(div => ({
      value: div,
      label: `Division ${div}`
    }));
  };

  // Auto-generate email based on roll number
  // useEffect(() => {
  //   if (formData.rollNumber && formData.department) {
  //     const autoEmail = `${formData.rollNumber.toLowerCase()}@universal.edu.in`;
  //     setFormData(prev => ({ ...prev, email: autoEmail }));
  //   }
  // }, [formData.rollNumber, formData.department]);

  // Simplified email generation
  const generateEmail = (firstName, lastName) => {
    if (!firstName) return '';
    const name = firstName.toLowerCase();
    const surname = lastName ? lastName.toLowerCase() : '';
    
    return `${name}.${surname}@universal.edu.in`;
  };

  // Validation rules
  const validateStep = (stepNumber) => {
    const errors = {};
    
    switch(stepNumber) {
      case 1:
        if (!formData.firstName.trim()) 
          errors.firstName = 'First name is required';
        else if (formData.firstName.trim().length < 2)
          errors.firstName = 'First name must be at least 2 characters';
        else if (!/^[a-zA-Z\s]+$/.test(formData.firstName))
          errors.firstName = 'First name can only contain letters';
          
        if (!formData.lastName.trim()) 
          errors.lastName = 'Last name is required';
        else if (formData.lastName.trim().length < 2)
          errors.lastName = 'Last name must be at least 2 characters';
        else if (!/^[a-zA-Z\s]+$/.test(formData.lastName))
          errors.lastName = 'Last name can only contain letters';
          
        if (!formData.department) 
          errors.department = 'Department is required';
        if (!formData.year) 
          errors.year = 'Year is required';
        break;
        
      case 2:
        if (!formData.className) 
          errors.className = 'Class is required';
        if (!formData.rollNumber) 
          errors.rollNumber = 'Roll number is required';
        else if (formData.rollNumber.length < 2)
          errors.rollNumber = 'Roll number must be at least 2 characters';
          
        if (!formData.email) 
          errors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
          errors.email = 'Please enter a valid email address';
        break;
        
      case 3:
        if (!formData.password) 
          errors.password = 'Password is required';
        else if (formData.password.length < 6)
          errors.password = 'Password must be at least 6 characters';
        else if (passwordStrength.score < 2)
          errors.password = 'Password is too weak. Add numbers, symbols, and uppercase letters';
          
        if (!formData.confirmPassword) 
          errors.confirmPassword = 'Please confirm your password';
        else if (formData.password !== formData.confirmPassword)
          errors.confirmPassword = 'Passwords do not match';
        break;
        
      default:
        break;
    }
    
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate current step
    const errors = validateStep(step);
    setValidationErrors(errors);
    
    if (Object.keys(errors).length > 0) {
      // Show first error
      const firstError = Object.values(errors)[0];
      showToast(firstError, 'error');
      return;
    }

    if (step < 3) {
      setStep(step + 1);
      setValidationErrors({});
      return;
    }

    setError(null);
    setLoading(true);

    try {
      // 1. Primary Storage: Database (through register function)
      const userData = {
        ...formData,
        email: formData.email.toLowerCase().trim(),
        rollNumber: formData.rollNumber.toUpperCase().trim(),
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'active',
        role: 'student',
        academicDetails: {
          department: formData.department,
          year: formData.year,
          className: formData.className,
          rollNumber: formData.rollNumber.toUpperCase().trim()
        },
        personalDetails: {
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          fullName: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
          email: formData.email.toLowerCase().trim()
        }
      };

      // This sends data to Firebase
      await register(userData);
      
      // 2. Local Storage: Browser (for quick access)
      localStorage.setItem('userDetails', JSON.stringify({
        name: userData.personalDetails.fullName,
        email: userData.email,
        department: userData.academicDetails.department,
        year: userData.academicDetails.year
      }));

      showToast('🎉 Account created successfully! Welcome aboard!', 'success');
      
      // Small delay to show toast
      setTimeout(() => {
        navigate('/dashboard');
      }, 800);
    } catch (error) {
      const errorMessage = error.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      showToast(errorMessage, 'error');
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch(step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="First Name"
                value={formData.firstName}
                onChange={(e) => {
                  const value = e.target.value;
                  setFormData(prev => ({ 
                    ...prev, 
                    firstName: value,
                    email: generateEmail(value, formData.lastName)
                  }));
                }}
                placeholder="Enter your first name"
                error={validationErrors.firstName}
                className="bg-[#0A192F] border-[#233554] text-white"
              />
              <Input
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => {
                  const value = e.target.value;
                  setFormData(prev => ({ 
                    ...prev, 
                    lastName: value,
                    email: generateEmail(formData.firstName, value)
                  }));
                }}
                placeholder="Enter your last name"
                className="bg-[#0A192F] border-[#233554] text-white"
              />
            </div>
            <Select
              label="Department"
              options={departmentOptions}
              value={formData.department}
              onChange={(value) => {
                setFormData(prev => ({ 
                  ...prev, 
                  department: value,
                  className: ''
                }));
              }}
              placeholder="Select Your Department"
              className="bg-[#0A192F] border-[#233554] text-white"
            />
            <Select
              label="Year"
              options={yearOptions}
              value={formData.year}
              onChange={(value) => setFormData(prev => ({ ...prev, year: value }))}
              placeholder="Select Your Year"
              className="bg-[#0A192F] border-[#233554] text-white"
            />
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <Select
              label="Class"
              options={getClassOptions(formData.department)}
              value={formData.className}
              onChange={(value) => setFormData(prev => ({ ...prev, className: value }))}
              placeholder="Select Your Division"
              disabled={!formData.department}
              className="bg-[#0A192F] border-[#233554] text-white"
            />
            <Input
              label="Roll Number"
              value={formData.rollNumber}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setFormData(prev => ({ ...prev, rollNumber: value }));
              }}
              placeholder="Enter your roll number (e.g., 101)"
              className="bg-[#0A192F] border-[#233554] text-white"
            />
            <div className="space-y-2">
              <Input
                type="email"
                label="Email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Your email will be generated automatically"
                className="bg-[#0A192F] border-[#233554] text-white"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-between"
              >
                <span className="text-xs text-gray-400">
                  Auto-generated based on your name
                </span>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ 
                    ...prev, 
                    email: generateEmail(formData.firstName, formData.lastName)
                  }))}
                  className="text-xs text-[#64FFDA] hover:text-[#64FFDA]/80 transition-colors"
                >
                  Reset to suggested email
                </button>
              </motion.div>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  label="Password"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, password: e.target.value }));
                    setValidationErrors(prev => ({ ...prev, password: '' }));
                  }}
                  placeholder="Create a strong password"
                  error={validationErrors.password}
                  className="bg-[#0A192F] border-[#233554] text-white pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-gray-400 hover:text-gray-200 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  )}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-[#233554] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                        className={`h-full ${passwordStrength.color} transition-all duration-300`}
                      />
                    </div>
                    <span className="text-xs text-gray-400 min-w-[80px]">
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 space-y-1">
                    <p>Password strength tips:</p>
                    <ul className="list-disc list-inside space-y-0.5 text-gray-500">
                      <li className={formData.password.length >= 8 ? 'text-green-400' : ''}>At least 8 characters</li>
                      <li className={/[A-Z]/.test(formData.password) ? 'text-green-400' : ''}>Uppercase letters</li>
                      <li className={/[0-9]/.test(formData.password) ? 'text-green-400' : ''}>Numbers</li>
                      <li className={/[^a-zA-Z0-9]/.test(formData.password) ? 'text-green-400' : ''}>Special characters</li>
                    </ul>
                  </div>
                </motion.div>
              )}
            </div>
            
            <div className="relative">
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                label="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, confirmPassword: e.target.value }));
                  setValidationErrors(prev => ({ ...prev, confirmPassword: '' }));
                }}
                placeholder="Confirm your password"
                error={validationErrors.confirmPassword}
                className="bg-[#0A192F] border-[#233554] text-white pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-9 text-gray-400 hover:text-gray-200 transition-colors"
                tabIndex={-1}
              >
                {showConfirmPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
              
              {/* Password Match Indicator */}
              {formData.confirmPassword && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 flex items-center gap-2"
                >
                  {formData.password === formData.confirmPassword ? (
                    <>
                      <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-xs text-green-400">Passwords match!</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      <span className="text-xs text-red-400">Passwords don&apos;t match</span>
                    </>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A192F] py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <Card className="space-y-6 p-7 py-13 bg-[#112240] border border-[#233554] shadow-xl">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Step {step} of 3
            </p>
          </div>

          {/* Progress Bar */}
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div className="flex-1 flex items-center">
                {[1, 2, 3].map((stepNumber) => (
                  <React.Fragment key={stepNumber}>
                    <motion.div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        stepNumber <= step ? 'bg-[#64FFDA]' : 'bg-[#233554]'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => stepNumber < step && setStep(stepNumber)}
                    >
                      <span className={`text-xs ${
                        stepNumber <= step ? 'text-[#0A192F]' : 'text-white'
                      }`}>
                        {stepNumber}
                      </span>
                    </motion.div>
                    {stepNumber < 3 && (
                      <div className={`flex-1 h-1 mx-2 ${
                        stepNumber < step ? 'bg-[#64FFDA]' : 'bg-[#233554]'
                      }`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 text-sm text-red-500 bg-red-100/10 rounded-lg"
              >
                {error}
              </motion.div>
            )}
            
            <AnimatePresence mode='wait'>
              {renderStepContent()}
            </AnimatePresence>

            <div className="flex justify-between gap-4">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="flex-1 border-[#64FFDA] text-[#64FFDA] hover:bg-[#64FFDA]/10"
                >
                  Back
                </Button>
              )}
              <Button
                type="submit"
                variant="primary"
                className={`flex-1 bg-[#64FFDA] text-[#0A192F] hover:bg-[#64FFDA]/90 ${loading ? 'opacity-70' : ''}`}
                isLoading={loading}
              >
                {step === 3 ? 'Create Account' : 'Next'}
              </Button>
            </div>
          </form>

          <div className="text-center mt-4">
            <Link
              to="/login"
              className="text-sm text-[#64FFDA] hover:text-[#64FFDA]/80 transition-colors inline-block"
            >
              Already have an account? Sign in
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default Register; 