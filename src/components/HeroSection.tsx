import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[70vh] bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center space-y-8">
          {/* Main heading */}
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-2 text-orange-400">
              <Sparkles className="h-6 w-6" />
              <span className="text-sm font-medium uppercase tracking-wide">Official Top-Up Service</span>
              <Sparkles className="h-6 w-6" />
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-white via-orange-200 to-orange-400 bg-clip-text text-transparent">
              Free Fire Diamonds
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Fast, secure, and instant diamond top-up for your Free Fire account. 
              Get the best deals and start dominating the battlefield!
            </p>
          </div>

          {/* Featured packs preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
            {[
              { diamonds: 100, price: '₹80', popular: false },
              { diamonds: 310, price: '₹250', popular: true },
              { diamonds: 520, price: '₹400', popular: false },
              { diamonds: 1060, price: '₹800', popular: false },
            ].map((pack) => (
              <div
                key={pack.diamonds}
                className={`relative p-4 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border ${
                  pack.popular 
                    ? 'border-orange-500 ring-2 ring-orange-500/20' 
                    : 'border-gray-700'
                } transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20`}
              >
                {pack.popular && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      POPULAR
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Zap className="h-5 w-5 text-orange-400 mr-1" />
                    <span className="text-2xl font-bold text-white">{pack.diamonds}</span>
                  </div>
                  <p className="text-gray-400 text-sm">Diamonds</p>
                  <p className="text-orange-400 font-bold text-lg mt-1">{pack.price}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-8">
            <button 
              onClick={() => document.getElementById('topup')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-4 px-8 rounded-xl text-lg hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-orange-500/25"
            >
              Start Top-Up Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;