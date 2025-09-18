import React, { useState } from 'react';
import { 
  TrendingUp, Users, MapPin, Calendar, 
  ArrowRight, Zap, Target, Globe, Clock,
  BarChart3, PieChart, Activity, Brain
} from 'lucide-react';

const ServicesModels = ({ darkMode, setCurrentPage }) => {
  const [hoveredModel, setHoveredModel] = useState(null);

  const theme = {
    light: {
      bg: 'bg-gradient-to-br from-yellow-50 to-amber-50',
      cardBg: 'bg-white',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-200',
      accent: 'bg-yellow-400 hover:bg-yellow-500',
      button: 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600'
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      cardBg: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      border: 'border-gray-700',
      accent: 'bg-blue-600 hover:bg-blue-700',
      button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700',
      iconBg: 'bg-blue-900',
      iconColor: 'text-blue-400'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  const predictionModels = [
    {
      id: 'satisfaction',
      title: 'Customer Satisfaction Prediction',
      shortDesc: 'Predict customer satisfaction levels and identify improvement opportunities',
      detailedDesc: 'Advanced AI algorithms analyze customer behavior patterns, feedback data, and interaction history to predict satisfaction scores. Get actionable insights to enhance customer experience and reduce churn rates.',
      icon: <Users className="h-8 w-8" />,
      features: [
        'Real-time satisfaction scoring',
        'Churn risk assessment',
        'Personalized recommendations',
        'Sentiment analysis integration'
      ],
      accuracy: '94%',
      processingTime: '2-5 seconds',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'overview',
      title: 'Sales Overview Analytics',
      shortDesc: 'Comprehensive sales performance analysis and forecasting',
      detailedDesc: 'Get a complete picture of your sales performance with AI-powered analytics. Track trends, identify patterns, and receive predictive insights to optimize your sales strategies and maximize revenue.',
      icon: <BarChart3 className="h-8 w-8" />,
      features: [
        'Revenue trend analysis',
        'Performance benchmarking',
        'Conversion rate optimization',
        'Pipeline health monitoring'
      ],
      accuracy: '96%',
      processingTime: '1-3 seconds',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'geographic',
      title: 'Geographic Sales Intelligence',
      shortDesc: 'Location-based sales insights and regional performance analysis',
      detailedDesc: 'Harness the power of geographic data to understand regional sales patterns, identify high-potential markets, and optimize territory management. Make location-smart decisions for expansion and resource allocation.',
      icon: <MapPin className="h-8 w-8" />,
      features: [
        'Regional performance mapping',
        'Market penetration analysis',
        'Territory optimization',
        'Demographic insights'
      ],
      accuracy: '92%',
      processingTime: '3-7 seconds',
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: 'temporal',
      title: 'Temporal Sales Forecasting',
      shortDesc: 'Time-series analysis for accurate sales predictions over time',
      detailedDesc: 'Leverage sophisticated time-series algorithms to predict future sales with remarkable accuracy. Understand seasonal patterns, cyclical trends, and long-term growth trajectories to plan strategically.',
      icon: <Calendar className="h-8 w-8" />,
      features: [
        'Seasonal trend analysis',
        'Multi-horizon forecasting',
        'Anomaly detection',
        'Capacity planning support'
      ],
      accuracy: '95%',
      processingTime: '2-4 seconds',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const ModelCard = ({ model, index }) => (
    <div
      className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border} transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2 cursor-pointer`}
      onMouseEnter={() => setHoveredModel(model.id)}
      onMouseLeave={() => setHoveredModel(null)}
    >
      {/* Icon and Title */}
      <div className="flex items-center mb-6">
        <div className={`p-4 rounded-xl ${currentTheme.iconBg} mr-4`}>
          <div className={currentTheme.iconColor}>
            {model.icon}
          </div>
        </div>
        <div>
          <h3 className={`text-xl font-bold ${currentTheme.text} mb-2`}>
            {model.title}
          </h3>
          <div className="flex items-center space-x-4 text-sm">
            <span className={`${currentTheme.textSecondary} flex items-center`}>
              <Target className="h-4 w-4 mr-1" />
              {model.accuracy} Accurate
            </span>
            <span className={`${currentTheme.textSecondary} flex items-center`}>
              <Zap className="h-4 w-4 mr-1" />
              {model.processingTime}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className={`${currentTheme.textSecondary} mb-6 leading-relaxed`}>
        {hoveredModel === model.id ? model.detailedDesc : model.shortDesc}
      </p>

      {/* Features */}
      {hoveredModel === model.id && (
        <div className="mb-6 animate-fade-in">
          <h4 className={`${currentTheme.text} font-semibold mb-3`}>Key Features:</h4>
          <ul className="space-y-2">
            {model.features.map((feature, idx) => (
              <li key={idx} className={`${currentTheme.textSecondary} flex items-center text-sm`}>
                <div className={`w-1.5 h-1.5 rounded-full ${currentTheme.accent} mr-2`}></div>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Button */}
      <button
        onClick={() => setCurrentPage(`${model.id}-prediction`)}
        className={`w-full flex items-center justify-center px-6 py-3 rounded-xl text-white font-medium bg-gradient-to-r ${model.color} hover:shadow-lg transition-all transform hover:scale-105`}
      >
        Try {model.title.split(' ')[0]} Model
        <ArrowRight className="ml-2 h-4 w-4" />
      </button>
    </div>
  );

  return (
    <div className={`min-h-screen pt-24 pb-16 ${currentTheme.bg}`}>
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className={`p-4 rounded-2xl ${currentTheme.accent} shadow-lg`}>
              <Brain className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className={`text-5xl font-bold ${currentTheme.text} mb-6`}>
            AI Prediction Models
          </h1>
          <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto mb-8 leading-relaxed`}>
            Discover our suite of advanced machine learning models designed to transform 
            your business intelligence. Each model is specifically crafted to address 
            different aspects of sales prediction and business analytics.
          </p>
          
          {/* Stats Bar */}
          <div className={`${currentTheme.cardBg} rounded-2xl p-6 shadow-lg border ${currentTheme.border} max-w-4xl mx-auto`}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className={`text-2xl font-bold ${currentTheme.text} mb-1`}>4</div>
                <div className={`text-sm ${currentTheme.textSecondary}`}>AI Models</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${currentTheme.text} mb-1`}>95%+</div>
                <div className={`text-sm ${currentTheme.textSecondary}`}>Avg Accuracy</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${currentTheme.text} mb-1`}>&lt;5s</div>
                <div className={`text-sm ${currentTheme.textSecondary}`}>Processing Time</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${currentTheme.text} mb-1`}>24/7</div>
                <div className={`text-sm ${currentTheme.textSecondary}`}>Availability</div>
              </div>
            </div>
          </div>
        </div>

        {/* Models Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {predictionModels.map((model, index) => (
            <ModelCard key={model.id} model={model} index={index} />
          ))}
        </div>

        {/* CTA Section */}
        <div className={`${currentTheme.cardBg} rounded-3xl p-12 shadow-xl border ${currentTheme.border} text-center`}>
          <div className="flex justify-center mb-6">
            <div className={`p-4 rounded-2xl ${currentTheme.accent} shadow-lg`}>
              <Activity className="h-10 w-10 text-white" />
            </div>
          </div>
          <h2 className={`text-3xl font-bold ${currentTheme.text} mb-4`}>
            Ready to Transform Your Business?
          </h2>
          <p className={`text-lg ${currentTheme.textSecondary} mb-8 max-w-2xl mx-auto`}>
            Start leveraging the power of AI-driven sales predictions today. 
            Choose the model that best fits your needs and see immediate results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentPage('register')}
              className={`px-8 py-4 rounded-xl text-white font-semibold ${currentTheme.button} transition-all transform hover:scale-105 shadow-lg`}
            >
              Get Started Free
            </button>
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`px-8 py-4 rounded-xl font-semibold border-2 ${currentTheme.border} ${currentTheme.text} hover:${currentTheme.accent} hover:text-white transition-all`}
            >
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesModels;