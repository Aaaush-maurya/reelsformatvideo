import { Link } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'

const NotFound = () => {
  const { isDark } = useTheme()

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center py-24 ${
      isDark ? 'bg-black' : 'bg-gradient-to-br from-orange-50 to-red-50'
    }`}>
      <div className="text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
            <span className="text-6xl">🍽️</span>
          </div>
          <h1 className={`text-6xl font-extrabold mb-4 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent`}>
            404
          </h1>
          <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
            Oops! This page seems to have wandered off like a lost recipe.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            to="/"
            className={`inline-block px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 ${
              isDark 
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg'
            }`}
          >
            🏠 Back to FoodReel
          </Link>
          
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>While you're here, why not explore some delicious food content?</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound


