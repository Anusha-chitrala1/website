export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-orange-600">Anuvarnika</a>
          <div className="flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-orange-600">Home</a>
            <a href="/products" className="text-gray-700 hover:text-orange-600">Products</a>
            <a href="/about" className="text-gray-700 hover:text-orange-600">About</a>
            <a href="/cart" className="text-gray-700 hover:text-orange-600">Cart</a>
            <a href="/auth/login" className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">Login</a>
          </div>
        </div>
      </nav>

      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input type="text" className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input type="email" className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message</label>
                  <textarea className="w-full px-3 py-2 border rounded" rows={4}></textarea>
                </div>
                <button className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700">
                  Send Message
                </button>
              </form>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-gray-600">info@anuvarnika.com</p>
                </div>
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-gray-600">+91 12345 67890</p>
                </div>
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-gray-600">123 Fashion Street, Mumbai, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}