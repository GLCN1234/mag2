import React from 'react';
import ProfileCard from './ProfileCard';

const ProfileShowcase = () => {
  const profiles = [
    {
      name: "Sarah Johnson",
      role: "Magnus Seller",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Passionate entrepreneur selling premium electronics and gadgets through Magnus AI.",
      location: "New York, USA",
      rating: 4.9,
      stats: {
        productsListed: 127,
        audienceReached: "2.5M",
        totalSales: "$45K"
      }
    },
    {
      name: "Marcus Chen",
      role: "Magnus Marketer",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Digital marketing expert helping brands reach millions through Magnus platform.",
      location: "Singapore",
      rating: 4.8,
      stats: {
        productsListed: 89,
        audienceReached: "1.8M",
        totalSales: "$32K"
      }
    },
    {
      name: "Emma Rodriguez",
      role: "Magnus Elite",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300",
      bio: "Fashion influencer and top Magnus seller with exclusive brand partnerships.",
      location: "Los Angeles, USA",
      rating: 5.0,
      stats: {
        productsListed: 203,
        audienceReached: "4.2M",
        totalSales: "$78K"
      }
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-white mb-6">
            Meet Our{' '}
            <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              Success Stories
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join thousands of successful sellers and marketers who are earning big with Magnus AI
          </p>
        </div>

        {/* Profile Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {profiles.map((profile, index) => (
            <div key={index} className="transform hover:scale-105 transition-transform duration-300">
              <ProfileCard {...profile} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center gap-6 bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-800/50">
            <h3 className="text-3xl font-black text-white">
              Ready to Join Them?
            </h3>
            <p className="text-gray-400 max-w-md">
              Start your Magnus journey today and become the next success story
            </p>
            <button className="px-12 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg rounded-2xl hover:from-red-700 hover:to-red-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/50">
              Start Earning Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileShowcase;