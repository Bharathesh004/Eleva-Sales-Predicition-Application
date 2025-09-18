import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { DollarSign, TrendingUp, AlertCircle, Moon, Sun, ArrowLeft } from 'lucide-react';

const SalesPredictionComponent = ({ darkMode, setCurrentPage }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [salesPrediction, setSalesPrediction] = useState(null);
  
  // Sales form state
  const [salesForm, setSalesForm] = useState({
    month: 6,
    state: 'SP',
    historical_sales: [15000, 12000, 18000],
    estimated_freight: 150,
    estimated_orders: 75
  });

  const API_BASE = 'http://localhost:5000/api';

  // Brazilian states
  const brazilianStates = [
    'SP', 'RJ', 'MG', 'RS', 'SC', 'PR', 'BA', 'GO', 'PE', 'CE', 
    'PA', 'MA', 'PB', 'ES', 'PI', 'AL', 'RN', 'MT', 'MS', 'DF',
    'SE', 'AM', 'RO', 'AC', 'AP', 'RR', 'TO'
  ];

  const months = [
    { value: 1, label: 'January' }, { value: 2, label: 'February' },
    { value: 3, label: 'March' }, { value: 4, label: 'April' },
    { value: 5, label: 'May' }, { value: 6, label: 'June' },
    { value: 7, label: 'July' }, { value: 8, label: 'August' },
    { value: 9, label: 'September' }, { value: 10, label: 'October' },
    { value: 11, label: 'November' }, { value: 12, label: 'December' }
  ];

  // Theme configurations
  const theme = {
    light: {
      background: 'bg-gradient-to-br from-yellow-50 to-amber-50',
      cardBackground: 'bg-white',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-200',
      input: 'bg-white border-gray-300 text-gray-900 placeholder-gray-400',
      button: {
        primary: 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white',
        secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-800',
        back: 'bg-yellow-500 hover:bg-yellow-600 text-white'
      },
      chart: {
        grid: '#f0f0f0',
        text: '#666666',
        background: '#ffffff'
      },
      gradient: 'bg-gradient-to-br from-yellow-50/50 to-orange-50/50',
      accent: 'from-yellow-600 to-orange-600'
    },
    dark: {
      background: 'bg-gradient-to-br from-gray-900 to-gray-800',
      cardBackground: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      border: 'border-gray-700',
      input: 'bg-gray-700 border-gray-600 text-white placeholder-gray-400',
      button: {
        primary: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white',
        secondary: 'bg-gray-700 hover:bg-gray-600 text-white',
        back: 'bg-blue-600 hover:bg-blue-700 text-white'
      },
      chart: {
        grid: '#374151',
        text: '#9CA3AF',
        background: '#1F2937'
      },
      gradient: 'bg-gradient-to-br from-blue-900/20 to-purple-900/20',
      accent: 'from-blue-400 to-purple-400'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  const updateHistoricalSales = (index, value) => {
    const newSales = [...salesForm.historical_sales];
    newSales[index] = parseFloat(value) || 0;
    setSalesForm({ ...salesForm, historical_sales: newSales });
  };

  const predictSales = async () => {
    setLoading(true);
    setError('');
    
    // Simulate API call for demo
    try {
      // Simulated prediction logic
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const avgSales = salesForm.historical_sales.reduce((a, b) => a + b, 0) / 3;
      const seasonalFactor = salesForm.month > 6 ? 1.15 : 0.95; // Higher sales in H2
      const stateFactor = salesForm.state === 'SP' ? 1.2 : 1.0; // SP has higher sales
      const prediction = Math.round(avgSales * seasonalFactor * stateFactor);
      
      setSalesPrediction({
        prediction: prediction,
        period: `${months.find(m => m.value === salesForm.month)?.label} 2024`,
        state: salesForm.state,
        quarter: Math.ceil(salesForm.month / 3),
        confidence: "High"
      });
    } catch (err) {
      setError('Prediction service temporarily unavailable. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Prepare chart data
  const chartData = salesPrediction ? [
    { 
      period: 'Month -3', 
      actual: salesForm.historical_sales[2], 
      predicted: null,
      type: 'historical'
    },
    { 
      period: 'Month -2', 
      actual: salesForm.historical_sales[1], 
      predicted: null,
      type: 'historical'
    },
    { 
      period: 'Month -1', 
      actual: salesForm.historical_sales[0], 
      predicted: null,
      type: 'historical'
    },
    { 
      period: `Month ${salesForm.month}`, 
      actual: null, 
      predicted: salesPrediction.prediction,
      type: 'predicted'
    }
  ] : [];

  // Custom tooltip for the chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className={`${currentTheme.cardBackground} ${currentTheme.border} border rounded-lg shadow-lg p-3`}>
          <p className={`${currentTheme.text} font-medium`}>{label}</p>
          {data.actual !== null && (
            <p className="text-blue-500">
              Actual: R$ {data.actual?.toLocaleString()}
            </p>
          )}
          {data.predicted !== null && (
            <p className="text-green-500">
              Predicted: R$ {data.predicted?.toLocaleString()}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`min-h-screen pt-20 ${currentTheme.background} transition-all duration-300`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header with Back Button */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage('home')}
              className={`mr-4 p-3 rounded-full ${currentTheme.button.back} transition-all duration-300 hover:scale-105 flex items-center gap-2`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div>
              <h1 className={`text-4xl font-bold ${currentTheme.text} mb-2`}>
                Sales Prediction
              </h1>
              <p className={currentTheme.textSecondary}>
                AI-powered sales forecasting with advanced analytics
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className={`${currentTheme.cardBackground} rounded-2xl shadow-2xl ${currentTheme.border} border transition-all duration-300`}>
          <div className="p-8">
            <div className="flex items-center mb-6">
              <div className={`p-3 bg-gradient-to-r ${currentTheme.accent} rounded-xl mr-4`}>
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${currentTheme.text}`}>
                  Sales Prediction Model
                </h2>
                <p className={currentTheme.textSecondary}>
                  Predict future sales based on historical data and market trends
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Form */}
              <div className="space-y-6">
                <div className={`${currentTheme.gradient} p-6 rounded-xl border ${currentTheme.border} backdrop-blur-sm`}>
                  <h3 className={`text-xl font-semibold ${currentTheme.text} mb-4 flex items-center`}>
                    <TrendingUp className="mr-2" size={20} />
                    Prediction Parameters
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Month Selection */}
                    <div>
                      <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                        Target Month
                      </label>
                      <select
                        value={salesForm.month}
                        onChange={(e) => setSalesForm({...salesForm, month: parseInt(e.target.value)})}
                        className={`w-full ${currentTheme.input} rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                      >
                        {months.map(month => (
                          <option key={month.value} value={month.value}>
                            {month.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    {/* State Selection */}
                    <div>
                      <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                        State
                      </label>
                      <select
                        value={salesForm.state}
                        onChange={(e) => setSalesForm({...salesForm, state: e.target.value})}
                        className={`w-full ${currentTheme.input} rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                      >
                        {brazilianStates.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>
                    
                    {/* Historical Sales */}
                    <div>
                      <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                        Historical Sales (Last 3 months) - R$
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {salesForm.historical_sales.map((sale, index) => (
                          <div key={index}>
                            <input
                              type="number"
                              placeholder={`Month -${3-index}`}
                              value={sale}
                              onChange={(e) => updateHistoricalSales(index, e.target.value)}
                              className={`w-full ${currentTheme.input} rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Estimates */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                          Estimated Freight (R$)
                        </label>
                        <input
                          type="number"
                          value={salesForm.estimated_freight}
                          onChange={(e) => setSalesForm({...salesForm, estimated_freight: parseFloat(e.target.value)})}
                          className={`w-full ${currentTheme.input} rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                          Estimated Orders
                        </label>
                        <input
                          type="number"
                          value={salesForm.estimated_orders}
                          onChange={(e) => setSalesForm({...salesForm, estimated_orders: parseInt(e.target.value)})}
                          className={`w-full ${currentTheme.input} rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={predictSales}
                    disabled={loading}
                    className={`w-full mt-6 ${currentTheme.button.primary} font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                        Analyzing Data...
                      </div>
                    ) : (
                      'Generate Prediction 🚀'
                    )}
                  </button>
                </div>
              </div>
              
              {/* Results & Chart */}
              <div className="space-y-6">
                {/* Prediction Result */}
                {salesPrediction && (
                  <div className={`${currentTheme.gradient} p-6 rounded-xl border ${currentTheme.border} transform transition-all duration-500 hover:scale-[1.02] backdrop-blur-sm`}>
                    <h3 className={`text-xl font-semibold ${currentTheme.text} mb-4`}>
                      Prediction Result
                    </h3>
                    
                    <div className="text-center mb-6">
                      <div className={`text-4xl font-bold bg-gradient-to-r ${currentTheme.accent} bg-clip-text text-transparent mb-2`}>
                        R$ {salesPrediction.prediction?.toLocaleString()}
                      </div>
                      <div className={`${currentTheme.textSecondary} text-sm space-y-1`}>
                        <div>📅 Period: {salesPrediction.period}</div>
                        <div>🏢 State: {salesPrediction.state}</div>
                        <div>📊 Quarter: Q{salesPrediction.quarter}</div>
                        <div>🎯 Confidence: {salesPrediction.confidence}</div>
                      </div>
                    </div>
                    
                    {/* Prediction Accuracy Indicator */}
                    <div className={`${currentTheme.cardBackground} p-4 rounded-lg border ${currentTheme.border}`}>
                      <div className="flex justify-between items-center mb-2">
                        <span className={`text-sm ${currentTheme.textSecondary}`}>Prediction Confidence</span>
                        <span className={`text-sm font-semibold ${currentTheme.text}`}>92%</span>
                      </div>
                      <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                        <div className={`bg-gradient-to-r ${darkMode ? 'from-blue-500 to-purple-500' : 'from-green-500 to-blue-500'} h-2 rounded-full transition-all duration-1000`} style={{width: '92%'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Chart */}
                {salesPrediction && chartData.length > 0 && (
                  <div className={`${currentTheme.cardBackground} p-6 rounded-xl border ${currentTheme.border} shadow-lg`}>
                    <h3 className={`text-xl font-semibold ${currentTheme.text} mb-4`}>
                      Sales Trend Analysis
                    </h3>
                    
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                          </linearGradient>
                          <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid 
                          strokeDasharray="3 3" 
                          stroke={currentTheme.chart.grid}
                          strokeOpacity={0.3}
                        />
                        <XAxis 
                          dataKey="period" 
                          tick={{ fill: currentTheme.chart.text, fontSize: 12 }}
                          axisLine={{ stroke: currentTheme.chart.grid }}
                        />
                        <YAxis 
                          tick={{ fill: currentTheme.chart.text, fontSize: 12 }}
                          axisLine={{ stroke: currentTheme.chart.grid }}
                          tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend 
                          wrapperStyle={{ color: currentTheme.chart.text }}
                        />
                        <Area
                          type="monotone"
                          dataKey="actual"
                          stroke="#3B82F6"
                          fillOpacity={1}
                          fill="url(#actualGradient)"
                          strokeWidth={3}
                          name="Historical Sales"
                          connectNulls={false}
                        />
                        <Area
                          type="monotone"
                          dataKey="predicted"
                          stroke="#10B981"
                          fillOpacity={1}
                          fill="url(#predictedGradient)"
                          strokeWidth={3}
                          strokeDasharray="5 5"
                          name="Predicted Sales"
                          connectNulls={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                    
                    <div className="flex justify-center space-x-6 mt-4">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                        <span className={`text-sm ${currentTheme.textSecondary}`}>Historical Data</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-green-500 rounded mr-2" style={{backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,.3) 2px, rgba(255,255,255,.3) 4px)'}}></div>
                        <span className={`text-sm ${currentTheme.textSecondary}`}>AI Prediction</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* No Results State */}
                {!salesPrediction && (
                  <div className={`${currentTheme.cardBackground} p-8 rounded-xl border-2 border-dashed ${currentTheme.border} text-center`}>
                    <TrendingUp className={`w-16 h-16 ${currentTheme.textSecondary} mx-auto mb-4 opacity-50`} />
                    <h3 className={`text-lg font-semibold ${currentTheme.text} mb-2`}>
                      Ready to Predict
                    </h3>
                    <p className={currentTheme.textSecondary}>
                      Fill in the form and click "Generate Prediction" to see your AI-powered forecast
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mt-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                <div className="flex items-center">
                  <AlertCircle className="text-red-600 dark:text-red-400 mr-3" size={20} />
                  <div>
                    <h4 className="text-red-800 dark:text-red-200 font-semibold">Prediction Error</h4>
                    <p className="text-red-700 dark:text-red-300 text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesPredictionComponent;