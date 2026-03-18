import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './Components/NavBar'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Route, Routes, BrowserRouter, Navigate } from 'react-router-dom'
import Register from './Pages/Register'
import Login from './Pages/login'
import PrivateRoute from './Components/PrivateRoute'
import ClientDashboard from "./Pages/clientDashboard"
import LawyerDashboard from './Pages/lawyerDashboard'
import AdminDashboard from './Pages/adminDashboard'
import PublicRoute from './Components/PublicRoute'
import Landing from './Pages/Landing'
import { FindLawyers } from './Pages/FindLawyers'
import LawyerCases from './Pages/LawyerCases'
import AdminSeeLawyers from './Pages/AdminSeeLawyers'
import ProfilePage from './Pages/ProfilePage'

function HomePage() {
  const { auth, loading } = useAuth();
  
  if (loading) return null;  // Wait for auth check
  
  if (auth?.accessToken) {
    if (auth.role === "admin") return <Navigate to="/admin-dashboard" />;
    if (auth.role === "lawyer") return <Navigate to="/lawyer-dashboard" />;
    return <Navigate to="/client-dashboard" />;
  }
  
  return <Landing />;
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <AuthProvider>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage/>} />

        <Route path='/login' element={
          <PublicRoute>
            <Login/>
          </PublicRoute>
          }>          
        </Route>

        <Route path='/register' element={
          <PublicRoute>
            <Register/>
          </PublicRoute>
          }> 
        </Route>

        <Route path='/find-lawyers' element={
          <PrivateRoute allowedRoles={['client']}>
            <FindLawyers/>
          </PrivateRoute>
        } />

        <Route path='/client-dashboard' element={
          <PrivateRoute allowedRoles={['client']}>
            <ClientDashboard/>
          </PrivateRoute>
          }>
        </Route>

        <Route path='/admin-dashboard' element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminDashboard/>
          </PrivateRoute>
          }>
        </Route>

        <Route path='/lawyer-dashboard' element={
          <PrivateRoute allowedRoles={['lawyer']}>
            <LawyerDashboard/>
          </PrivateRoute>
          }>
        </Route>

        <Route path='/myCases' element={
          <PrivateRoute allowedRoles={['lawyer']}>
            <LawyerCases/>
          </PrivateRoute>
          }>
        </Route>

        <Route path='/seeLawyers' element={
          <PrivateRoute allowedRoles={['admin']}>
            <AdminSeeLawyers/>
          </PrivateRoute>
          }>
        </Route>

        <Route path='/profile' element={
          <PrivateRoute allowedRoles={['client', 'lawyer', 'admin']}>
            <ProfilePage/>
          </PrivateRoute>
          }>
        </Route>

      </Routes>
    </AuthProvider>
    </BrowserRouter>
    </>
  )
}

export default App

