import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavBar({ currentUser, handleLogout }) {
    const links = [
    {label: "Home", to: "/"},
    {label: "Prouducts", to: "/prouducts"},
    {label: "Cart", to: "/cart"},
   
  ]
  return (
    <header className="border-b border-slate-200 bg-white ">
        <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <Link to="/" className="text-xl font-bold text-slate-900">
                My Shop
            </Link>
            <ul className="flex  flex-wrap gap-x-5 gap-y-2 text-sm font-medium ">
                {links.map((link) => (
                    <li key={link.to}>
                     <NavLink
                        to={link.to} end
                        className="text-sm font-medium text-slate-700 hover:text-slate-900"
                    >
                        {link.label}
                    </NavLink>
                    </li>
                ))}
                {
                    currentUser ? (
                        <>
                        <li>
                            {currentUser.email}
                        </li>
                        <li>
                            <button onClick={handleLogout} className='rounded-lg bg-red-500 text-white hover:bg-red-600 px-2 py-2'>Logout</button>
                        </li>
                        </>
                    ):(
                        <>
                        <li>
                            <NavLink
                                to="/login"
                            >
                                Log In
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/register" >
                                Register
                            </NavLink>
                        </li>
                     
                        </>
                    )
                }
            
            </ul>
          
        </nav>
        </header>
  )
}

export default NavBar