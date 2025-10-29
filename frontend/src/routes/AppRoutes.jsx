import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from '../components/Home'
import UserLogin from '../components/UserLogin'
import UserRegister from '../components/UserRegister'
import FoodPartnerLogin from '../components/FoodPartnerLogin'
import FoodPartnerRegister from '../components/FoodPartnerRegister'
import NotFound from '../components/NotFound'
import CreateFood from '../components/CreateFood'
import Profile from '../components/Profile'
import Dashboard from '../components/Dashboard'

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
        <Route path="/food-partner/:id" element={<Profile/>} />
        <Route path="/create-food" element={<CreateFood />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default AppRoutes