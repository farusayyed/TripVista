import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import DestinationDetails from './pages/DestinationDetails'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destination/:id" element={<DestinationDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
