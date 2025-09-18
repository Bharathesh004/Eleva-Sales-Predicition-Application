import React, { useState, useEffect } from 'react';
import { 
  BarChart3, DollarSign, ShoppingCart, Users, 
  ArrowLeft, TrendingUp, MapPin, Activity,
  RefreshCw, AlertCircle, Target, Globe,
  ArrowUp, ArrowDown, Minus, PieChart
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell } from 'recharts';

const SalesOverviewAnalytics = ({ darkMode, setCurrentPage }) => {
  const [analytics, setAnalytics] = useState(null);
  const [geoAnalytics, setGeoAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [geoLoading, setGeoLoading] = useState(false);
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
      success: 'text-green-600',
      warning: 'text-amber-600',
      error: 'bg-red-50 border-red-200 text-red-800',
      chartColors: ['#f59e0b', '#d97706', '#92400e', '#78350f', '#451a03']
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      cardBg: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      border: 'border-gray-700',
      accent: 'bg-blue-600 hover:bg-blue-700',
      button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700',
      success: 'text-green-400',
      warning: 'text-amber-400',
      error: 'bg-red-900 border-red-700 text-red-300',
      chartColors: ['#3b82f6', '#1d4ed8', '#1e40af', '#1e3a8a', '#172554']
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  useEffect(() => {
    fetchAnalytics();
    fetchGeoAnalytics();
  }, []);

  const fetchGeoAnalytics = async () => {
    setGeoLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/analytics/geographic', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setGeoAnalytics(result);
    } catch (err) {
      // Mock geographic data for demo
      const mockGeoData = {
        state_analysis: {
          'California': { order_count: 2456, total_revenue: 387543.21, avg_order_value: 157.8, avg_freight: 18.5 },
          'Texas': { order_count: 1890, total_revenue: 298421.45, avg_order_value: 157.9, avg_freight: 16.2 },
          'New York': { order_count: 1654, total_revenue: 261234.87, avg_order_value: 157.9, avg_freight: 19.3 },
          'Florida': { order_count: 1423, total_revenue: 224765.43, avg_order_value: 158.0, avg_freight: 15.8 },
          'Illinois': { order_count: 1234, total_revenue: 194876.32, avg_order_value: 157.9, avg_freight: 17.1 }
        },
        top_cities: [
          { customer_state: 'California', customer_city: 'Los Angeles', price: 156789.43, order_id: 1234 },
          { customer_state: 'California', customer_city: 'San Francisco', price: 145632.21, order_id: 987 },
          { customer_state: 'Texas', customer_city: 'Houston', price: 134521.87, order_id: 876 }
        ]
      };
      setGeoAnalytics(mockGeoData);
    } finally {
      setGeoLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:5000/api/analytics/overview', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setAnalytics(result);
    } catch (err) {
      setError(err.message);
      // Mock data for demo purposes
      const mockData = {
        total_orders: 15642,
        total_revenue: 2456789.50,
        average_order_value: 157.23,
        unique_customers: 8934,
        top_states: {
          'California': 2456,
          'Texas': 1890,
          'New York': 1654,
          'Florida': 1423,
          'Illinois': 1234,
          'Pennsylvania': 1098,
          'Ohio': 987,
          'Georgia': 876,
          'North Carolina': 765,
          'Michigan': 654
        }
      };
      setAnalytics(mockData);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const prepareChartData = () => {
    if (!analytics?.top_states) return [];
    
    return Object.entries(analytics.top_states)
      .slice(0, 8)
      .map(([state, count]) => ({
        name: state.length > 10 ? state.substring(0, 10) + '...' : state,
        fullName: state,
        value: count,
        orders: count
      }));
  };

  const prepareGeoChartData = () => {
    if (!geoAnalytics?.state_analysis) return [];
    
    return Object.entries(geoAnalytics.state_analysis)
      .slice(0, 10)
      .map(([state, data]) => ({
        name: state.length > 10 ? state.substring(0, 10) + '...' : state,
        fullName: state,
        orders: data.order_count,
        revenue: data.total_revenue,
        avgOrder: data.avg_order_value,
        avgFreight: data.avg_freight
      }));
  };

  const prepareGeoPieData = () => {
    if (!geoAnalytics?.state_analysis) return [];
    
    const entries = Object.entries(geoAnalytics.state_analysis)
      .sort(([,a], [,b]) => b.total_revenue - a.total_revenue);
    
    const top5 = entries.slice(0, 5);
    const others = entries.slice(5).reduce((sum, [, data]) => sum + data.total_revenue, 0);
    
    const data = top5.map(([state, stateData]) => ({
      name: state,
      value: Math.round(stateData.total_revenue),
      orders: stateData.order_count
    }));
    
    if (others > 0) {
      data.push({ name: 'Others', value: Math.round(others), orders: 0 });
    }
    
    return data;
  };

  const MetricCard = ({ title, value, icon: Icon, trend, trendValue, color = currentTheme.success }) => (
    <div className={`${currentTheme.cardBg} rounded-2xl p-6 shadow-lg border ${currentTheme.border} hover:shadow-xl transition-all`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${currentTheme.accent} bg-opacity-20`}>
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
        {trend && (
          <div className={`flex items-center text-sm ${color}`}>
            {trend === 'up' && <ArrowUp className="h-4 w-4 mr-1" />}
            {trend === 'down' && <ArrowDown className="h-4 w-4 mr-1" />}
            {trend === 'neutral' && <Minus className="h-4 w-4 mr-1" />}
            {trendValue}
          </div>
        )}
      </div>
      <div>
        <p className={`text-sm ${currentTheme.textSecondary} mb-1`}>{title}</p>
        <p className={`text-2xl font-bold ${currentTheme.text}`}>{value}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className={`min-h-screen pt-24 pb-16 ${currentTheme.bg}`}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <RefreshCw className={`h-12 w-12 ${currentTheme.textSecondary} animate-spin mx-auto mb-4`} />
              <p className={`text-lg ${currentTheme.textSecondary}`}>Loading analytics...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-24 pb-16 ${currentTheme.bg}`}>
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setCurrentPage('services')}
            className={`flex items-center ${currentTheme.textSecondary} hover:${currentTheme.text} mb-6 transition-colors`}
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Services
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-xl ${currentTheme.accent} shadow-lg mr-4`}>
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className={`text-4xl font-bold ${currentTheme.text}`}>
                    Sales Overview Analytics
                  </h1>
                  <p className={`text-lg ${currentTheme.textSecondary} mt-2`}>
                    Comprehensive insights into your business performance
                  </p>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                fetchAnalytics();
                fetchGeoAnalytics();
              }}
              disabled={loading || geoLoading}
              className={`flex items-center px-4 py-2 rounded-xl font-medium ${currentTheme.button} text-white transition-all hover:shadow-lg disabled:opacity-50`}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${(loading || geoLoading) ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className={`${currentTheme.error} rounded-xl p-6 border mb-8`}>
            <div className="flex items-center">
              <AlertCircle className="h-6 w-6 mr-3" />
              <div>
                <h3 className="font-semibold">Connection Error</h3>
                <p className="text-sm mt-1">{error} - Showing demo data</p>
              </div>
            </div>
          </div>
        )}

        {analytics && (
          <>
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard
                title="Total Orders"
                value={formatNumber(analytics.total_orders)}
                icon={ShoppingCart}
                trend="up"
                trendValue="+12%"
                color={currentTheme.success}
              />
              <MetricCard
                title="Total Revenue"
                value={formatCurrency(analytics.total_revenue)}
                icon={DollarSign}
                trend="up"
                trendValue="+8.5%"
                color={currentTheme.success}
              />
              <MetricCard
                title="Average Order Value"
                value={formatCurrency(analytics.average_order_value)}
                icon={TrendingUp}
                trend="neutral"
                trendValue="0.2%"
                color={currentTheme.warning}
              />
              <MetricCard
                title="Unique Customers"
                value={formatNumber(analytics.unique_customers)}
                icon={Users}
                trend="up"
                trendValue="+15%"
                color={currentTheme.success}
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
              {/* Bar Chart - Top States */}
              <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border}`}>
                <div className="flex items-center mb-6">
                  <MapPin className={`h-6 w-6 ${currentTheme.textSecondary} mr-3`} />
                  <h3 className={`text-xl font-bold ${currentTheme.text}`}>
                    Top States by Orders
                  </h3>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={prepareChartData()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
                      <XAxis 
                        dataKey="name" 
                        stroke={currentTheme.textSecondary}
                        fontSize={12}
                        angle={-45}
                        textAnchor="end"
                        height={80}
                      />
                      <YAxis stroke={currentTheme.textSecondary} fontSize={12} />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                          border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                          borderRadius: '8px',
                          color: darkMode ? '#ffffff' : '#000000'
                        }}
                        formatter={(value, name, props) => [formatNumber(value), 'Orders']}
                        labelFormatter={(label) => prepareChartData().find(d => d.name === label)?.fullName || label}
                      />
                      <Bar dataKey="orders" fill={currentTheme.chartColors[0]} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Chart - Geographic Distribution by Revenue */}
              <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border}`}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <PieChart className={`h-6 w-6 ${currentTheme.textSecondary} mr-3`} />
                    <h3 className={`text-xl font-bold ${currentTheme.text}`}>
                      Revenue by State
                    </h3>
                  </div>
                  {geoLoading && <RefreshCw className={`h-4 w-4 ${currentTheme.textSecondary} animate-spin`} />}
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                          border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                          borderRadius: '8px',
                          color: darkMode ? '#ffffff' : '#000000'
                        }}
                        formatter={(value, name, props) => [
                          formatCurrency(value),
                          'Revenue',
                          props.payload?.orders ? `${formatNumber(props.payload.orders)} orders` : ''
                        ]}
                      />
                      <RechartsPieChart 
                        data={prepareGeoPieData()}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {prepareGeoPieData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={currentTheme.chartColors[index % currentTheme.chartColors.length]} />
                        ))}
                      </RechartsPieChart>
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Performance Insights */}
            <div className={`${currentTheme.cardBg} rounded-2xl p-8 shadow-xl border ${currentTheme.border}`}>
              <div className="flex items-center mb-6">
                <Target className={`h-6 w-6 ${currentTheme.textSecondary} mr-3`} />
                <h3 className={`text-xl font-bold ${currentTheme.text}`}>
                  Key Insights
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className={`p-6 rounded-xl border ${currentTheme.border}`}>
                  <h4 className={`font-semibold ${currentTheme.text} mb-2`}>Revenue Performance</h4>
                  <p className={`text-sm ${currentTheme.textSecondary}`}>
                    Total revenue of {formatCurrency(analytics.total_revenue)} with an average order value of {formatCurrency(analytics.average_order_value)}
                  </p>
                </div>
                
                <div className={`p-6 rounded-xl border ${currentTheme.border}`}>
                  <h4 className={`font-semibold ${currentTheme.text} mb-2`}>Customer Base</h4>
                  <p className={`text-sm ${currentTheme.textSecondary}`}>
                    {formatNumber(analytics.unique_customers)} unique customers across {formatNumber(analytics.total_orders)} orders
                  </p>
                </div>
                
                <div className={`p-6 rounded-xl border ${currentTheme.border}`}>
                  <h4 className={`font-semibold ${currentTheme.text} mb-2`}>Geographic Reach</h4>
                  <p className={`text-sm ${currentTheme.textSecondary}`}>
                    Active presence in {Object.keys(analytics.top_states).length} states with California leading at {formatNumber(Object.values(analytics.top_states)[0])} orders
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SalesOverviewAnalytics;