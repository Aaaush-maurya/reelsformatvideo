import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useState, useEffect } from 'react';

const Home = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen transition-all duration-700 ${
      isDark 
        ? 'bg-gradient-to-br from-black via-black to-black text-white' 
        : 'bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 text-gray-900'
    }`}>
      {/* Food-themed Background Pattern */}
      <div className="fixed inset-0 opacity-[0.03] dark:opacity-[0.05]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? '#f97316' : '#dc2626'} 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}></div>
      </div>

      {/* Navigation Header */}
      <nav className={`relative z-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 backdrop-blur-md border-b transition-all duration-500 ${
        isDark 
          ? 'bg-black/90 border-gray-700/50' 
          : 'bg-white/90 border-orange-200/50'
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className={`flex items-center space-x-3 sm:space-x-4 transition-all duration-700 ${
            isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
          }`}>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm sm:text-lg">🍽️</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-clip-text text-transparent tracking-tight">
              FoodReel
            </h1>
          </div>
          
          <div className={`flex items-center space-x-3 sm:space-x-6 transition-all duration-700 delay-200 ${
            isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
          }`}>
            <button
              onClick={toggleTheme}
              className={`p-2 sm:p-2.5 rounded-lg transition-all duration-300 hover:scale-105 ${
                isDark 
                  ? 'bg-black hover:bg-gray-900 text-yellow-400 border border-gray-700' 
                  : 'bg-orange-100 hover:bg-orange-200 text-orange-600 border border-orange-200'
              }`}
            >
              <span className="text-base sm:text-lg">{isDark ? '☀️' : '🌙'}</span>
            </button>
            
            <div className="flex space-x-2 sm:space-x-3">
              <Link
                to="/user/login"
                className={`px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base ${
                  isDark
                    ? 'bg-orange-600 hover:bg-orange-700 text-white'
                    : 'bg-orange-500 hover:bg-orange-600 text-white'
                }`}
              >
                <span className="hidden sm:inline">Sign In</span>
                <span className="sm:hidden">Login</span>
              </Link>
              <Link
                to="/food-partner/login"
                className={`px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base ${
                  isDark
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                }`}
              >
                <span className="hidden sm:inline">Partner Login</span>
                <span className="sm:hidden">Partner</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto text-center">
          <div className={`mb-12 sm:mb-16 transition-all duration-1000 delay-300 ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 text-gray-800 dark:text-white tracking-tight">
              Discover Amazing
              <span className="block bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-clip-text text-transparent mt-2">
                Food Reels
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 dark:text-gray-300 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed">
              Watch mouth-watering food videos from local chefs and restaurants. 
              Discover new flavors and connect directly with food creators in your area.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-16 sm:mb-20 transition-all duration-1000 delay-500 ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <Link
              to="/user/register"
              className={`group px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 text-base sm:text-lg ${
                isDark
                  ? 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg hover:shadow-xl'
                  : 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              <span className="flex items-center space-x-2">
                <span>🍽️ Start Exploring</span>
                <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
              </span>
            </Link>
            
            <Link
              to="/food-partner/register"
              className={`px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 border-2 text-base sm:text-lg ${
                isDark
                  ? 'border-orange-500 hover:border-orange-400 text-orange-400 hover:text-orange-300'
                  : 'border-orange-500 hover:border-orange-600 text-orange-600 hover:text-orange-700'
              }`}
            >
              👨‍🍳 Join as Partner
            </Link>
          </div>

          {/* Features Preview */}
          <div className={`transition-all duration-1000 delay-700 ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <div className={`rounded-2xl p-6 sm:p-8 lg:p-12 border transition-all duration-500 ${
              isDark 
                ? 'bg-black/50 border-gray-700/50' 
                : 'bg-white/70 border-orange-200/50'
            } backdrop-blur-sm shadow-lg`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                <div className="text-center group">
                  <div className={`w-16 h-16 mx-auto mb-4 sm:mb-6 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isDark ? 'bg-orange-600/20' : 'bg-orange-100'
                  }`}>
                    <span className="text-2xl">📱</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 text-gray-900 dark:text-white">Mobile First</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                    Watch food reels on any device with smooth video playback and intuitive controls
                  </p>
                </div>
                
                <div className="text-center group">
                  <div className={`w-16 h-16 mx-auto mb-4 sm:mb-6 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isDark ? 'bg-red-600/20' : 'bg-red-100'
                  }`}>
                    <span className="text-2xl">🎥</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 text-gray-900 dark:text-white">Food Videos</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                    Discover delicious recipes and cooking techniques through engaging video content
                  </p>
                </div>
                
                <div className="text-center group">
                  <div className={`w-16 h-16 mx-auto mb-4 sm:mb-6 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isDark ? 'bg-orange-600/20' : 'bg-orange-100'
                  }`}>
                    <span className="text-2xl">🤝</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-3 text-gray-900 dark:text-white">Local Partners</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                    Connect with local chefs and restaurants in your area for authentic food experiences
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`px-4 sm:px-6 lg:px-8 py-16 sm:py-20 ${
        isDark ? 'bg-black/30' : 'bg-orange-50/50'
      }`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 dark:text-white">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Simple steps to discover amazing food content and connect with local creators
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            <div className="text-center">
              <div className={`w-16 h-16 mx-auto mb-4 sm:mb-6 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-bold ${
                isDark ? 'bg-orange-600 text-white' : 'bg-orange-500 text-white'
              }`}>
                01
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-gray-900 dark:text-white">Sign Up</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                Create your account as a user to explore food reels or as a partner to share your content
              </p>
            </div>
            
            <div className="text-center">
              <div className={`w-16 h-16 mx-auto mb-4 sm:mb-6 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-bold ${
                isDark ? 'bg-red-600 text-white' : 'bg-red-500 text-white'
              }`}>
                02
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-gray-900 dark:text-white">Watch & Share</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                Users discover delicious food videos, partners showcase their culinary creations
              </p>
            </div>
            
            <div className="text-center">
              <div className={`w-16 h-16 mx-auto mb-4 sm:mb-6 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-bold ${
                isDark ? 'bg-orange-600 text-white' : 'bg-orange-500 text-white'
              }`}>
                03
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-gray-900 dark:text-white">Connect</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                Connect directly with food creators and enjoy amazing culinary experiences
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t ${
        isDark ? 'bg-black border-gray-700' : 'bg-white border-orange-200'
      }`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-6 sm:space-y-0">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm sm:text-lg">🍽️</span>
              </div>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-clip-text text-transparent">
                FoodReel
              </span>
            </div>
            
            <div className="flex space-x-6 sm:space-x-8">
              <Link
                to="/user/register"
                className="text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-300 text-sm sm:text-base"
              >
                User Registration
              </Link>
              <Link
                to="/food-partner/register"
                className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-300 text-sm sm:text-base"
              >
                Partner Registration
              </Link>
            </div>
          </div>
          
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200 dark:border-gray-700">
            <p className="text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              © 2024 FoodReel. All rights reserved. Made with ❤️ for food lovers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
