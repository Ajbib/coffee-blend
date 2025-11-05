import React, { useState } from 'react';
import { FaCalendar, FaClock, FaUser, FaPhone, FaEnvelope, FaUsers, FaComment } from 'react-icons/fa';

const BookingForm = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Table booked successfully! We look forward to seeing you.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      specialRequests: ''
    });
  };

  // Get today's date in YYYY-MM-DD format for min date
  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <section id="booking" className="py-20 bg-amber-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-dancing font-bold mb-4">
              Book Your Table
            </h1>
            <p className="text-xl text-amber-100 max-w-2xl mx-auto">
              Reserve your spot for an unforgettable coffee experience
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="md:flex">
              {/* Form Section */}
              <div className="md:w-1/2 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div className="relative">
                    <FaUser className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Phone Field */}
                  <div className="relative">
                    <FaPhone className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Date and Time Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <FaCalendar className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={getTodayDate()}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800 transition-all duration-300"
                        required
                      />
                    </div>

                    <div className="relative">
                      <FaClock className="absolute left-3 top-3 text-gray-400" />
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800 transition-all duration-300 appearance-none"
                        required
                      >
                        <option value="">Select Time</option>
                        <option value="08:00">8:00 AM</option>
                        <option value="08:30">8:30 AM</option>
                        <option value="09:00">9:00 AM</option>
                        <option value="09:30">9:30 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="10:30">10:30 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="11:30">11:30 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="12:30">12:30 PM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="13:30">1:30 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="14:30">2:30 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="15:30">3:30 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="16:30">4:30 PM</option>
                        <option value="17:00">5:00 PM</option>
                        <option value="17:30">5:30 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="18:30">6:30 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:00">8:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Guests Field */}
                  <div className="relative">
                    <FaUsers className="absolute left-3 top-3 text-gray-400" />
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800 transition-all duration-300 appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                      <option value="9">9+ Guests (Contact us)</option>
                    </select>
                  </div>

                  {/* Special Requests Field */}
                  <div className="relative">
                    <FaComment className="absolute left-3 top-3 text-gray-400" />
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      placeholder="Any special requests? (Allergies, celebrations, etc.)"
                      rows="4"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800 transition-all duration-300 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Book Table Now
                  </button>

                  {/* Additional Info */}
                  <p className="text-center text-gray-500 text-sm">
                    We'll confirm your reservation via email within 2 hours.
                  </p>
                </form>
              </div>

              {/* Info Section */}
              <div className="md:w-1/2 bg-amber-800 p-8 flex items-center">
                <div className="text-amber-100">
                  <h2 className="text-3xl font-dancing font-bold mb-6">
                    Why Book With Us?
                  </h2>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Best coffee blends in town with 50+ varieties</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Cozy and comfortable atmosphere perfect for meetings</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Free high-speed Wi-Fi and charging ports at every table</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Friendly and professional baristas</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Freshly baked pastries and delicious meals</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <span className="text-sm">✓</span>
                      </div>
                      <span>Outdoor seating available with beautiful garden view</span>
                    </li>
                  </ul>

                  {/* Contact Info */}
                  <div className="bg-amber-700 rounded-lg p-6">
                    <h3 className="font-semibold mb-3">Need immediate assistance?</h3>
                    <div className="space-y-2 text-sm">
                      <p>📞 <strong>Call us:</strong> +1 (555) 123-4567</p>
                      <p>✉️ <strong>Email:</strong> reservations@coffeeblend.com</p>
                      <p>🕒 <strong>Response time:</strong> Within 15 minutes during business hours</p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="mt-6">
                    <h3 className="font-semibold mb-3">Business Hours</h3>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span>Monday - Friday:</span>
                        <span>7:00 AM - 9:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday:</span>
                        <span>8:00 AM - 10:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday:</span>
                        <span>8:00 AM - 8:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Booking Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-amber-800 rounded-lg transition-transform duration-300 hover:scale-105">
              <div className="text-2xl mb-3">💼</div>
              <h3 className="font-semibold mb-2">Business Meetings</h3>
              <p className="text-amber-100 text-sm">Perfect environment for productive meetings</p>
            </div>
            <div className="text-center p-6 bg-amber-800 rounded-lg transition-transform duration-300 hover:scale-105">
              <div className="text-2xl mb-3">🎉</div>
              <h3 className="font-semibold mb-2">Special Events</h3>
              <p className="text-amber-100 text-sm">Celebrate birthdays and anniversaries</p>
            </div>
            <div className="text-center p-6 bg-amber-800 rounded-lg transition-transform duration-300 hover:scale-105">
              <div className="text-2xl mb-3">💻</div>
              <h3 className="font-semibold mb-2">Remote Work</h3>
              <p className="text-amber-100 text-sm">Comfortable spots with power outlets</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;