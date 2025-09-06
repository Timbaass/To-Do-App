import { useState, useEffect } from 'react'
import {Routes, Route, Navigate} from 'react-router-dom'

import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'

import userService from './services/userService.js'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(null)

  useEffect(() => {
    userService
    .checkAuth()
    .then(responseData => setIsLoggedIn(responseData))
    .catch(() => setIsLoggedIn(false))
  }, [])

  return (
      <Routes>
        <Route path='/' element={isLoggedIn ? <HomePage setIsLoggedIn = {setIsLoggedIn}/> : <Navigate to={'/login'}/>}/>
        <Route path='/login' element={!isLoggedIn ? <LoginPage setIsLoggedIn = {setIsLoggedIn}/> : <Navigate to={'/'}/>}/>
        <Route path='signup' element={!isLoggedIn ? <SignUpPage setIsLoggedIn = {setIsLoggedIn}/> : <Navigate to={'/'}/>}/>
      </Routes>
  )
}

export default App