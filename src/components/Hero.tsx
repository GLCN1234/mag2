import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-red-600/5 to-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black bg-gradient-to-r from-red-500 via-yellow-500 to-red-500 bg-clip-text text-transparent animate-pulse leading-tight">
              MAGNUS
            </h1>
            <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4">
              <Sparkles className="w-8 h-8 sm:w-12 sm:h-12 text-yellow-500 animate-spin" />
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="mb-12 max-w-4xl mx-auto">
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed font-medium px-4">
            Offering a wide marketplace, Magnus gives you{' '}
            <span className="text-yellow-500 font-bold">full access to E-venture</span>, 
            connecting users & non-users to large audiences, making{' '}
            <span className="text-red-500 font-bold">product selling easy!!</span>
          </p>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button 
            onClick={onGetStarted}
            className="group relative px-8 sm:px-12 py-4 sm:py-6 bg-red-600 text-white font-bold text-lg sm:text-xl rounded-2xl overflow-hidden transition-all duration-300 hover:bg-red-700 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-3">
              Get Started Now
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </button>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-4 h-4 bg-yellow-500 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-1/3 right-16 w-3 h-3 bg-red-500 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-1500"></div>
      </div>
    </section>
  );
};

export default Hero;