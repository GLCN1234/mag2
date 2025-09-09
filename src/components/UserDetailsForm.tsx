import React, { useState } from 'react';
import { User, Mail, Phone, AtSign, ArrowRight } from 'lucide-react';

interface UserDetails {
  fullName: string;
  email: string;
  phoneNumber: string;
  username: string;
}

interface UserDetailsFormProps {
  selectedPlan: any;
  onSubmit: (details: UserDetails) => void;
  onBack: () => void;
}

const UserDetailsForm: React.FC<UserDetailsFormProps> = ({ selectedPlan, onSubmit, onBack }) => {
  const [formData, setFormData] = useState<UserDetails>({
    fullName: '',
    email: '',
    phoneNumber: '',
    username: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isFormValid = formData.fullName && formData.email && formData.phoneNumber && formData.username;

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-red-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Plan Summary */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                Complete Your{' '}
                <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                  Registration
                </span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed">
                You're just one step away from joining Magnus!
              </p>
            </div>

            {/* Selected Plan Card */}
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-6 border border-gray-800/50 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-white mb-4">Selected Plan</h3>
                <div className={`inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r ${selectedPlan.color} rounded-full mb-4`}>
                  <selectedPlan.icon className="w-5 h-5 text-white" />
                  <span className="text-white font-bold">{selectedPlan.name}</span>
                </div>
                <div className="text-3xl font-black text-yellow-500 mb-2">{selectedPlan.price}</div>
                <p className="text-gray-400 text-sm">One-time payment</p>
              </div>
            </div>

            <button 
              onClick={onBack}
              className="text-red-500 hover:text-red-400 transition-colors font-medium"
            >
              ← Change Plan
            </button>
          </div>

          {/* Right side - Form */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-gray-800/50 shadow-2xl">
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-8 text-center">
                  Your Details
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="Phone Number"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Username */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <AtSign className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="username"
                      placeholder="Username"
                      value={formData.username}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`group w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-black text-xl rounded-2xl transition-all duration-300 relative overflow-hidden ${
                      isFormValid 
                        ? 'hover:from-red-700 hover:to-red-800 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/50' 
                        : 'opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center justify-center gap-3">
                      PROCEED TO PAYMENT
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </button>
                </form>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-yellow-500/20 rounded-3xl blur opacity-75"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserDetailsForm;