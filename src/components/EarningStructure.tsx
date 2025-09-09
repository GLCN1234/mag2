import React from 'react';
import { Crown, Star, Trophy, Zap, TrendingUp, DollarSign } from 'lucide-react';

const EarningStructure = () => {
  const tiers = [
    {
      id: 1,
      name: "STARTER",
      icon: Star,
      color: "from-gray-600 to-gray-800",
      glowColor: "gray-500/20",
      borderColor: "gray-600/50",
      earnings: "$100-500",
      features: ["Basic marketplace access", "Standard support", "5 product listings"],
      badge: "Entry Level"
    },
    {
      id: 2,
      name: "PROFESSIONAL",
      icon: Zap,
      color: "from-red-600 to-red-800",
      glowColor: "red-500/30",
      borderColor: "red-600/50",
      earnings: "$500-2K",
      features: ["Advanced AI tools", "Priority support", "50 product listings"],
      badge: "Most Popular"
    },
    {
      id: 3,
      name: "ELITE",
      icon: Trophy,
      color: "from-yellow-500 to-yellow-700",
      glowColor: "yellow-500/30",
      borderColor: "yellow-500/50",
      earnings: "$2K-10K",
      features: ["Premium AI features", "24/7 support", "Unlimited listings"],
      badge: "High Earner"
    },
    {
      id: 4,
      name: "MAGNUS MASTER",
      icon: Crown,
      color: "from-yellow-400 via-yellow-500 to-red-600",
      glowColor: "yellow-500/40",
      borderColor: "yellow-500/70",
      earnings: "$10K+",
      features: ["Exclusive AI access", "Personal manager", "Revenue sharing"],
      badge: "VIP Status"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-red-600/3 to-yellow-500/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            I PRESENT TO YOU{' '}
            <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              MAGNUS
            </span>{' '}
            EARNING STRUCTURE{' '}
            <span className="inline-block">🖤❤️🩶</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose your path to financial freedom with our revolutionary earning tiers
          </p>
        </div>

        {/* Tiers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tiers.map((tier, index) => {
            const IconComponent = tier.icon;
            return (
              <div key={tier.id} className="relative group">
                {/* Card */}
                <div className={`relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-${tier.borderColor} shadow-2xl hover:shadow-${tier.glowColor} transition-all duration-500 hover:scale-105 hover:-translate-y-2`}>
                  {/* Glassmorphism overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
                  
                  {/* Badge */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className={`bg-gradient-to-r ${tier.color} px-4 py-2 rounded-full text-white text-sm font-bold shadow-lg`}>
                      {tier.badge}
                    </div>
                  </div>

                  <div className="relative z-10 text-center">
                    {/* Icon */}
                    <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${tier.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>

                    {/* Tier Name */}
                    <h3 className="text-2xl font-black text-white mb-4">
                      {tier.name}
                    </h3>

                    {/* Earnings */}
                    <div className="mb-6">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <DollarSign className="w-6 h-6 text-yellow-500" />
                        <span className={`text-3xl font-black bg-gradient-to-r ${tier.color} bg-clip-text text-transparent`}>
                          {tier.earnings}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">Monthly Potential</p>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {tier.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-3 text-left">
                          <div className={`w-2 h-2 bg-gradient-to-r ${tier.color} rounded-full`}></div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <button 
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className={`w-full py-3 bg-gradient-to-r ${tier.color} text-white font-bold rounded-2xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-${tier.glowColor}`}
                    >
                      Choose Plan
                    </button>
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${tier.color} rounded-3xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                </div>

                {/* Rank indicator */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-red-600 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-800/50">
            <TrendingUp className="w-8 h-8 text-yellow-500" />
            <div className="text-left">
              <p className="text-white font-bold text-lg">Ready to start earning?</p>
              <p className="text-gray-400 text-sm">Join thousands of successful Magnus sellers</p>
            </div>
            <button className="ml-6 px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EarningStructure;