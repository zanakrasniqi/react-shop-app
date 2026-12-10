import React from 'react'

function Prouduct() {
 const products = [
    {
        id: 1,
        title: "Iphone",
        description: "This is the best phone",
        price: 999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aXBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        title: "Samsung",
        description: "This is the best phone",
        price: 899,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aXBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        title: "OnePlus",
        description: "This is the best phone",
        price: 799,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aXBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60"  
    }
]
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <h1 className="text-2xl font-bold">Products</h1>
        <div>
            {products.map((product) => (
                <div key={product.id} >
                    <img src={product.image} alt={product.title} className="h-48 w-full rounded-lg object-cover" />
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <p>${product.price}</p>
                </div>
            ))}
        </div>
    </main>
  )
}

export default Prouduct