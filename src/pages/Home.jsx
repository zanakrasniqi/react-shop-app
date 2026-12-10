import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-content px-4 py-16">
      <p className="text-sm font-medium text-blue-700">
        My Shop
      </p>
      <h1 className="mt-3 max-w-2xl text-4xl font-bold">
       This is my shop
      </h1>
      <Link to="/prouducts" className="mt-8 inline-flex w-fit bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700">
        View Products
      </Link>
    </main>
  )
}

export default Home