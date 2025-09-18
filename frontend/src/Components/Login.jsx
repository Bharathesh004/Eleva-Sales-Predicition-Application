import React, { useState } from 'react';
import { 
  Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles,
  CheckCircle, AlertCircle
} from 'lucide-react';

const Login = ({ darkMode, setCurrentPage }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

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

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    console.log('Login data:', formData);
    // For now, redirect to dashboard
    setCurrentPage('dashboard');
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
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`inline-flex p-4 rounded-full ${darkMode ? 'bg-blue-600' : 'bg-yellow-400'} shadow-lg mb-6`}>
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h1 className={`text-4xl font-bold mb-4 ${currentTheme.text}`}>
              Welcome Back
            </h1>
            <p className={`${currentTheme.textSecondary} text-lg`}>
              Sign in to continue to Eleva
            </p>
          </div>

          {/* Login Form */}
          <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-2xl`}>
            <form onSubmit={handleSubmit} className="space-y-6">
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
                    placeholder="Enter your email"
                    required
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
                    placeholder="Enter your password"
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
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className={`ml-2 text-sm ${currentTheme.textSecondary}`}>
                    Remember me
                  </label>
                </div>
                <button
                  type="button"
                  className={`text-sm ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-yellow-600 hover:text-yellow-500'} font-medium`}
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full py-3 px-4 rounded-xl text-white font-bold text-lg ${currentTheme.button} transition-all transform hover:scale-105 shadow-lg flex items-center justify-center`}
              >
                Sign In
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 relative">
              <div className={`absolute inset-0 flex items-center`}>
                <div className={`w-full border-t ${currentTheme.border}`}></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className={`px-2 ${currentTheme.cardBg} ${currentTheme.textSecondary}`}>Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="space-y-3">
              <button className={`w-full py-3 px-4 rounded-xl font-medium ${currentTheme.secondaryButton} transition-all flex items-center justify-center bg-transparent`}>
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <button className={`w-full py-3 px-4 rounded-xl font-medium ${currentTheme.secondaryButton} transition-all flex items-center justify-center bg-transparent`}>
                <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Continue with Facebook
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="mt-6 text-center">
              <span className={`${currentTheme.textSecondary}`}>
                Don't have an account?{' '}
              </span>
              <button
                onClick={() => setCurrentPage('register')}
                className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-yellow-600 hover:text-yellow-500'} font-medium`}
              >
                Sign up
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

export default Login;