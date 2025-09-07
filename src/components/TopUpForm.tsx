import React from 'react';
import { User, Globe, Zap } from 'lucide-react';

interface TopUpFormProps {
  playerId: string;
  setPlayerId: (id: string) => void;
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
  selectedPack: any;
  setSelectedPack: (pack: any) => void;
}

const regions = [
  { id: 'india', name: 'India', flag: '🇮🇳' },
  { id: 'asia', name: 'Asia Pacific', flag: '🌏' },
  { id: 'europe', name: 'Europe', flag: '🇪🇺' },
  { id: 'americas', name: 'Americas', flag: '🌎' },
];

const diamondPacks = [
  { id: 'pack1', diamonds: 100, bonus: 0, price: 80, originalPrice: 100, badge: null },
  { id: 'pack2', diamonds: 310, bonus: 31, price: 250, originalPrice: 310, badge: 'Popular' },
  { id: 'pack3', diamonds: 520, bonus: 52, price: 400, originalPrice: 500, badge: null },
  { id: 'pack4', diamonds: 1060, bonus: 106, price: 800, originalPrice: 1000, badge: 'Best Value' },
  { id: 'pack5', diamonds: 2180, bonus: 218, price: 1600, originalPrice: 2000, badge: null },
  { id: 'pack6', diamonds: 5600, bonus: 560, price: 4000, originalPrice: 5000, badge: 'Mega Pack' },
];

const TopUpForm: React.FC<TopUpFormProps> = ({
  playerId,
  setPlayerId,
  selectedRegion,
  setSelectedRegion,
  selectedPack,
  setSelectedPack,
}) => {
  return (
    <section id="topup" className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Top-Up Your Account
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Enter your Player ID and select your region to get started with your diamond purchase
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Player ID Input */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center mb-4">
                <User className="h-5 w-5 text-orange-500 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Player Information</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="playerId" className="block text-sm font-medium text-gray-700 mb-2">
                    Player ID
                  </label>
                  <input
                    type="text"
                    id="playerId"
                    value={playerId}
                    onChange={(e) => setPlayerId(e.target.value)}
                    placeholder="Enter your 10-digit Player ID"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    You can find your Player ID in Free Fire settings
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Region/Server
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {regions.map((region) => (
                      <button
                        key={region.id}
                        onClick={() => setSelectedRegion(region.id)}
                        className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                          selectedRegion === region.id
                            ? 'border-orange-500 bg-orange-50 text-orange-700'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{region.flag}</span>
                          <span className="text-sm font-medium">{region.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Diamond Packs */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center mb-6">
                <Zap className="h-5 w-5 text-orange-500 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Select Diamond Pack</h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {diamondPacks.map((pack) => (
                  <div
                    key={pack.id}
                    onClick={() => setSelectedPack(pack)}
                    className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      selectedPack?.id === pack.id
                        ? 'border-orange-500 bg-gradient-to-br from-orange-50 to-red-50 shadow-lg ring-2 ring-orange-200'
                        : 'border-gray-200 hover:border-orange-300 hover:shadow-md'
                    }`}
                  >
                    {pack.badge && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          {pack.badge}
                        </span>
                      </div>
                    )}
                    
                    <div className="text-center">
                      <div className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-lg p-3 mb-3">
                        <Zap className="h-6 w-6 text-orange-500 mx-auto mb-1" />
                        <div className="text-2xl font-bold text-gray-900">{pack.diamonds}</div>
                        {pack.bonus > 0 && (
                          <div className="text-xs text-green-600 font-medium">+{pack.bonus} Bonus</div>
                        )}
                      </div>
                      
                      <div className="space-y-1">
                        <div className="text-lg font-bold text-orange-600">₹{pack.price}</div>
                        {pack.originalPrice > pack.price && (
                          <div className="text-sm text-gray-500 line-through">₹{pack.originalPrice}</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary Section - will be added in the main App component */}
          <div className="lg:sticky lg:top-24">
            {/* This will be the summary panel */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopUpForm;