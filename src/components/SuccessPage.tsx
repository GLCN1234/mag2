import React from 'react';
import { CheckCircle, Star, Crown, MessageCircle, ArrowRight } from 'lucide-react';

interface SuccessPageProps {
  userDetails: {
    fullName: string;
    email: string;
    phoneNumber: string;
    username: string;
  };
  selectedPlan: any;
  onStartOver: () => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ userDetails, selectedPlan, onStartOver }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden min-h-screen flex items-center">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-green-500/5 to-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Success Icon */}
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 animate-bounce">
            <CheckCircle className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Success Message */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              Magnus VIP!
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 leading-relaxed">
            🎉 Congratulations {userDetails.fullName}! Your payment has been received and is being processed.
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Plan Details */}
          <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <selectedPlan.icon className="w-12 h-12 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">{selectedPlan.name}</h3>
              <div className="text-3xl font-black text-yellow-500 mb-4">{selectedPlan.price}</div>
              <div className="space-y-2">
                {selectedPlan.features.slice(0, 3).map((feature: string, index: number) => (
                  <div key={index} className="flex items-center gap-2 text-gray-300">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <Crown className="w-12 h-12 text-red-500" />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">What's Next?</h3>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">✓</div>
                  <p className="text-gray-300 text-sm">Payment submitted for verification</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">⏳</div>
                  <p className="text-gray-300 text-sm">VIP access code will be sent within 24 hours</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">🎯</div>
                  <p className="text-gray-300 text-sm">VIP GROUP access immediately after verification</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 shadow-2xl mb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-black text-white mb-6">Your Registration Details</h3>
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-sm">Full Name</p>
                  <p className="text-white font-bold">{userDetails.fullName}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white font-bold">{userDetails.email}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-sm">Phone Number</p>
                  <p className="text-white font-bold">{userDetails.phoneNumber}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Username</p>
                  <p className="text-white font-bold">{userDetails.username}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="group px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold text-lg rounded-2xl hover:from-green-700 hover:to-green-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-600/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center gap-3">
              <MessageCircle className="w-6 h-6" />
              Contact Support
            </div>
          </button>

          <button 
            onClick={onStartOver}
            className="group px-8 py-4 bg-gray-800/50 text-white font-bold text-lg rounded-2xl border border-gray-700/50 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105 relative overflow-hidden"
          >
            <div className="relative flex items-center justify-center gap-3">
              Register Another Account
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </button>
        </div>

        {/* Footer Message */}
        <div className="mt-12 p-6 bg-gradient-to-r from-red-600/10 to-yellow-500/10 rounded-2xl border border-red-500/20">
          <p className="text-yellow-400 font-bold text-lg mb-2">🚀 Get Ready to Earn Big!</p>
          <p className="text-gray-300">
            Your Magnus journey starts now. Check your email and WhatsApp for updates on your VIP access.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SuccessPage;