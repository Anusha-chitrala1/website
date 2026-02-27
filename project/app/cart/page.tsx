'use client';

import { useState } from 'react';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Silk Saree - Red', price: 2999, quantity: 1, image: 'bg-red-100' },
    { id: 2, name: 'Gold Necklace', price: 15999, quantity: 1, image: 'bg-yellow-100' },
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-orange-600">Anuvarnika</a>
          <div className="flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-orange-600">Home</a>
            <a href="/products" className="text-gray-700 hover:text-orange-600">Products</a>
            <a href="/cart" className="text-orange-600 font-medium">Cart ({cartItems.length})</a>
            <a href="/auth/login" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">Login</a>
          </div>
        </div>
      </nav>

      <main className="py-8">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
              <a href="/products" className="bg-orange-600 text-white px-6 py-3 rounded hover:bg-orange-700">
                Continue Shopping
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-lg shadow mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-20 h-20 ${item.image} rounded flex items-center justify-center`}>
                        <span className="text-xs text-gray-500">IMG</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <p className="text-orange-600 font-bold">₹{item.price}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-50"
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-50"
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => updateQuantity(item.id, 0)}
                        className="text-red-500 hover:text-red-700 px-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-lg shadow sticky top-24">
                  <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>₹{total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span>₹99</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span>₹{total + 99}</span>
                    </div>
                  </div>
                  <button className="w-full bg-orange-600 text-white py-3 rounded hover:bg-orange-700 mb-2">
                    Proceed to Checkout
                  </button>
                  <a href="/products" className="block text-center text-orange-600 hover:text-orange-700">
                    Continue Shopping
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}