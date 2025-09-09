import React from 'react';
import { MapPin, Star, TrendingUp, Users, Package } from 'lucide-react';

interface ProfileCardProps {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  location: string;
  rating: number;
  stats: {
    productsListed: number;
    audienceReached: string;
    totalSales: string;
  };
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  role,
  avatar,
  bio,
  location,
  rating,
  stats
}) => {
  return (
    <div className="group relative max-w-sm mx-auto">
      {/* Card */}
      <div className="relative bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50 shadow-2xl hover:shadow-red-600/20 transition-all duration-500 hover:scale-105 hover:-translate-y-4">
        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"></div>
        
        <div className="relative z-10">
          {/* Avatar */}
          <div className="relative mb-6">
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-gradient-to-r from-red-500 to-yellow-500 p-1">
              <img 
                src={avatar} 
                alt={name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            {/* Status indicator */}
            <div className="absolute bottom-2 right-1/2 transform translate-x-8 w-6 h-6 bg-green-500 rounded-full border-4 border-gray-900 flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Name & Role */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-black text-white mb-2">{name}</h3>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600/20 to-yellow-500/20 rounded-full border border-red-500/30">
              <span className="text-red-500 font-bold text-sm">{role}</span>
            </div>
          </div>

          {/* Bio */}
          <p className="text-gray-400 text-center mb-6 leading-relaxed">
            {bio}
          </p>

          {/* Location & Rating */}
          <div className="flex items-center justify-between mb-6 px-4 py-3 bg-gray-800/50 rounded-2xl">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span className="text-gray-300 text-sm">{location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-white font-bold text-sm">{rating}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-red-500" />
                <span className="text-gray-300 text-sm">Products Listed</span>
              </div>
              <span className="text-white font-bold">{stats.productsListed}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-300 text-sm">Audience Reached</span>
              </div>
              <span className="text-white font-bold">{stats.audienceReached}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-gray-300 text-sm">Total Sales</span>
              </div>
              <span className="text-white font-bold">{stats.totalSales}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-8">
            <button className="flex-1 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 hover:scale-105">
              Follow
            </button>
            <button className="flex-1 py-3 bg-gray-800/50 text-white font-bold rounded-xl border border-gray-700/50 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105">
              Message
            </button>
          </div>
        </div>

        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-yellow-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Floating elements */}
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bounce"></div>
      <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-r from-yellow-500 to-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bounce delay-300"></div>
    </div>
  );
};

export default ProfileCard;