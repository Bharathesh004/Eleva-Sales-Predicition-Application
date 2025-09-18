import React, { useState } from 'react';
import { 
  Sun, Moon, TrendingUp, ArrowRight, Menu, X, Rocket
} from 'lucide-react';

const NavBar = ({ darkMode, setDarkMode, currentPage, setCurrentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const theme = {
    light: {
      bg: 'bg-white/80 backdrop-blur-lg',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-200',
      accent: 'bg-yellow-400 hover:bg-yellow-500',
      button: 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600'
    },
    dark: {
      bg: 'bg-gray-900/80 backdrop-blur-lg',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      border: 'border-gray-700',
      accent: 'bg-blue-600 hover:bg-blue-700',
      button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  // Main navigation items
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Dashboard', id: 'dashboard' },
    { name: 'About', id: 'about' }
  ];

  // Auth items (separate for better control)
  const authItems = [
    { name: 'Login', id: 'login' },
    { name: 'Register', id: 'register' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${currentTheme.bg} ${currentTheme.border} border-b`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-xl ${currentTheme.accent} shadow-lg`}>
              <Rocket className="h-6 w-6 text-white" />
            </div>
            <h1 className={`text-2xl font-bold ${currentTheme.text}`}>Eleva</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`font-medium transition-all duration-200 ${
                  currentPage === item.id 
                    ? `${currentTheme.text}` 
                    : `${currentTheme.textSecondary} hover:${currentTheme.text.replace('text-', 'text-')}`
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Auth Buttons for Desktop */}
            <div className="hidden md:flex items-center space-x-3">
              <button
                onClick={() => setCurrentPage('login')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${currentPage === 'login' ? currentTheme.text : currentTheme.textSecondary} hover:${currentTheme.text.replace('text-', 'text-')}`}
              >
                Login
              </button>
              <button
                onClick={() => setCurrentPage('register')}
                className={`px-6 py-2 rounded-lg text-white font-medium ${currentTheme.button} transition-all transform hover:scale-105 shadow-lg`}
              >
                Sign Up
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-xl transition-all ${currentTheme.accent} shadow-lg`}
            >
              {darkMode ? 
                <Sun className="h-5 w-5 text-white" /> : 
                <Moon className="h-5 w-5 text-white" />
              }
            </button>

            {/* Get Started Button (Alternative - if you prefer this over Login/Register) */}
            {/* 
            <button 
              onClick={() => setCurrentPage('register')}
              className={`hidden md:inline-flex items-center px-6 py-3 rounded-xl text-white font-medium ${currentTheme.button} transition-all transform hover:scale-105 shadow-lg`}
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            */}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${currentTheme.text}`}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden mt-4 py-4 ${currentTheme.border} border-t`}>
            {/* Main Navigation Items */}
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 px-4 font-medium transition-all ${
                  currentPage === item.id ? currentTheme.text : currentTheme.textSecondary
                }`}
              >
                {item.name}
              </button>
            ))}
            
            {/* Separator */}
            <div className={`my-4 border-t ${currentTheme.border}`}></div>
            
            {/* Auth Items for Mobile */}
            {authItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 px-4 font-medium transition-all ${
                  currentPage === item.id ? currentTheme.text : currentTheme.textSecondary
                }`}
              >
                {item.name}
              </button>
            ))}

            {/* Get Started Button for Mobile */}
            <button 
              onClick={() => {
                setCurrentPage('register');
                setMobileMenuOpen(false);
              }}
              className={`w-full mt-4 flex items-center justify-center px-6 py-3 rounded-xl text-white font-medium ${currentTheme.button} transition-all shadow-lg`}
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;