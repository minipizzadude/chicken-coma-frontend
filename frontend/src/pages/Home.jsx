import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, Award, Flame, Leaf, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { restaurantInfo, featuredItems, reviews, deliveryPlatforms } from '../mock';

const Home = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(180deg, #ECEC75 0%, #f5f5dc 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="flex items-center bg-white px-3 py-1.5 rounded-full shadow-sm">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1.5 font-semibold text-lg">{restaurantInfo.rating}</span>
                  <span className="ml-1 text-gray-600 text-sm">({restaurantInfo.reviewCount} reviews)</span>
                </div>
              </div>
              
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-black leading-tight">
                Berlin's Crispiest Korean Fried Chicken
              </h1>
              
              <p className="text-xl text-gray-700 leading-relaxed">
                {restaurantInfo.description}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/menu">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-lg">
                    View Menu
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <a href="tel:+493012345678">
                  <Button size="lg" variant="outline" className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-6 text-lg">
                    Call to Order
                  </Button>
                </a>
              </div>

              <div className="flex flex-wrap gap-6 pt-4 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">{restaurantInfo.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <div className="flex flex-col">
                    <span className="text-gray-700">{restaurantInfo.hours}</span>
                    <span className="text-gray-600 text-xs">{restaurantInfo.hoursClosed}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">{restaurantInfo.priceRange} per person</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
                  alt="Korean Fried Chicken"
                  className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-3">
                    <Flame className="w-8 h-8 text-orange-500" />
                    <div>
                      <p className="font-semibold text-lg">Hot & Fresh</p>
                      <p className="text-sm text-gray-600">Made to order</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-3">
                    <Leaf className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="font-semibold text-lg">Vegan Options</p>
                      <p className="text-sm text-gray-600">Plant-based available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Online Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-black mb-4">Order Online</h2>
          <p className="text-gray-600 text-lg mb-8">Get Chicken Coma delivered straight to your door</p>
          <div className="flex flex-wrap justify-center gap-4">
            {deliveryPlatforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-6">
                  {platform.name}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black mb-4">Customer Favorites</h2>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">
              These are our most-loved dishes that keep customers coming back
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2" style={{ backgroundColor: '#e6e67c' }}>
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-cover"
                  />
                  {item.badge && (
                    <div className="absolute top-4 left-4 bg-black text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                      {item.badge}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-2">{item.name}</h3>
                  <p className="text-gray-700 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">€{item.price.toFixed(2)}</span>
                    <Link to="/menu">
                      <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
                        Order Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu">
              <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8">
                View Full Menu
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center space-x-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-xl font-semibold">{restaurantInfo.rating} out of 5</span>
            </div>
          </div>

          <div className="relative">
            <Card className="p-8 md:p-12" style={{ backgroundColor: '#f8f8f8' }}>
              <div className="flex justify-center mb-4">
                {[...Array(reviews[currentReview].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-gray-800 text-center mb-6 leading-relaxed">
                "{reviews[currentReview].text}"
              </p>
              <div className="text-center">
                <p className="font-semibold text-lg">{reviews[currentReview].author}</p>
                <p className="text-gray-600 text-sm">{reviews[currentReview].date}</p>
              </div>
            </Card>

            <button
              onClick={prevReview}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextReview}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex justify-center space-x-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentReview(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentReview ? 'bg-black w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black mb-4">Visit Us</h2>
            <p className="text-gray-700 text-lg">Find us in the heart of Prenzlauer Berg</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <Card className="p-6" style={{ backgroundColor: '#e6e67c' }}>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Address</h3>
                    <p className="text-gray-700">{restaurantInfo.address}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6" style={{ backgroundColor: '#e6e67c' }}>
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Opening Hours</h3>
                    <p className="text-gray-700 font-semibold">{restaurantInfo.hours}</p>
                    <p className="text-gray-600 text-sm mt-1">{restaurantInfo.hoursClosed}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6" style={{ backgroundColor: '#e6e67c' }}>
                <div className="flex items-start space-x-4">
                  <Award className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Rating</h3>
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-lg">{restaurantInfo.rating}</span>
                      <span className="text-gray-600">({restaurantInfo.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19409.13028811597!2d13.4198313!3d52.5489692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a8530061e1573d%3A0xf30930bfbe8e39ef!2sChicken%20Coma!5e0!3m2!1sen!2sde!4v1766100610831!5m2!1sen!2sde"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Chicken Coma Location"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;