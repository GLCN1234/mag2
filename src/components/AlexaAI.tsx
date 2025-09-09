import React from 'react';
import { Bot, Zap, Users, TrendingUp } from 'lucide-react';

const AlexaAI = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-red-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* AI Card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 shadow-2xl hover:shadow-red-600/20 transition-all duration-500 hover:scale-105">
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
              
              <div className="relative z-10">
                {/* AI Avatar */}
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-red-500 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                  <Bot className="w-12 h-12 text-white" />
                </div>

                {/* AI Name */}
                <h3 className="text-4xl font-black text-center mb-4 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                  ALEXA AI
                </h3>

                {/* Features */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
                    <Zap className="w-6 h-6 text-yellow-500" />
                    <span className="text-gray-300">Instant Product Push</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
                    <Users className="w-6 h-6 text-red-500" />
                    <span className="text-gray-300">Multi-Platform Reach</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-yellow-500" />
                    <span className="text-gray-300">Audience Analytics</span>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-yellow-500/20 rounded-3xl blur opacity-75"></div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl font-black text-white mb-6 leading-tight">
                Meet{' '}
                <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                  Alexa AI
                </span>
              </h2>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Alexa pushes products to a larger audience —{' '}
                <span className="text-red-500 font-bold">TikTok</span>,{' '}
                <span className="text-yellow-500 font-bold">Instagram</span>, and{' '}
                <span className="text-red-500 font-bold">offline marketers</span>{' '}
                gain full access immediately after signup.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-900/50 rounded-2xl border border-gray-800/50">
                <div className="text-3xl font-black text-yellow-500 mb-2">10M+</div>
                <div className="text-sm text-gray-400">Audience Reach</div>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-2xl border border-gray-800/50">
                <div className="text-3xl font-black text-red-500 mb-2">24/7</div>
                <div className="text-sm text-gray-400">AI Active</div>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-2xl border border-gray-800/50">
                <div className="text-3xl font-black text-yellow-500 mb-2">5sec</div>
                <div className="text-sm text-gray-400">Push Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlexaAI;