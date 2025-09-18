import React, { useState } from 'react';
import { 
  BarChart3, Activity,  Target, Brain, Sparkles,
  Globe, CheckCircle
} from 'lucide-react';



const Service = ({ darkMode }) => {
  const theme = {
    light: {
      bg: 'bg-gradient-to-br from-yellow-50 to-amber-50',
      cardBg: 'bg-white',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      accent: 'text-yellow-600',
      shadow: 'shadow-lg shadow-yellow-100/50'
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      cardBg: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      accent: 'text-blue-400',
      shadow: 'shadow-lg shadow-gray-900/20'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  const services = [
    {
      icon: Brain,
      title: 'AI Sales Forecasting',
      description: 'Advanced machine learning algorithms analyze historical data to predict future sales trends with 95% accuracy.',
      features: ['Real-time predictions', 'Pattern recognition', 'Trend analysis']
    },
    {
      icon: Activity,
      title: 'Real-Time Analytics',
      description: 'Get instant insights by entering your sales data directly into our platform for immediate predictions.',
      features: ['Instant results', 'Live data processing', 'Interactive dashboards']
    },
    {
      icon: Globe,
      title: 'City-Based Analysis',
      description: 'View predictions filtered by geographical location to understand regional performance patterns.',
      features: ['Location targeting', 'Regional insights', 'Market analysis']
    },
    {
      icon: BarChart3,
      title: 'Multi-Chart Visualization',
      description: 'Comprehensive data visualization with Line, Bar, Pie, and Scatter charts for better insights.',
      features: ['Multiple chart types', 'Interactive visualizations', 'Export capabilities']
    },
    {
      icon: Target,
      title: 'Predictive Modeling',
      description: 'Utilize advanced statistical models to accurately forecast sales performance and market trends.',
      features: ['Statistical accuracy', 'Model validation', 'Performance metrics']
    },
    {
      icon: Sparkles,
      title: 'Smart Recommendations',
      description: 'Get AI-powered recommendations to optimize your sales strategy based on predictive insights.',
      features: ['Strategic insights', 'Optimization tips', 'Performance improvements']
    }
  ];

  return (
    <section className={`py-20 ${currentTheme.bg}`} id="services">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${currentTheme.text}`}>
            Our Services
          </h2>
          <p className={`text-lg ${currentTheme.textSecondary} max-w-3xl mx-auto`}>
            Comprehensive AI-powered sales prediction solutions designed to transform your business intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`${currentTheme.cardBg} rounded-2xl p-8 ${currentTheme.shadow} transition-all duration-300 hover:scale-105 group`}
            >
              <div className={`${currentTheme.accent} p-3 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="h-8 w-8" />
              </div>
              
              <h3 className={`text-xl font-bold mb-4 ${currentTheme.text}`}>
                {service.title}
              </h3>
              
              <p className={`${currentTheme.textSecondary} mb-6 leading-relaxed`}>
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={`flex items-center ${currentTheme.textSecondary}`}>
                    <CheckCircle className={`h-4 w-4 mr-2 ${currentTheme.accent}`} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className={`${currentTheme.cardBg} rounded-2xl p-8 ${currentTheme.shadow} mt-16`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className={`text-4xl font-bold ${currentTheme.text} mb-2`}>95%</div>
              <div className={currentTheme.textSecondary}>Prediction Accuracy</div>
            </div>
            <div>
              <div className={`text-4xl font-bold ${currentTheme.text} mb-2`}>10K+</div>
              <div className={currentTheme.textSecondary}>Happy Customers</div>
            </div>
            <div>
              <div className={`text-4xl font-bold ${currentTheme.text} mb-2`}>50M+</div>
              <div className={currentTheme.textSecondary}>Predictions Made</div>
            </div>
            <div>
              <div className={`text-4xl font-bold ${currentTheme.text} mb-2`}>24/7</div>
              <div className={currentTheme.textSecondary}>Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;