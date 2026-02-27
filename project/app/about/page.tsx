export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-orange-600">Anuvarnika</a>
          <div className="flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-orange-600">Home</a>
            <a href="/products" className="text-gray-700 hover:text-orange-600">Products</a>
            <a href="/about" className="text-orange-600 font-medium">About</a>
            <a href="/cart" className="text-gray-700 hover:text-orange-600">Cart</a>
            <a href="/auth/login" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">Login</a>
          </div>
        </div>
      </nav>

      <main>
        <section className="py-16 bg-gradient-to-r from-orange-500 to-pink-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">About Anuvarnika</h1>
            <p className="text-xl">Preserving tradition, embracing elegance</p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-gray-600 mb-4">
                  Founded with a passion for authentic Indian fashion, Anuvarnika has been serving customers 
                  with the finest collection of sarees, jewellery, and accessories for over a decade.
                </p>
                <p className="text-gray-600 mb-4">
                  We believe in preserving the rich cultural heritage of India while making it accessible 
                  to modern women who appreciate timeless elegance and craftsmanship.
                </p>
                <p className="text-gray-600">
                  Every piece in our collection is carefully curated to ensure authenticity, quality, 
                  and the perfect blend of traditional and contemporary styles.
                </p>
              </div>
              <div className="bg-gradient-to-br from-orange-100 to-pink-100 h-64 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">Our Story Image</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-600 text-2xl">✓</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Authentic Products</h3>
                <p className="text-gray-600">100% genuine products sourced directly from skilled artisans</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-600 text-2xl">★</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-gray-600">Carefully selected materials and superior craftsmanship</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-600 text-2xl">♥</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Customer Care</h3>
                <p className="text-gray-600">Dedicated support and hassle-free shopping experience</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-8">
              To make authentic Indian fashion accessible to women worldwide, while supporting 
              traditional artisans and preserving our cultural heritage for future generations.
            </p>
            <a href="/products" className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700">
              Explore Our Collection
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}