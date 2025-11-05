import React, { useState } from 'react';
import { FaCoffee, FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Header = ({ cartItems, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-amber-900 text-white sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <FaCoffee className="text-2xl text-amber-200" />
            <span className="text-2xl font-dancing font-bold">CoffeeBlend</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href='#home' className="hover:text-amber-200 transition-colors duration-300">Home</a>
            <a href='#menu' className="hover:text-amber-200 transition-colors duration-300">Menu</a>
            <a href='#reviews' className="hover:text-amber-200 transition-colors duration-300">Reviews</a>
            <a href='#booking' className="hover:text-amber-200 transition-colors duration-300">Book Table</a>
            <a href='#about' className="hover:text-amber-200 transition-colors duration-300">About</a>

          </nav>

          {/* Cart and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Cart Button */}
            <button 
              onClick={onCartClick}
              className="relative p-2 hover:bg-amber-800 rounded-full transition-colors duration-300"
            >
              <FaShoppingCart className="text-xl" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 animate-slide-up">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="hover:text-amber-200 transition-colors duration-300">Home</a>
              <a href="#menu" className="hover:text-amber-200 transition-colors duration-300">Menu</a>
              <a href="#about" className="hover:text-amber-200 transition-colors duration-300">About</a>
              <a href="#reviews" className="hover:text-amber-200 transition-colors duration-300">Reviews</a>
              <a href="#booking" className="hover:text-amber-200 transition-colors duration-300">Book Table</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;