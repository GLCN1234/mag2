import React from 'react';
import { Crown, Star, Trophy, Zap, Check } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  price: string;
  originalPrice?: string;
  color: string;
  glowColor: string;
  features: string[];
  badge?: string;
  popular?: boolean;
}

interface PlanSelectionProps {
  onSelectPlan: (plan: Plan) => void;
}

const PlanSelection: React.FC<PlanSelectionProps> = ({ onSelectPlan }) => {
  const plans: Plan[] = [
    {
      id: 'starter',
      name: 'STARTER',
      icon: Star,
      price: '₦5,000',
      originalPrice: '₦8,000',
      color: 'from-gray-600 to-gray-800',
      glowColor: 'gray-500/20',
      features: ['Basic marketplace access', 'Standard support', '5 product listings', 'Basic AI tools'],
      badge: 'Entry Level'
    },
    {
      id: 'professional',
      name: 'PROFESSIONAL',
      icon: Zap,
      price: '₦10,000',
      originalPrice: '₦15,000',
      color: 'from-red-600 to-red-800',
      glowColor: 'red-500/30',
      features: ['Advanced AI tools', 'Priority support', '50 product listings', 'TikTok & Instagram push'],
      badge: 'Most Popular',
      popular: true
    },
    {
      id: 'elite',
      name: 'ELITE',
      icon: Trophy,
      price: '₦20,000',
      originalPrice: '₦30,000',
      color: 'from-yellow-500 to-yellow-700',
      glowColor: 'yellow-500/30',
      features: ['Premium AI features', '24/7 support', 'Unlimited listings', 'Revenue sharing'],
      badge: 'High Earner'
    },
    {
      id: 'magnus-master',
      name: 'MAGNUS MASTER',
      icon: Crown,
      price: '₦50,000',
      originalPrice: '₦75,000',
      color: 'from-yellow-400 via-yellow-500 to-red-600',
      glowColor: 'yellow-500/40',
      features: ['Exclusive AI access', 'Personal manager', 'VIP group access', 'Maximum earnings'],
      badge: 'VIP Status'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              Magnus Plan
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto px-4">
            Select the perfect plan to start your journey to financial freedom
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <div key={plan.id} className="relative group">
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-red-500 to-yellow-500 px-4 py-2 rounded-full text-white text-sm font-bold shadow-lg animate-pulse">
                      🔥 MOST POPULAR
                    </div>
                  </div>
                )}

                {/* Card */}
                <div className={`relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-800/50 shadow-2xl hover:shadow-${plan.glowColor} transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${plan.popular ? 'ring-2 ring-red-500/50' : ''}`}>
                  {/* Glassmorphism overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
                  
                  {/* Badge */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className={`bg-gradient-to-r ${plan.color} px-4 py-2 rounded-full text-white text-sm font-bold shadow-lg`}>
                      {plan.badge}
                    </div>
                  </div>

                  <div className="relative z-10 text-center">
                    {/* Icon */}
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 bg-gradient-to-br ${plan.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                    </div>

                    {/* Plan Name */}
                    <h3 className="text-xl sm:text-2xl font-black text-white mb-4">
                      {plan.name}
                    </h3>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <span className={`text-2xl sm:text-3xl font-black bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                          {plan.price}
                        </span>
                      </div>
                      {plan.originalPrice && (
                        <p className="text-gray-400 text-sm line-through">{plan.originalPrice}</p>
                      )}
                      <p className="text-gray-400 text-sm">One-time payment</p>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-8 text-left">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-3">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Select Button */}
                    <button 
                      onClick={() => onSelectPlan(plan)}
                      className={`w-full py-3 sm:py-4 bg-gradient-to-r ${plan.color} text-white font-bold rounded-2xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-${plan.glowColor}`}
                    >
                      Select Plan
                    </button>
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${plan.color} rounded-3xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                </div>

                {/* Rank indicator */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-red-600 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PlanSelection;