// Add these missing imports at the top
import { 
  Sun, Moon, TrendingUp, ArrowRight, Menu, X, 
  Activity, Zap, Shield, Users // Add these missing imports
} from 'lucide-react';

const Hero = ({ darkMode, setCurrentPage }) => {
  const theme = {
    light: {
      bg: 'bg-gradient-to-br from-yellow-50 via-white to-amber-50',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      button: 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600',
      secondaryButton: 'border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900'
    },
    dark: {
      bg: 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      button: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700',
      secondaryButton: 'border-2 border-gray-600 text-gray-300 hover:border-gray-500 hover:text-white'
    }
  };

  const currentTheme = darkMode ? theme.dark : theme.light;

  return (
    <section className={`min-h-screen pt-24 ${currentTheme.bg} relative overflow-hidden`}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-yellow-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-16">
          <h1 className={`text-5xl md:text-7xl font-bold mb-8 ${currentTheme.text} leading-tight`}>
            Predict Your Sales
            <span className={`block ${darkMode ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400' : 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-500'}`}>
              With AI Power
            </span>
          </h1>
          
          <p className={`text-xl md:text-2xl ${currentTheme.textSecondary} max-w-4xl mx-auto mb-12 leading-relaxed`}>
            Transform your business intelligence with cutting-edge machine learning algorithms. 
            Predict future sales trends, optimize strategies, and make data-driven decisions.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
      
            <button
              onClick={() => setCurrentPage('sales-prediction-standalone')}
              className={`px-8 py-4 rounded-xl font-bold text-lg ${currentTheme.button} transition-all transform hover:scale-105 hover:shadow-lg flex items-center`}
            >
              Start Predicting
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            
            <button className={`px-8 py-4 rounded-xl font-bold text-lg ${currentTheme.secondaryButton} transition-all transform hover:scale-105 bg-transparent flex items-center`}>
              Watch Demo
              <Activity className="ml-2 h-5 w-5" />
            </button>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Zap, title: 'Lightning Fast', desc: 'Get predictions in seconds' },
              { icon: Shield, title: '95% Accurate', desc: 'Industry-leading precision' },
              { icon: Users, title: '10K+ Users', desc: 'Trusted by businesses' }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex p-4 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg mb-4`}>
                  <feature.icon className={`h-8 w-8 ${darkMode ? 'text-blue-400' : 'text-yellow-500'}`} />
                </div>
                <h3 className={`font-bold text-lg ${currentTheme.text} mb-2`}>{feature.title}</h3>
                <p className={currentTheme.textSecondary}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;