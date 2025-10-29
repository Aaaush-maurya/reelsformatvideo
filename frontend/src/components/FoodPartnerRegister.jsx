import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

const FoodPartnerRegister = () => {
  const { isDark, toggleTheme } = useTheme()
  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const navigate = useNavigate()

  const handleSubmit = async(e) => {
    e.preventDefault()
    await axios.post('http://localhost:5000/api/auth/food-partner/register',{
      name: formData.businessName,
      contactName: formData.contactPerson,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      password: formData.password
    },{
      withCredentials: true
    })
    .then(response => {
      console.log('Food Partner register:', response.data)
      navigate('/create-food')
    })
    .catch(error => {
      console.error('Food Partner register error:', error)
    })
  }


  return (
    <div className={`min-h-screen transition-all duration-700 ${
      isDark 
        ? 'bg-black' 
        : 'bg-gray-50'
    }`}>
      {/* Navigation */}
      <nav className={`relative z-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 backdrop-blur-md border-b transition-all duration-500 ${
        isDark 
          ? 'bg-black/90 border-gray-700/50' 
          : 'bg-white/90 border-orange-200/50'
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 sm:space-x-4 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm sm:text-lg">🍽️</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-clip-text text-transparent tracking-tight">
              FoodReel
            </h1>
          </Link>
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
        </div>
      </nav>

      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className={`max-w-2xl w-full space-y-8 p-8 rounded-2xl shadow-xl border transition-all duration-500 ${
          isDark ? 'bg-black/90 border-gray-700/50' : 'bg-white/90 border-orange-200/50'
        } backdrop-blur-sm`}>

          {/* Header */}
          <div className="text-center">
            <div className={`mx-auto h-16 w-16 rounded-2xl flex items-center justify-center mb-4 ${
              isDark ? 'bg-orange-600/20' : 'bg-orange-100'
            } border border-orange-200 dark:border-orange-700/50`}>
              <span className="text-2xl">🍽️</span>
            </div>
            <h2 className={`text-3xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Food Partner Registration
            </h2>
            <p className={`mt-2 text-sm ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Join as a food partner and start serving delicious meals
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="businessName" className={`block text-sm font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Business Name *
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={handleChange}
                  className={`mt-1 block w-full px-4 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 ${
                    isDark 
                      ? 'bg-black/50 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Enter your business name"
                />
              </div>

              <div>
                <label htmlFor="contactPerson" className={`block text-sm font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Contact Person Name *
                </label>
                <input
                  id="contactPerson"
                  name="contactPerson"
                  type="text"
                  required
                  value={formData.contactPerson}
                  onChange={handleChange}
                  className={`mt-1 block w-full px-4 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 ${
                    isDark 
                      ? 'bg-black/50 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Enter contact person name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className={`block text-sm font-medium ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Business Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={`mt-1 block w-full px-4 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 ${
                      isDark 
                        ? 'bg-gray-700/50 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                    placeholder="business@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={`block text-sm font-medium ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className={`mt-1 block w-full px-4 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 ${
                      isDark 
                        ? 'bg-gray-700/50 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="address" className={`block text-sm font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Business Address *
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className={`mt-1 block w-full px-4 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 ${
                    isDark 
                      ? 'bg-black/50 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Enter your business address"
                />
              </div>

              <div>
                <label htmlFor="password" className={`block text-sm font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Password *
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={`mt-1 block w-full px-4 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 ${
                    isDark 
                      ? 'bg-black/50 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Create a password"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <span className="flex items-center space-x-2">
                  <span>Register as Food Partner</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </button>
            </div>

            <div className="text-center">
              <p className={`text-sm ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Already have a food partner account?{' '}
                <a href="/food-partner/login" className={`font-medium hover:underline transition-colors duration-300 ${
                  isDark ? 'text-orange-400 hover:text-orange-300' : 'text-orange-600 hover:text-orange-500'
                }`}>
                  Sign in
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default FoodPartnerRegister
