import React, { useState } from 'react';
import NavBar from './Components/NavBar';
import Service from './Components/Service';
import Footer from './Components/Footer';
import Hero from './Components/Hero';
import Login from './Components/Login';
import Register from './Components/Register';
import SalesPredictionComponent from './Components/Predictions/SalesPrediction';
import ServicesModels from './Components/ServicesModels';
import CustomerSatisfactionPrediction from './Components/Predictions/CustomerSatisfactionPrediction';
import SalesOverviewAnalytics from './Components/Predictions/SalesOverviewAnalytics';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const Dashboard = () => {
    return (
      <div className={`min-h-screen pt-24 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-yellow-50 to-amber-50'}`}>
        <div className="container mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Sales Prediction Dashboard
            </h2>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Coming Soon - Full Dashboard Implementation
            </p>
            <button
              onClick={() => setCurrentPage('home')}
              className={`mt-6 px-6 py-3 rounded-xl font-medium transition-all ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-yellow-400 hover:bg-yellow-500'} text-white`}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  };

  const About = () => {
    return (
      <div className={`min-h-screen pt-24 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-yellow-50 to-amber-50'}`}>
        <div className="container mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              About Us
            </h2>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto mb-8`}>
              Eleva is a cutting-edge AI-powered sales prediction platform that helps businesses 
              make data-driven decisions. Our advanced machine learning algorithms analyze your 
              sales data to provide accurate forecasts and actionable insights.
            </p>
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 shadow-lg max-w-2xl mx-auto mb-8`}>
              <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Our Mission
              </h3>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                To empower businesses with intelligent sales predictions that drive growth, 
                optimize strategies, and unlock new opportunities in an ever-evolving marketplace.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className={`text-3xl font-bold ${darkMode ? 'text-blue-400' : 'text-yellow-600'} mb-2`}>95%</div>
                  <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Accuracy Rate</div>
                </div>
                <div>
                  <div className={`text-3xl font-bold ${darkMode ? 'text-blue-400' : 'text-yellow-600'} mb-2`}>10K+</div>
                  <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Happy Clients</div>
                </div>
                <div>
                  <div className={`text-3xl font-bold ${darkMode ? 'text-blue-400' : 'text-yellow-600'} mb-2`}>24/7</div>
                  <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Support</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => setCurrentPage('home')}
              className={`mt-6 px-6 py-3 rounded-xl font-medium transition-all ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-yellow-400 hover:bg-yellow-500'} text-white`}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <NavBar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      
      {/* Home Page */}
      {currentPage === 'home' && (
        <>
        <Hero darkMode={darkMode} setCurrentPage={setCurrentPage} />
          <Service darkMode={darkMode} />
        </>
      )}
      
      {/* Services Page */}
      {currentPage === 'services' && (
      <ServicesModels darkMode={darkMode} setCurrentPage={setCurrentPage} />
      )}
      
      {/* Dashboard Page */}
      {currentPage === 'dashboard' && <Dashboard />}
      
      {/* About Page */}
      {currentPage === 'about' && <About />}
      
      {/* Login Page */}
      {currentPage === 'login' && <Login darkMode={darkMode} setCurrentPage={setCurrentPage} />}
      
      {/* Register Page */}
      {currentPage === 'register' && <Register darkMode={darkMode} setCurrentPage={setCurrentPage} />}

      {/* Sales Prediction Page - Standalone */}
      {currentPage === 'sales-prediction-standalone' && (<SalesPredictionComponent darkMode={darkMode} setCurrentPage={setCurrentPage} />)}


        {currentPage === 'satisfaction-prediction' && (
        <CustomerSatisfactionPrediction darkMode={darkMode} setCurrentPage={setCurrentPage} />
        )}

        {currentPage === 'overview-prediction' && (
          <SalesOverviewAnalytics darkMode={darkMode} setCurrentPage={setCurrentPage} />
        )}

{currentPage === 'geographic-prediction' && (
  <div className={`min-h-screen pt-24 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-yellow-50 to-amber-50'}`}>
    <div className="container mx-auto px-6 py-8 text-center">
      <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        Geographic Sales Intelligence
      </h2>
      <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
        Coming Soon - Location-based sales prediction model
      </p>
      <button
        onClick={() => setCurrentPage('services')}
        className={`px-6 py-3 rounded-xl font-medium transition-all ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-yellow-400 hover:bg-yellow-500'} text-white`}
      >
        Back to Services
      </button>
    </div>
  </div>
)}

{currentPage === 'temporal-prediction' && (
  <div className={`min-h-screen pt-24 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-yellow-50 to-amber-50'}`}>
    <div className="container mx-auto px-6 py-8 text-center">
      <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        Temporal Sales Forecasting
      </h2>
      <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
        Coming Soon - Time-series sales prediction model
      </p>
      <button
        onClick={() => setCurrentPage('services')}
        className={`px-6 py-3 rounded-xl font-medium transition-all ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-yellow-400 hover:bg-yellow-500'} text-white`}
      >
        Back to Services
      </button>
    </div>
  </div>
)}


      {/* Footer - Show on all pages except login and register */}
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Footer darkMode={darkMode} />
      )}
    </div>
  );
};

export default App;