import React from 'react';
import { FaAward, FaSeedling, FaMugHot, FaHeart, FaUsers, FaClock } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-dancing font-bold text-amber-900 mb-4">
            Our Story
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From a small family dream to serving the finest coffee experiences since 2008
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Section */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&h=600&fit=crop" 
                alt="Coffee beans"
                className="rounded-2xl shadow-lg w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
              />
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&h=400&fit=crop" 
                alt="Coffee shop interior"
                className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8 transition-transform duration-300 hover:scale-105"
              />
              <img 
                src="https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=500&h=400&fit=crop" 
                alt="Barista making coffee"
                className="rounded-2xl shadow-lg w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
              />
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=600&fit=crop" 
                alt="Coffee art"
                className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8 transition-transform duration-300 hover:scale-105"
              />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-6 rounded-2xl shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-dancing font-bold">15+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div className="inline-block bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Since 2008
            </div>
            
            <h2 className="text-4xl font-playfair font-bold text-gray-800">
              Crafting Perfect Coffee Experiences
            </h2>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Founded in 2008 by the Johnson family, CoffeeBlend started as a small dream to share 
              our passion for exceptional coffee with our community. What began as a humble corner 
              café has grown into a beloved destination for coffee enthusiasts.
            </p>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              We travel the world to source the finest coffee beans, building direct relationships 
              with farmers who share our commitment to quality and sustainability. Every cup tells 
              a story of dedication, from seed to sip.
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-amber-50 p-6 rounded-2xl border-l-4 border-amber-500">
                <h3 className="font-semibold text-gray-800 mb-2">Our Mission</h3>
                <p className="text-gray-600 text-sm">
                  To create meaningful connections through exceptional coffee experiences while 
                  supporting sustainable farming practices.
                </p>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl border-l-4 border-amber-500">
                <h3 className="font-semibold text-gray-800 mb-2">Our Vision</h3>
                <p className="text-gray-600 text-sm">
                  To be the most loved coffee destination where every visit feels like coming home.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                Visit Our Cafe
              </button>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-amber-50 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-dancing font-bold text-amber-900 mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaSeedling className="text-amber-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We partner with farms that practice ethical and sustainable agriculture, 
                ensuring a better future for coffee communities.
              </p>
            </div>

            {/* Value 2 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaAward className="text-amber-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Quality</h3>
              <p className="text-gray-600">
                Every bean is carefully selected and roasted to perfection, delivering 
                consistent excellence in every cup.
              </p>
            </div>

            {/* Value 3 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHeart className="text-amber-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Community</h3>
              <p className="text-gray-600">
                We believe in building strong local communities and creating spaces 
                where everyone feels welcome and valued.
              </p>
            </div>

            {/* Value 4 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMugHot className="text-amber-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Craftsmanship</h3>
              <p className="text-gray-600">
                Our baristas are trained artisans who pour their passion into every 
                beverage they create.
              </p>
            </div>

            {/* Value 5 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-amber-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Team</h3>
              <p className="text-gray-600">
                We invest in our team's growth and wellbeing, because happy team 
                members create happy customers.
              </p>
            </div>

            {/* Value 6 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-amber-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Tradition</h3>
              <p className="text-gray-600">
                While we innovate, we honor traditional coffee-making methods that 
                have stood the test of time.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-16 text-center">
          <h2 className="text-4xl font-dancing font-bold text-amber-900 mb-4">
            Meet Our Founders
          </h2>
          <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
            The passionate individuals behind your perfect coffee experience
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Founder 1 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" 
                alt="John Johnson"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
              />
              <h3 className="text-xl font-semibold text-gray-800">John Johnson</h3>
              <p className="text-amber-600 mb-3">Founder & Head Roaster</p>
              <p className="text-gray-600 text-sm">
                With 20+ years in the coffee industry, John travels worldwide to source 
                the finest beans and perfects our unique roasting profiles.
              </p>
            </div>

            {/* Founder 2 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <img 
                src="./public/vince-veras-AJIqZDAUD7A-unsplash.jpg" 
                alt="Sarah Johnson"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
              />
              <h3 className="text-xl font-semibold text-gray-800">Sarah Johnson</h3>
              <p className="text-amber-600 mb-3">Co-Founder & Creative Director</p>
              <p className="text-gray-600 text-sm">
                Sarah creates the warm, welcoming atmosphere that makes CoffeeBlend 
                feel like home, while managing our community outreach programs.
              </p>
            </div>

            {/* Founder 3 */}
            <div className="text-center p-6 transition-all duration-300 hover:transform hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" 
                alt="Mike Johnson"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
              />
              <h3 className="text-xl font-semibold text-gray-800">Mike Johnson</h3>
              <p className="text-amber-600 mb-3">Head Barista & Trainer</p>
              <p className="text-gray-600 text-sm">
                Mike trains all our baristas in the art of coffee making and constantly 
                innovates new recipes to delight our customers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;