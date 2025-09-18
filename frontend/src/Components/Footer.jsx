import React, { useState } from 'react';
import {  TrendingUp, BarChart3, Activity, ArrowRight, Star, Users, Zap, Shield, LineChart, PieChart,Award
} from 'lucide-react';

const Footer = ({ darkMode }) => {
  const theme = {
    light: {
      bg: 'bg-gray-900',
      text: 'text-white',
      textSecondary: 'text-gray-400',
      accent: 'text-yellow-400 hover:text-yellow-300'
    },
    dark: {
      bg: 'bg-black',
      text: 'text-white',
      textSecondary: 'text-gray-400',
      accent: 'text-blue-400 hover:text-blue-300'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  const footerSections = [
    {
      title: 'Product',
      links: ['Features', 'Pricing', 'API', 'Documentation', 'Integrations']
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Blog', 'Press', 'Partners']
    },
    {
      title: 'Resources',
      links: ['Help Center', 'Community', 'Tutorials', 'Webinars', 'Case Studies']
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security']
    }
  ];

  return (
    <footer className={currentTheme.bg}>
      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className={`p-2 rounded-xl ${darkMode ? 'bg-blue-600' : 'bg-yellow-400'}`}>
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
                <h3 className={`text-2xl font-bold ${currentTheme.text}`}>Eleva</h3>
            </div>
            <p className={`${currentTheme.textSecondary} mb-6 leading-relaxed`}>
              Empowering businesses with AI-driven sales predictions and intelligent analytics.
            </p>
            <div className="flex space-x-4">
              {[Activity, BarChart3, PieChart, LineChart].map((Icon, index) => (
                <div key={index} className={`p-2 rounded-lg bg-gray-800 ${currentTheme.accent} hover:scale-110 transition-transform cursor-pointer`}>
                  <Icon className="h-4 w-4" />
                </div>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className={`font-semibold ${currentTheme.text} mb-4`}>{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className={`${currentTheme.textSecondary} hover:${currentTheme.text.replace('text-', 'text-')} transition-colors`}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className={`font-semibold ${currentTheme.text} mb-2`}>Stay Updated</h4>
              <p className={currentTheme.textSecondary}>Get the latest insights and updates delivered to your inbox.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 rounded-l-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
              />
              <button className={`px-6 py-3 rounded-r-xl font-medium transition-all ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-yellow-500 hover:bg-yellow-600'} text-white`}>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className={`${currentTheme.textSecondary} text-sm`}>
            © 2025 Eleva. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Award className={`h-6 w-6 ${currentTheme.accent}`} />
            <Shield className={`h-6 w-6 ${currentTheme.accent}`} />
            <Star className={`h-6 w-6 ${currentTheme.accent}`} />
          </div>
        </div>
      </div>
    </footer>
  );
};



export default Footer;