'use client';

import { useState, useEffect } from 'react';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState([]);

  // Get category from URL on page load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
      setSelectedCategory(category);
    }
  }, []);

  const products = [
    { id: 1, name: 'Silk Saree - Red', price: 2999, category: 'sarees', image: 'bg-red-100' },
    { id: 2, name: 'Cotton Saree - Blue', price: 1999, category: 'sarees', image: 'bg-blue-100' },
    { id: 3, name: 'Gold Necklace', price: 15999, category: 'jewellery', image: 'bg-yellow-100' },
    { id: 4, name: 'Silver Earrings', price: 3999, category: 'jewellery', image: 'bg-gray-100' },
    { id: 5, name: 'Designer Blouse', price: 1499, category: 'accessories', image: 'bg-pink-100' },
    { id: 6, name: 'Embroidered Dupatta', price: 899, category: 'accessories', image: 'bg-purple-100' },
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (product: any) => {
    alert(`Added ${product.name} to cart!`);
  };

  const handleCategoryChange = (category: string) => {
    console.log('Changing category to:', category);
    setSelectedCategory(category);
    
    // Scroll to products section
    const productsSection = document.querySelector('.grid');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-orange-600">Anuvarnika</a>
          <div className="flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-orange-600">Home</a>
            <a href="/products" className="text-orange-600 font-medium">Products</a>
            <a href="/cart" className="text-gray-700 hover:text-orange-600">Cart (0)</a>
            <a href="/auth/login" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">Login</a>
          </div>
        </div>
      </nav>
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">Our Products</h1>
            <p className="text-gray-600">Discover our collection of authentic Indian fashion</p>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => handleCategoryChange('all')}
                className={`px-6 py-2 rounded-full transition ${selectedCategory === 'all' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50'}`}
              >
                All Products ({products.length})
              </button>
              <button 
                onClick={() => handleCategoryChange('sarees')}
                className={`px-6 py-2 rounded-full transition ${selectedCategory === 'sarees' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50'}`}
              >
                Sarees ({products.filter(p => p.category === 'sarees').length})
              </button>
              <button 
                onClick={() => handleCategoryChange('jewellery')}
                className={`px-6 py-2 rounded-full transition ${selectedCategory === 'jewellery' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50'}`}
              >
                Jewellery ({products.filter(p => p.category === 'jewellery').length})
              </button>
              <button 
                onClick={() => handleCategoryChange('accessories')}
                className={`px-6 py-2 rounded-full transition ${selectedCategory === 'accessories' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-orange-50'}`}
              >
                Accessories ({products.filter(p => p.category === 'accessories').length})
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className={`h-48 ${product.image} rounded-t-lg flex items-center justify-center`}>
                  <span className="text-gray-500">Product Image</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-orange-600 mb-3">₹{product.price}</p>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700 transition"
                    >
                      Add to Cart
                    </button>
                    <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">
                      ♡
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Anuvarnika</h3>
              <p className="text-gray-400">Authentic Indian fashion and jewellery</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="/" className="block text-gray-400 hover:text-white">Home</a>
                <a href="/products" className="block text-gray-400 hover:text-white">Products</a>
                <a href="/about" className="block text-gray-400 hover:text-white">About</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <div className="space-y-2">
                <a href="/products?category=sarees" className="block text-gray-400 hover:text-white">Sarees</a>
                <a href="/products?category=jewellery" className="block text-gray-400 hover:text-white">Jewellery</a>
                <a href="/products?category=accessories" className="block text-gray-400 hover:text-white">Accessories</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>Email: info@anuvarnika.com</p>
                <p>Phone: +91 12345 67890</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Anuvarnika. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}