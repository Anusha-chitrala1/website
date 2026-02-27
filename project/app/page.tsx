export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-orange-600">Anuvarnika</a>
          <div className="flex items-center space-x-6">
            <a href="/" className="text-orange-600 font-medium">Home</a>
            <a href="/products" className="text-gray-700 hover:text-orange-600">Products</a>
            <a href="/about" className="text-gray-700 hover:text-orange-600">About</a>
            <a href="/cart" className="text-gray-700 hover:text-orange-600">Cart (0)</a>
            <a href="/auth/login" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">Login</a>
          </div>
        </div>
      </nav>
      
      <main>
        <section className="h-[500px] bg-gradient-to-r from-orange-500 to-pink-600 text-white flex items-center">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Discover Timeless Elegance</h1>
              <p className="text-xl mb-8">Authentic Indian sarees and exquisite jewellery, crafted with tradition and delivered with love.</p>
              <div className="flex space-x-4">
                <a href="/products" className="px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-gray-100 font-semibold">
                  Shop Now →
                </a>
                <a href="/products?category=sarees" className="px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-orange-600">
                  Explore Sarees
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center space-x-4">
                <div className="bg-orange-100 p-4 rounded-full">
                  <span className="text-orange-600 text-2xl">🚚</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Free Shipping</h3>
                  <p className="text-gray-600 text-sm">On orders above ₹999</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-orange-100 p-4 rounded-full">
                  <span className="text-orange-600 text-2xl">🔒</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Secure Payment</h3>
                  <p className="text-gray-600 text-sm">100% secure transactions</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-orange-100 p-4 rounded-full">
                  <span className="text-orange-600 text-2xl">🎧</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">24/7 Support</h3>
                  <p className="text-gray-600 text-sm">Dedicated customer care</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
              <p className="text-gray-600 text-lg">Explore our exquisite collections</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <a href="/products?category=sarees" className="group">
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-red-100 to-pink-100 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">Sarees</h3>
                      <p className="text-gray-600">Traditional & Designer</p>
                    </div>
                  </div>
                </div>
              </a>
              <a href="/products?category=jewellery" className="group">
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">Jewellery</h3>
                      <p className="text-gray-600">Gold & Silver Collection</p>
                    </div>
                  </div>
                </div>
              </a>
              <a href="/products?category=accessories" className="group">
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">Accessories</h3>
                      <p className="text-gray-600">Complete your look</p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-orange-500 to-pink-600 text-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Why Choose Anuvarnika?</h2>
            <p className="text-xl mb-12 text-gray-100">
              Experience the perfect blend of tradition and modernity
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-bold mb-2">100%</div>
                <p className="text-lg">Authentic Products</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">10K+</div>
                <p className="text-lg">Happy Customers</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">500+</div>
                <p className="text-lg">Unique Designs</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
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