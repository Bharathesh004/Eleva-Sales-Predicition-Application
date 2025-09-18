import React, { useState } from 'react';
import { 
  Users, Star, TrendingUp, Clock, DollarSign, 
  ArrowLeft, Zap, Target, AlertCircle, CheckCircle,
  Activity, BarChart3, PieChart, RefreshCw
} from 'lucide-react';

const CustomerSatisfactionPrediction = ({ darkMode, setCurrentPage }) => {
  const [formData, setFormData] = useState({
    delivery_time_days: 15,
    price: 100
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const theme = {
    light: {
      bg: 'bg-gradient-to-br from-yellow-50 to-amber-50',
      cardBg: 'bg-white',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-200',
      accent: 'bg-yellow-400 hover:bg-yellow-500',
      button: 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600',
      inputBg: 'bg-gray-50',
      inputBorder: 'border-gray-300 focus:border-yellow-500',
      success: 'bg-green-50 border-green-200 text-green-800',
      warning: 'bg-amber-50 border-amber-200 text-amber-800',
      error: 'bg-red-50 border-red-200 text-red-800'
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      cardBg: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      border: 'border-gray-700',
      accent: 'bg-blue-600 hover:bg-blue-700',
      button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700',
      inputBg: 'bg-gray-700',
      inputBorder: 'border-gray-600 focus:border-blue-500',
      success: 'bg-green-900 border-green-700 text-green-300',
      warning: 'bg-amber-900 border-amber-700 text-amber-300',
      error: 'bg-red-900 border-red-700 text-red-300'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'delivery_time_days' ? parseInt(value) || 0 : parseFloat(value) || 0
    }));
  };

  const predictSatisfaction = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Updated API endpoint - remove /api prefix since Flask handles routing
      const response = await fetch('http://localhost:5000/api/predictions/satisfaction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to get prediction');
      }

      const result = await response.json();
      setPrediction(result);
    } catch (err) {
      setError(err.message);
      // Mock prediction for demo purposes
      const mockPrediction = {
        predicted_satisfaction: Math.max(1.0, Math.min(5.0, 
          4.0 - (formData.delivery_time_days > 20 ? 0.5 : 0) +
          (formData.delivery_time_days < 10 ? 0.3 : 0) -
          (formData.price > 200 ? 0.2 : 0)
        )).toFixed(2),
        scale: '1-5 stars',
        confidence: 'medium'
      };
      setPrediction(mockPrediction);
    } finally {
      setLoading(false);
    }
  };

  const getSatisfactionLevel = (score) => {
    if (score >= 4.5) return { level: 'Excellent', color: 'text-green-500', bgColor: 'bg-green-100' };
    if (score >= 4.0) return { level: 'Very Good', color: 'text-blue-500', bgColor: 'bg-blue-100' };
    if (score >= 3.5) return { level: 'Good', color: 'text-yellow-500', bgColor: 'bg-yellow-100' };
    if (score >= 3.0) return { level: 'Average', color: 'text-orange-500', bgColor: 'bg-orange-100' };
    return { level: 'Poor', color: 'text-red-500', bgColor: 'bg-red-100' };
  };

  const getRecommendations = () => {
    const recommendations = [];
    if (formData.delivery_time_days > 20) {
      recommendations.push('Consider optimizing delivery processes to reduce delivery time');
    }
    if (formData.price > 200) {
      recommendations.push('Review pricing strategy to enhance customer value perception');
    }
    if (formData.delivery_time_days < 10 && formData.price < 150) {
      recommendations.push('Maintain current service levels - excellent performance');
    }
    return recommendations;
  };

  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-6 w-6 ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
        <span className={`ml-2 font-semibold ${currentTheme.text}`}>
          {rating}/5
        </span>
      </div>
    );
  };

  return (
    <div className={`min-h-screen pt-24 pb-16 ${currentTheme.bg}`}>
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setCurrentPage('services')}
            className={`flex items-center ${currentTheme.textSecondary} hover:${currentTheme.text} mb-6 transition-colors`}
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Services
          </button>
          
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className={`p-4 rounded-2xl ${currentTheme.accent} shadow-lg`}>
                <Users className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className={`text-4xl font-bold ${currentTheme.text} mb-4`}>
              Customer Satisfaction Prediction
            </h1>
            <p className={`text-lg ${currentTheme.textSecondary} max-w-2xl mx-auto`}>
              Predict customer satisfaction levels based on delivery time and pricing. 
              Get actionable insights to improve customer experience.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border} h-fit`}>
            <h2 className={`text-2xl font-bold ${currentTheme.text} mb-6 flex items-center`}>
              <Activity className="h-6 w-6 mr-3" />
              Input Parameters
            </h2>

            <div className="space-y-6">
              {/* Delivery Time Input */}
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  Delivery Time (Days)
                </label>
                <div className="relative">
                  <Clock className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${currentTheme.textSecondary}`} />
                  <input
                    type="number"
                    name="delivery_time_days"
                    value={formData.delivery_time_days}
                    onChange={handleInputChange}
                    min="1"
                    max="60"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border ${currentTheme.inputBorder} ${currentTheme.inputBg} ${currentTheme.text} focus:ring-2 focus:ring-opacity-50 transition-all`}
                    placeholder="Enter delivery time in days"
                  />
                </div>
                <p className={`text-xs ${currentTheme.textSecondary} mt-1`}>
                  Typical range: 1-30 days
                </p>
              </div>

              {/* Price Input */}
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  Price ($)
                </label>
                <div className="relative">
                  <DollarSign className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${currentTheme.textSecondary}`} />
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    min="1"
                    max="1000"
                    step="0.01"
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border ${currentTheme.inputBorder} ${currentTheme.inputBg} ${currentTheme.text} focus:ring-2 focus:ring-opacity-50 transition-all`}
                    placeholder="Enter product/service price"
                  />
                </div>
                <p className={`text-xs ${currentTheme.textSecondary} mt-1`}>
                  Enter the price of your product or service
                </p>
              </div>

              {/* Predict Button */}
              <button
                onClick={predictSatisfaction}
                disabled={loading}
                className={`w-full flex items-center justify-center px-6 py-4 rounded-xl text-white font-semibold ${currentTheme.button} transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5 mr-2" />
                    Predict Satisfaction
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {/* Error Display */}
            {error && (
              <div className={`${currentTheme.error} rounded-xl p-6 border`}>
                <div className="flex items-center">
                  <AlertCircle className="h-6 w-6 mr-3" />
                  <div>
                    <h3 className="font-semibold">Prediction Error</h3>
                    <p className="text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Prediction Results */}
            {prediction && (
              <>
                {/* Main Result */}
                <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border}`}>
                  <h2 className={`text-2xl font-bold ${currentTheme.text} mb-6 flex items-center`}>
                    <Target className="h-6 w-6 mr-3" />
                    Prediction Results
                  </h2>

                  <div className="text-center mb-6">
                    <div className={`text-6xl font-bold mb-4 ${getSatisfactionLevel(parseFloat(prediction.predicted_satisfaction)).color}`}>
                      {prediction.predicted_satisfaction}
                    </div>
                    <StarRating rating={parseFloat(prediction.predicted_satisfaction)} />
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium mt-4 ${getSatisfactionLevel(parseFloat(prediction.predicted_satisfaction)).bgColor} ${getSatisfactionLevel(parseFloat(prediction.predicted_satisfaction)).color}`}>
                      {getSatisfactionLevel(parseFloat(prediction.predicted_satisfaction)).level}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className={`p-4 rounded-xl ${currentTheme.inputBg}`}>
                      <div className={`text-sm ${currentTheme.textSecondary} mb-1`}>Scale</div>
                      <div className={`font-semibold ${currentTheme.text}`}>{prediction.scale}</div>
                    </div>
                    <div className={`p-4 rounded-xl ${currentTheme.inputBg}`}>
                      <div className={`text-sm ${currentTheme.textSecondary} mb-1`}>Confidence</div>
                      <div className={`font-semibold ${currentTheme.text} capitalize`}>{prediction.confidence}</div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border}`}>
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-4 flex items-center`}>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Recommendations
                  </h3>
                  <div className="space-y-3">
                    {getRecommendations().map((recommendation, index) => (
                      <div key={index} className={`flex items-start p-3 rounded-lg ${currentTheme.inputBg}`}>
                        <div className={`w-2 h-2 rounded-full ${currentTheme.accent} mt-2 mr-3 flex-shrink-0`}></div>
                        <p className={`${currentTheme.textSecondary} text-sm`}>{recommendation}</p>
                      </div>
                    ))}
                    {getRecommendations().length === 0 && (
                      <p className={`${currentTheme.textSecondary} text-sm italic`}>
                        Current parameters show good satisfaction potential. Keep up the excellent work!
                      </p>
                    )}
                  </div>
                </div>

                {/* Key Metrics */}
                <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border}`}>
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-4 flex items-center`}>
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Impact Analysis
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className={`${currentTheme.textSecondary}`}>Delivery Impact</span>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        formData.delivery_time_days <= 10 ? currentTheme.success :
                        formData.delivery_time_days <= 20 ? currentTheme.warning :
                        currentTheme.error
                      }`}>
                        {formData.delivery_time_days <= 10 ? 'Positive' :
                         formData.delivery_time_days <= 20 ? 'Neutral' : 'Negative'}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`${currentTheme.textSecondary}`}>Price Impact</span>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        formData.price <= 150 ? currentTheme.success :
                        formData.price <= 200 ? currentTheme.warning :
                        currentTheme.error
                      }`}>
                        {formData.price <= 150 ? 'Positive' :
                         formData.price <= 200 ? 'Neutral' : 'Negative'}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Info Panel when no prediction */}
            {!prediction && !loading && (
              <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border}`}>
                <div className="text-center">
                  <TrendingUp className={`h-16 w-16 ${currentTheme.textSecondary} mx-auto mb-4`} />
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-2`}>
                    Ready to Predict
                  </h3>
                  <p className={`${currentTheme.textSecondary}`}>
                    Enter your parameters and click "Predict Satisfaction" to see AI-powered insights 
                    about customer satisfaction levels.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerSatisfactionPrediction;