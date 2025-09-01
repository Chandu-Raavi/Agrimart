import React from 'react';
import { Flame, Leaf, Shield, Truck, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HomeProps {
  onViewChange: (view: string) => void;
}

export function Home({ onViewChange }: HomeProps) {
  const { user } = useAuth();

  const features = [
    {
      icon: Leaf,
      title: '100% Organic',
      description: 'Certified organic products grown without harmful chemicals'
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'Rigorous quality checks ensure only the best reaches you'
    },
    {
      icon: Truck,
      title: 'Fresh Delivery',
      description: 'Farm-fresh products delivered directly to your doorstep'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-red-600/10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="flex justify-center items-center space-x-3 mb-6">
            <div className="relative">
              <Flame className="h-16 w-16 text-orange-600" />
              <div className="absolute inset-0 bg-orange-600 opacity-30 rounded-full blur-lg animate-pulse"></div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Farm Fresh
            <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Organic Goodness
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover the finest organic vegetables, pulses, and rice directly from certified organic farms. 
            Pure, natural, and sustainably grown for your family's health.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <button
                onClick={() => onViewChange('products')}
                className="group bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Shop Now</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            ) : (
              <button
                onClick={() => onViewChange('auth')}
                className="group bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose FireFresh?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to bringing you the freshest, healthiest organic produce
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-r from-orange-100 to-red-100 p-4 rounded-full">
                    <feature.icon className="h-8 w-8 text-orange-600" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Organic Categories
            </h2>
            <p className="text-xl text-gray-600">
              Fresh from farm to your table
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg"
                alt="Organic Vegetables"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-2xl font-bold">Vegetables</h3>
                <p className="text-white/90">Fresh & Organic</p>
              </div>
            </div>
            
            <div className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg"
                alt="Organic Pulses"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-2xl font-bold">Pulses</h3>
                <p className="text-white/90">Protein Rich</p>
              </div>
            </div>
            
            <div className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg"
                alt="Organic Rice"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-2xl font-bold">Rice</h3>
                <p className="text-white/90">Premium Quality</p>
              </div>
            </div>
          </div>
          
          {user && (
            <div className="text-center mt-12">
              <button
                onClick={() => onViewChange('products')}
                className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Explore All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-600 to-red-600">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Start Your Organic Journey?
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Join thousands of families who trust FireFresh for their organic needs
            </p>
            <button
              onClick={() => onViewChange('auth')}
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Join FireFresh Today
            </button>
          </div>
        </section>
      )}
    </div>
  );
}