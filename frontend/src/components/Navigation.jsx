import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Navigation = () => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`px-6 py-4 shadow-lg transition-colors duration-300 ${
      isDark ? 'bg-black border-b border-gray-700' : 'bg-white/80 backdrop-blur-sm border-b border-orange-200'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">🍽️</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
            FoodReel
          </h1>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/')
                ? isDark
                  ? 'bg-orange-600 text-white'
                  : 'bg-orange-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-orange-100'
            }`}
          >
            Home
          </Link>
          
          <Link
            to="/user/login"
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/user/login')
                ? isDark
                  ? 'bg-orange-600 text-white'
                  : 'bg-orange-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-orange-100'
            }`}
          >
            User Login
          </Link>
          
          <Link
            to="/food-partner/login"
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/food-partner/login')
                ? isDark
                  ? 'bg-red-600 text-white'
                  : 'bg-red-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-red-100'
            }`}
          >
            Partner Login
          </Link>
        </div>
        
        {/* Theme Toggle and Mobile Menu */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              isDark 
                ? 'bg-black hover:bg-gray-900 text-yellow-400' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
          
          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isDark 
                ? 'bg-black hover:bg-gray-900 text-white' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
            }`}
            aria-label="Toggle mobile menu"
          >
            ☰
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation (can be expanded with state management) */}
      <div className="md:hidden mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex flex-col space-y-2">
          <Link
            to="/"
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/')
                ? isDark
                  ? 'bg-orange-600 text-white'
                  : 'bg-orange-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-orange-100'
            }`}
          >
            Home
          </Link>
          
          <Link
            to="/user/login"
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/user/login')
                ? isDark
                  ? 'bg-orange-600 text-white'
                  : 'bg-orange-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-orange-100'
            }`}
          >
            User Login
          </Link>
          
          <Link
            to="/food-partner/login"
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive('/food-partner/login')
                ? isDark
                  ? 'bg-red-600 text-white'
                  : 'bg-red-500 text-white'
                : isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-red-100'
            }`}
          >
            Partner Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;






