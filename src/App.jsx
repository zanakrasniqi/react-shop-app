import React from 'react'
import Home from './pages/Home'
import LogIn from './pages/LogIn'
import Cart from './pages/Cart'
import Register from './pages/Register'
import NotFound from './pages/NotFound'
import Prouducts from './pages/Prouduct'
import { Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';



function App() {
  const navigate = useNavigate();
const [currentUser, setCurrentUser] = useState(null);
const handleLogin = (user) => {
  setCurrentUser(user);
}

const handleLogout = () => {
  setCurrentUser(null);
  navigate('/');
}
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
     <NavBar currentUser={currentUser} handleLogout={handleLogout} />
    <Routes>
      <Route path="/" element={<Home />} />
     <Route path="/login" element={<LogIn 
     currentUser={currentUser} onLogin={handleLogin}
     />} />
      <Route path="/cart" element={<Cart />} />
     <Route path="/prouducts" element={<Prouducts />} />
      <Route path="/register" element={<Register 
      currentUser={currentUser} 
      />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    
    </div>
  )
}

export default App;