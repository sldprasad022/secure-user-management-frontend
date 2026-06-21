import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import UserDashboard from '../pages/user/UserDashboard'
import AdminDashboard from '../pages/admin/AdminDashboard'
import PrivateRoute from './PrivateRoute'
import AdminHome from '../pages/admin/AdminHome'
import ForgotPassword from '../pages/auth/ForgotPassword'
import Contact from '../pages/user/Contact'
import Home from '../pages/user/Home'
import About from '../pages/user/About'





const AppRoute = () => {
  return (
   <>
   <Routes>


      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />}/>

      <Route path="/admin-dashboard" element={<PrivateRoute element={AdminDashboard} requiredRole="ROLE_ADMIN"/>}>
          <Route index  element={<PrivateRoute element={AdminHome} requiredRole="ROLE_ADMIN"/>}/>
      </Route>

      <Route path="/user-dashboard" element={<PrivateRoute element={UserDashboard} requiredRole="ROLE_USER"/>}>
          <Route index element={<PrivateRoute element={Home} requiredRole="ROLE_USER"/>}/>
          <Route path="about" element={<PrivateRoute element={About} requiredRole="ROLE_USER"/>}/>
          <Route path="contact" element={<PrivateRoute element={Contact} requiredRole="ROLE_USER"/>}/>
      </Route>


   </Routes>
   </>
  )
}

export default AppRoute
