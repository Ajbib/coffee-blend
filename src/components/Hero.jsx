import React from 'react';
import { FaStar, FaCoffee, FaHeart } from 'react-icons/fa';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&h=800&fit=crop")'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
        <div className="container mx-auto px-4 animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-dancing font-bold mb-6">
            Welcome to CoffeeBlend
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Experience the finest coffee blends in a cozy atmosphere that feels like home
          </p>
          
          {/* Rating */}
          <div className="flex justify-center items-center space-x-2 mb-8">
            <div className="flex text-amber-300">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} className="fill-current" />
              ))}
            </div>
            <span className="text-lg">Rated 4.9/5 by 500+ happy customers</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 transition-transform duration-300 hover:scale-105">
              <FaCoffee className="text-3xl mx-auto mb-4 text-amber-200" />
              <div className="text-3xl font-bold font-playfair">50+</div>
              <div className="text-amber-100">Coffee Varieties</div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 transition-transform duration-300 hover:scale-105">
              <FaHeart className="text-3xl mx-auto mb-4 text-amber-200" />
              <div className="text-3xl font-bold font-playfair">1000+</div>
              <div className="text-amber-100">Happy Customers</div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 transition-transform duration-300 hover:scale-105">
              <FaStar className="text-3xl mx-auto mb-4 text-amber-200" />
              <div className="text-3xl font-bold font-playfair">15+</div>
              <div className="text-amber-100">Years Experience</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-12 space-x-4">
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
              View Our Menu
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-amber-900 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
              Book a Table
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;