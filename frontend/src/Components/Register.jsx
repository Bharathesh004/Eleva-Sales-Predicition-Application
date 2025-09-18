import React, { useState } from 'react';
import { 
  User, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles,
  CheckCircle, AlertCircle, Building
} from 'lucide-react';

const Register = ({ darkMode, setCurrentPage }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const [passwordStrength, setPasswordStrength] = useState(0);

  const theme = {
    light: {
      bg: 'bg-gradient-to-br from-yellow-50 via-white to-amber-50',
      cardBg: 'bg-white',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-300',
      inputBg: 'bg-white',
      button: 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600',
      secondaryButton: 'border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900'
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900',
      cardBg: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      border: 'border-gray-600',
      inputBg: 'bg-gray-700',
      button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700',
      secondaryButton: 'border-2 border-gray-600 text-gray-300 hover:border-gray-500 hover:text-white'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (name === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (!formData.agreeTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    // Add your registration logic here
    console.log('Registration data:', formData);
    // For now, redirect to login
    setCurrentPage('login');
  };

  const getStrengthColor = (strength) => {
    if (strength <= 2) return 'bg-red-500';
    if (strength <= 3) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthText = (strength) => {
    if (strength <= 2) return 'Weak';
    if (strength <= 3) return 'Medium';
    return 'Strong';
  };

  return (
    <section className={`min-h-screen pt-24 ${currentTheme.bg} relative overflow-hidden`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-yellow-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex p-4 rounded-full ${darkMode ? 'bg-blue-600' : 'bg-yellow-400'} shadow-lg mb-6`}>
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h1 className={`text-4xl font-bold mb-4 ${currentTheme.text}`}>
              Create Account
            </h1>
            <p className={`${currentTheme.textSecondary} text-lg`}>
              Join Eleva and start predicting your sales
            </p>
          </div>

          {/* Registration Form */}
          <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-2xl`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                    First Name
                  </label>
                  <div className="relative">
                    <User className={`absolute left-3 top-3 h-5 w-5 ${currentTheme.textSecondary}`} />
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.border} border focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentTheme.text}`}
                      placeholder="John"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                    Last Name
                  </label>
                  <div className="relative">
                    <User className={`absolute left-3 top-3 h-5 w-5 ${currentTheme.textSecondary}`} />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`w-full pl-12 pr-4 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.border} border focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentTheme.text}`}
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail className={`absolute left-3 top-3 h-5 w-5 ${currentTheme.textSecondary}`} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.border} border focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentTheme.text}`}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              {/* Company Field */}
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  Company (Optional)
                </label>
                <div className="relative">
                  <Building className={`absolute left-3 top-3 h-5 w-5 ${currentTheme.textSecondary}`} />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.border} border focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentTheme.text}`}
                    placeholder="Your Company"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  Password
                </label>
                <div className="relative">
                  <Lock className={`absolute left-3 top-3 h-5 w-5 ${currentTheme.textSecondary}`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-12 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.border} border focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentTheme.text}`}
                    placeholder="Create password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3 top-3 ${currentTheme.textSecondary} hover:${currentTheme.text}`}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {/* Password Strength */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getStrengthColor(passwordStrength)} transition-all duration-300`}
                          style={{ width: `${(passwordStrength / 5) * 100}%` }}
                        ></div>
                      </div>
                      <span className={`text-xs ${currentTheme.textSecondary}`}>
                        {getStrengthText(passwordStrength)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className={`absolute left-3 top-3 h-5 w-5 ${currentTheme.textSecondary}`} />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-12 py-3 rounded-xl ${currentTheme.inputBg} ${currentTheme.border} border focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentTheme.text}`}
                    placeholder="Confirm password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className={`absolute right-3 top-3 ${currentTheme.textSecondary} hover:${currentTheme.text}`}
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">Passwords do not match</p>
                )}
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                  required
                />
                <label className={`ml-2 text-sm ${currentTheme.textSecondary}`}>
                  I agree to the{' '}
                  <button type="button" className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-yellow-600 hover:text-yellow-500'} underline`}>
                    Terms of Service
                  </button>
                  {' '}and{' '}
                  <button type="button" className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-yellow-600 hover:text-yellow-500'} underline`}>
                    Privacy Policy
                  </button>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full py-3 px-4 rounded-xl text-white font-bold text-lg ${currentTheme.button} transition-all transform hover:scale-105 shadow-lg flex items-center justify-center`}
              >
                Create Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </form>

            {/* Sign In Link */}
            <div className="mt-6 text-center">
              <span className={`${currentTheme.textSecondary}`}>
                Already have an account?{' '}
              </span>
              <button
                onClick={() => setCurrentPage('login')}
                className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-yellow-600 hover:text-yellow-500'} font-medium`}
              >
                Sign in
              </button>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-6">
            <button
              onClick={() => setCurrentPage('home')}
              className={`${currentTheme.textSecondary} hover:${currentTheme.text} transition-colors`}
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;