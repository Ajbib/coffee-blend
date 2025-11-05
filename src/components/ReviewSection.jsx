import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { customerReviews } from '../data/menuData';

const ReviewSection = () => {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-dancing font-bold text-amber-900 mb-4">
            What Our Customers Say
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our happy customers!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {customerReviews.map((review, index) => (
            <div 
              key={review.id}
              className="bg-amber-50 rounded-2xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FaQuoteLeft className="text-amber-300 text-2xl mb-4" />
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i}
                    className={i < review.rating ? "text-amber-400 fill-current" : "text-gray-300"}
                  />
                ))}
              </div>

              <p className="text-gray-700 mb-6 italic">
                "{review.comment}"
              </p>

              <div className="flex items-center">
                <img 
                  src={review.image} 
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{review.name}</h3>
                  <p className="text-amber-600 text-sm">Happy Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="animate-fade-in animation-delay-200">
            <div className="text-4xl font-dancing font-bold text-amber-700">500+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="animate-fade-in animation-delay-400">
            <div className="text-4xl font-dancing font-bold text-amber-700">4.9</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="animate-fade-in animation-delay-600">
            <div className="text-4xl font-dancing font-bold text-amber-700">50+</div>
            <div className="text-gray-600">Coffee Varieties</div>
          </div>
          <div className="animate-fade-in animation-delay-800">
            <div className="text-4xl font-dancing font-bold text-amber-700">15+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;