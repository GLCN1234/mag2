import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Heart, Share } from 'lucide-react';

const FlyerShowcase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const flyers = [
    {
      id: 1,
      title: "Premium Electronics Sale",
      description: "Latest gadgets at unbeatable prices",
      image: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Electronics",
      discount: "50% OFF"
    },
    {
      id: 2,
      title: "Fashion Week Special",
      description: "Trending styles for the modern you",
      image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Fashion",
      discount: "30% OFF"
    },
    {
      id: 3,
      title: "Home & Living Collection",
      description: "Transform your space with luxury",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Home",
      discount: "40% OFF"
    },
    {
      id: 4,
      title: "Fitness & Wellness",
      description: "Your journey to a healthier lifestyle",
      image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Health",
      discount: "25% OFF"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % flyers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + flyers.length) % flyers.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-white mb-6">
            Featured{' '}
            <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              Flyers
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover amazing deals and promotions from our marketplace partners
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Main flyer display */}
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="w-80 h-96 bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-gray-800/50 shadow-2xl hover:shadow-red-600/20 transition-all duration-500 hover:scale-105">
                {/* Glassmorphism overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={flyers[currentSlide].image} 
                    alt={flyers[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Discount badge */}
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {flyers[currentSlide].discount}
                  </div>
                  
                  {/* Category */}
                  <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    {flyers[currentSlide].category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {flyers[currentSlide].title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {flyers[currentSlide].description}
                  </p>

                  {/* Actions */}
                  <div className="flex justify-between items-center">
                    <div className="flex gap-3">
                      <button className="p-2 bg-gray-800/50 rounded-full hover:bg-red-600/20 transition-colors">
                        <Eye className="w-5 h-5 text-gray-400 hover:text-red-500" />
                      </button>
                      <button className="p-2 bg-gray-800/50 rounded-full hover:bg-red-600/20 transition-colors">
                        <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                      </button>
                      <button className="p-2 bg-gray-800/50 rounded-full hover:bg-red-600/20 transition-colors">
                        <Share className="w-5 h-5 text-gray-400 hover:text-red-500" />
                      </button>
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-bold hover:from-red-700 hover:to-red-800 transition-all duration-300">
                      View Deal
                    </button>
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-yellow-500/20 rounded-3xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6">
            <button 
              onClick={prevSlide}
              className="p-3 bg-gray-900/80 backdrop-blur-xl rounded-full border border-gray-800/50 hover:bg-red-600/20 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Dots */}
            <div className="flex gap-3">
              {flyers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-red-600 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={nextSlide}
              className="p-3 bg-gray-900/80 backdrop-blur-xl rounded-full border border-gray-800/50 hover:bg-red-600/20 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Thumbnail grid */}
        <div className="flex justify-center gap-4 mt-12">
          {flyers.map((flyer, index) => (
            <button
              key={flyer.id}
              onClick={() => setCurrentSlide(index)}
              className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                index === currentSlide 
                  ? 'border-red-600 scale-110' 
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <img 
                src={flyer.image} 
                alt={flyer.title}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlyerShowcase;