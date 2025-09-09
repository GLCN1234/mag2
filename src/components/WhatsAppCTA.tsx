import React from 'react';
import { MessageCircle, Shield, Clock, Users } from 'lucide-react';

const WhatsAppCTA = () => {
  return (
    <>
      {/* Sticky WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110 animate-bounce">
          <MessageCircle className="w-8 h-8" />
          
          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap shadow-xl">
              Chat with our agent
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>

          {/* Pulse effect */}
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
        </button>
      </div>

      {/* WhatsApp Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-red-600/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side - Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                  Get{' '}
                  <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">
                    Verified
                  </span>{' '}
                  Support on{' '}
                  <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                    WhatsApp
                  </span>
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed">
                  Message our verified agent on WhatsApp for your Magnus registration 
                  and get instant support from our expert team.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-2xl border border-gray-800/50">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Verified Agent</h4>
                    <p className="text-gray-400 text-sm">Official Magnus support team</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-2xl border border-gray-800/50">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Instant Response</h4>
                    <p className="text-gray-400 text-sm">Get help within minutes</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-2xl border border-gray-800/50">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Personal Guidance</h4>
                    <p className="text-gray-400 text-sm">One-on-one registration help</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="flex gap-4">
                <button className="group flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative flex items-center justify-center gap-3">
                    <MessageCircle className="w-6 h-6" />
                    Message on WhatsApp
                  </div>
                </button>
              </div>
            </div>

            {/* Right side - WhatsApp Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 shadow-2xl">
                {/* Glassmorphism overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
                
                <div className="relative z-10">
                  {/* WhatsApp Header */}
                  <div className="flex items-center gap-4 mb-6 p-4 bg-green-600 rounded-2xl">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Magnus Support</h4>
                      <p className="text-green-100 text-sm">✓ Verified Business</p>
                    </div>
                  </div>

                  {/* Chat Messages */}
                  <div className="space-y-4 mb-6">
                    <div className="bg-gray-800/50 p-4 rounded-2xl rounded-bl-sm">
                      <p className="text-white text-sm mb-2">
                        👋 Welcome to Magnus! I'm here to help you get started.
                      </p>
                      <p className="text-gray-400 text-xs">2:30 PM</p>
                    </div>

                    <div className="bg-gray-800/50 p-4 rounded-2xl rounded-bl-sm">
                      <p className="text-white text-sm mb-2">
                        Ready to join our AI-powered marketplace? Let's get you registered! 🚀
                      </p>
                      <p className="text-gray-400 text-xs">2:31 PM</p>
                    </div>

                    <div className="bg-green-600 p-4 rounded-2xl rounded-br-sm ml-8">
                      <p className="text-white text-sm mb-2">
                        Yes, I'm interested! How do I start?
                      </p>
                      <p className="text-green-100 text-xs">2:32 PM</p>
                    </div>

                    <div className="bg-gray-800/50 p-4 rounded-2xl rounded-bl-sm">
                      <p className="text-white text-sm mb-2">
                        Perfect! I'll guide you through the registration process step by step. 
                        It only takes 2 minutes! ⚡
                      </p>
                      <p className="text-gray-400 text-xs">2:32 PM</p>
                    </div>
                  </div>

                  {/* Input mockup */}
                  <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-2xl">
                    <input 
                      type="text" 
                      placeholder="Type a message..."
                      className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
                      disabled
                    />
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-red-600/20 rounded-3xl blur opacity-75"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatsAppCTA;