import React from 'react'
import Home from './pages/Home'
import LogIn from './pages/LogIn'
import Cart from './pages/Cart'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import Prouducts from './pages/Prouduct'
import { Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar'


function App() {
  

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
     <NavBar/>
    <Routes>
      <Route path="/" element={<Home />} />
     <Route path="/login" element={<LogIn />} />
      <Route path="/cart" element={<Cart />} />
     <Route path="/prouducts" element={<Prouducts />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    
    </div>
  )
}

export default App;