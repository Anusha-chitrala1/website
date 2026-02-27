export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-600">Anuvarnika</h1>
          <div className="flex space-x-4">
            <a href="/products" className="text-gray-700 hover:text-orange-600">Products</a>
            <a href="/auth/login" className="px-4 py-2 border rounded">Login</a>
          </div>
        </div>
      </nav>
      
      <main>
        <section className="h-96 bg-gradient-to-r from-orange-500 to-pink-600 text-white flex items-center">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold mb-4">Discover Timeless Elegance</h1>
            <p className="text-xl mb-8">Authentic Indian sarees and exquisite jewellery</p>
            <a href="/products" className="px-6 py-3 bg-white text-orange-600 rounded-lg">
              Shop Now
            </a>
          </div>
        </section>
        
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-8">Welcome to Anuvarnika</h2>
            <p className="text-lg text-gray-600">Your destination for authentic Indian fashion</p>
          </div>
        </section>
      </main>
      
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 Anuvarnika. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}