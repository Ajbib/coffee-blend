import React from 'react';
import { FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';
import { coffeeBlends, mainDishes, desserts, drinks } from '../data/menuData';

const MenuSection = ({ cartItems, onAddToCart, onRemoveFromCart }) => {
  const MenuCategory = ({ title, items }) => (
    <div className="mb-16">
      <h2 className="text-4xl font-dancing font-bold text-amber-900 text-center mb-12">
        {title}
      </h2>
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => {
          const cartItem = cartItems.find(cartItem => cartItem.id === item.id);
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div 
              key={item.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-playfair font-semibold text-gray-800 mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {item.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-dancing font-bold text-amber-700">
                    ${item.price}
                  </span>
                  
                  {quantity === 0 ? (
                    <button
                      onClick={() => onAddToCart(item)}
                      className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110"
                    >
                      <FaShoppingCart />
                    </button>
                  ) : (
                    <div className="flex items-center space-x-3 bg-amber-100 rounded-full px-4 py-2">
                      <button
                        onClick={() => onRemoveFromCart(item.id)}
                        className="text-amber-700 hover:text-amber-900 transition-colors duration-200"
                      >
                        <FaMinus size={14} />
                      </button>
                      <span className="text-amber-900 font-semibold">{quantity}</span>
                      <button
                        onClick={() => onAddToCart(item)}
                        className="text-amber-700 hover:text-amber-900 transition-colors duration-200"
                      >
                        <FaPlus size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="menu" className="py-20 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-dancing font-bold text-amber-900 mb-4">
            Our Delicious Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully crafted selection of coffee blends and delightful dishes
          </p>
        </div>

        <MenuCategory title="☕ Coffee Blends" items={coffeeBlends} category="coffee" />
        <MenuCategory title="🍽️ Main Dishes" items={mainDishes} category="main" />
        <MenuCategory title="🍰 Desserts" items={desserts} category="dessert" />
        <MenuCategory title="🥤 Drinks" items={drinks} category="drink" />
      </div>
    </section>
  );
};

export default MenuSection;