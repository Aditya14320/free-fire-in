import React from 'react';
import { ShoppingCart, Zap, Globe, User, CreditCard, Smartphone, Wallet } from 'lucide-react';

interface SummaryPanelProps {
  playerId: string;
  selectedRegion: string;
  selectedPack: any;
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  onPayNow: () => void;
  isProcessing: boolean;
}

const paymentMethods = [
  { id: 'credit', name: 'Credit/Debit Card', icon: CreditCard, description: 'Visa, Mastercard, Rupay' },
  { id: 'upi', name: 'UPI Payment', icon: Smartphone, description: 'PhonePe, GPay, Paytm' },
  { id: 'wallet', name: 'Digital Wallet', icon: Wallet, description: 'Paytm, Amazon Pay' },
];

const SummaryPanel: React.FC<SummaryPanelProps> = ({
  playerId,
  selectedRegion,
  selectedPack,
  paymentMethod,
  setPaymentMethod,
  onPayNow,
  isProcessing,
}) => {
  const regionNames = {
    india: 'India 🇮🇳',
    asia: 'Asia Pacific 🌏',
    europe: 'Europe 🇪🇺',
    americas: 'Americas 🌎',
  };

  const isReadyToPay = playerId && selectedRegion && selectedPack && paymentMethod;
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 sticky top-24">
      <div className="flex items-center mb-6">
        <ShoppingCart className="h-5 w-5 text-orange-500 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
      </div>

      <div className="space-y-4 mb-6">
        {/* Player Info */}
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <div className="flex items-center">
            <User className="h-4 w-4 text-gray-500 mr-2" />
            <span className="text-sm text-gray-600">Player ID</span>
          </div>
          <span className="text-sm font-medium text-gray-900">
            {playerId || 'Not entered'}
          </span>
        </div>

        {/* Region */}
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <div className="flex items-center">
            <Globe className="h-4 w-4 text-gray-500 mr-2" />
            <span className="text-sm text-gray-600">Region</span>
          </div>
          <span className="text-sm font-medium text-gray-900">
            {selectedRegion ? regionNames[selectedRegion as keyof typeof regionNames] : 'Not selected'}
          </span>
        </div>

        {/* Selected Pack */}
        {selectedPack && (
          <div className="border border-orange-200 rounded-lg p-4 bg-gradient-to-r from-orange-50 to-red-50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Zap className="h-4 w-4 text-orange-500 mr-2" />
                <span className="font-medium text-gray-900">{selectedPack.diamonds} Diamonds</span>
              </div>
              <span className="text-lg font-bold text-orange-600">₹{selectedPack.price}</span>
            </div>
            {selectedPack.bonus > 0 && (
              <p className="text-sm text-green-600 font-medium">
                +{selectedPack.bonus} Bonus Diamonds Included!
              </p>
            )}
            {selectedPack.originalPrice > selectedPack.price && (
              <p className="text-sm text-gray-500">
                You save ₹{selectedPack.originalPrice - selectedPack.price}!
              </p>
            )}
          </div>
        )}
      </div>

      {/* Payment Methods */}
      {selectedPack && (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">Payment Method</h4>
          <div className="space-y-2">
            {paymentMethods.map((method) => {
              const IconComponent = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`w-full p-3 rounded-lg border-2 text-left transition-all duration-200 ${
                    paymentMethod === method.id
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <IconComponent className="h-5 w-5 text-gray-600 mr-3" />
                    <div>
                      <div className="font-medium text-gray-900">{method.name}</div>
                      <div className="text-sm text-gray-500">{method.description}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Total & Pay Button */}
      {selectedPack && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-gray-900">Total Amount</span>
            <span className="text-2xl font-bold text-orange-600">₹{selectedPack.price}</span>
          </div>
          
          <button
            onClick={onPayNow}
            disabled={!isReadyToPay || isProcessing}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
              isReadyToPay && !isProcessing
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 transform hover:scale-105 shadow-lg hover:shadow-orange-500/25'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing...
              </div>
            ) : (
              `Pay Now - ₹${selectedPack?.price || 0}`
            )}
          </button>

          {!isReadyToPay && (
            <p className="text-sm text-gray-500 text-center mt-2">
              Please fill all fields to proceed
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default SummaryPanel;