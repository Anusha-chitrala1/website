'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, Truck, HeadphonesIcon } from 'lucide-react';
import { Category, Product } from '@/types';

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, productsRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/products?limit=8'),
        ]);

        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          setCategories(categoriesData);
        }
        
        if (productsRes.ok) {
          const productsData = await productsRes.json();
          setFeaturedProducts(productsData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative h-[600px] bg-gradient-to-r from-orange-500 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Discover Timeless Elegance
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Authentic Indian sarees and exquisite jewellery, crafted with tradition and delivered with love.
            </p>
            <div className="flex space-x-4">
              <Link href="/products">
                <button className="px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-gray-100 flex items-center">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </Link>
              <Link href="/products?category=sarees">
                <button className="px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-orange-600">
                  Explore Sarees
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4">
              <div className="bg-orange-100 p-4 rounded-full">
                <Truck className="h-8 w-8 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Free Shipping</h3>
                <p className="text-gray-600 text-sm">On orders above ₹999</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-orange-100 p-4 rounded-full">
                <ShieldCheck className="h-8 w-8 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Secure Payment</h3>
                <p className="text-gray-600 text-sm">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-orange-100 p-4 rounded-full">
                <HeadphonesIcon className="h-8 w-8 text-orange-600" />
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600 text-lg">Explore our exquisite collections</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categories.map((category) => (
                <Link key={category._id} href={`/products?category=${category.slug}`}>
                  <div className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 bg-white rounded-lg border">
                    <div className="relative h-64 bg-gradient-to-br from-orange-100 to-pink-100">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <h3 className="text-3xl font-bold text-gray-900 mb-2">
                            {category.name}
                          </h3>
                          <p className="text-gray-600">{category.description}</p>
                          <button className="mt-4 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 group-hover:scale-105 transition-transform flex items-center mx-auto">
                            Explore Collection
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg">Handpicked favorites just for you</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-80 bg-gray-200 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link key={product._id} href={`/products/${product.slug}`}>
                  <div className="group cursor-pointer hover:shadow-lg transition-all duration-300 bg-white rounded-lg border">
                    <div className="relative h-64 bg-gray-100 overflow-hidden rounded-t-lg">
                      {product.discountPercentage > 0 && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold z-10">
                          {product.discountPercentage}% OFF
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-pink-50 flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Image</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 truncate group-hover:text-orange-600 transition">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-gray-900">
                            ₹{product.finalPrice.toFixed(2)}
                          </span>
                          {product.discountPercentage > 0 && (
                            <span className="ml-2 text-sm text-gray-500 line-through">
                              ₹{product.basePrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>
                      {product.totalStock < 10 && product.totalStock > 0 && (
                        <p className="text-xs text-orange-600 mt-2">
                          Only {product.totalStock} left!
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/products">
              <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center mx-auto">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-500 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
    </div>
  );
}