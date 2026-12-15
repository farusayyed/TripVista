import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import DestinationDetails from './pages/DestinationDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import { clearDemoLogin, isDemoLoggedIn } from './utils/demoAuth'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => isDemoLoggedIn())

  function handleLogin() {
    setIsLoggedIn(true)
  }

  function handleLogout() {
    clearDemoLogin()
    setIsLoggedIn(false)
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destination/:id" element={<DestinationDetails />} />
          <Route
            path="/login"
            element={<Login isLoggedIn={isLoggedIn} onLogin={handleLogin} />}
          />
          <Route
            path="/register"
            element={<Register isLoggedIn={isLoggedIn} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
