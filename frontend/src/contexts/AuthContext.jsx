import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState(null) // 'user' or 'food-partner'
  const [loading, setLoading] = useState(true)

  // Check authentication status on app load
  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      // Try to get user info from both endpoints
      const [userResponse, partnerResponse] = await Promise.allSettled([
        axios.get('http://localhost:5000/api/auth/user/me', { withCredentials: true }),
        axios.get('http://localhost:5000/api/auth/food-partner/me', { withCredentials: true })
      ])

      if (userResponse.status === 'fulfilled') {
        setUser(userResponse.value.data.user)
        setUserType('user')
      } else if (partnerResponse.status === 'fulfilled') {
        setUser(partnerResponse.value.data.foodPartner)
        setUserType('food-partner')
      } else {
        setUser(null)
        setUserType(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setUser(null)
      setUserType(null)
    } finally {
      setLoading(false)
    }
  }

  const login = (userData, type) => {
    setUser(userData)
    setUserType(type)
  }

  const logout = () => {
    setUser(null)
    setUserType(null)
  }

  const isFoodPartner = () => userType === 'food-partner'
  const isUser = () => userType === 'user'
  const isAuthenticated = () => !!user

  return (
    <AuthContext.Provider value={{
      user,
      userType,
      loading,
      login,
      logout,
      isFoodPartner,
      isUser,
      isAuthenticated,
      checkAuthStatus
    }}>
      {children}
    </AuthContext.Provider>
  )
}

