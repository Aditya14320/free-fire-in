import React, { useState, useEffect } from 'react';
import { X, CreditCard, Smartphone, Wallet, CheckCircle, Download, Copy } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPack: any;
  playerId: string;
  selectedRegion: string;
  paymentMethod: string;
}

interface PaymentDetails {
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  upiId?: string;
  walletProvider?: string;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  selectedPack,
  playerId,
  selectedRegion,
  paymentMethod,
}) => {
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const regionNames = {
    india: 'India 🇮🇳',
    asia: 'Asia Pacific 🌏',
    europe: 'Europe 🇪🇺',
    americas: 'Americas 🌎',
  };

  useEffect(() => {
    if (paymentSuccess) {
      // Generate random transaction ID
      setTransactionId(`FF${Date.now()}${Math.random().toString(36).substr(2, 6).toUpperCase()}`);
    }
  }, [paymentSuccess]);

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setPaymentSuccess(true);
  };

  const generateReceipt = () => {
    const receipt = `
===========================================
         FREE FIRE DIAMOND TOP-UP
              PAYMENT RECEIPT
===========================================

Transaction ID: ${transactionId}
Date: ${new Date().toLocaleString()}
Status: COMPLETED

-------------------------------------------
PLAYER DETAILS
-------------------------------------------
Player ID: ${playerId}
Region: ${regionNames[selectedRegion as keyof typeof regionNames]}

-------------------------------------------
PACKAGE DETAILS
-------------------------------------------
Diamond Pack: ${selectedPack.diamonds} Diamonds
${selectedPack.bonus > 0 ? `Bonus Diamonds: +${selectedPack.bonus}\n` : ''}Total Diamonds: ${selectedPack.diamonds + (selectedPack.bonus || 0)}

-------------------------------------------
PAYMENT DETAILS
-------------------------------------------
Payment Method: ${paymentMethod === 'credit' ? 'Credit/Debit Card' : paymentMethod === 'upi' ? 'UPI Payment' : 'Digital Wallet'}
Amount Paid: ₹${selectedPack.price}

-------------------------------------------
IMPORTANT NOTES
-------------------------------------------
• Diamonds will be credited to your account within 5 minutes
• Contact support if diamonds don't appear within 30 minutes
• Keep this receipt for future reference
• Transaction ID: ${transactionId}

-------------------------------------------
SUPPORT
-------------------------------------------
Email: support@freefiretopup.com
Phone: +91-XXXX-XXXX-XX

Thank you for choosing our service!
Visit us again for more diamond top-ups.

===========================================
`;

    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FreeFire_Receipt_${transactionId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyTransactionId = () => {
    navigator.clipboard.writeText(transactionId);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {!paymentSuccess ? (
          <>
            {/* Payment Form */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Complete Payment</h3>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Order Summary */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Order Details</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Diamonds:</span>
                    <span className="font-medium">{selectedPack.diamonds} + {selectedPack.bonus || 0} bonus</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Player ID:</span>
                    <span className="font-medium">{playerId}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-orange-600">₹{selectedPack.price}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method Forms */}
              {paymentMethod === 'credit' && (
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <CreditCard className="h-5 w-5 text-orange-500 mr-2" />
                    <span className="font-medium">Credit/Debit Card</span>
                  </div>
                  
                  <input
                    type="text"
                    placeholder="Card Number"
                    value={paymentDetails.cardNumber || ''}
                    onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={paymentDetails.expiryDate || ''}
                      onChange={(e) => setPaymentDetails({...paymentDetails, expiryDate: e.target.value})}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      value={paymentDetails.cvv || ''}
                      onChange={(e) => setPaymentDetails({...paymentDetails, cvv: e.target.value})}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <Smartphone className="h-5 w-5 text-orange-500 mr-2" />
                    <span className="font-medium">UPI Payment</span>
                  </div>
                  
                  <input
                    type="text"
                    placeholder="Enter UPI ID (e.g., user@paytm)"
                    value={paymentDetails.upiId || ''}
                    onChange={(e) => setPaymentDetails({...paymentDetails, upiId: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="space-y-4">
                  <div className="flex items-center mb-4">
                    <Wallet className="h-5 w-5 text-orange-500 mr-2" />
                    <span className="font-medium">Digital Wallet</span>
                  </div>
                  
                  <select
                    value={paymentDetails.walletProvider || ''}
                    onChange={(e) => setPaymentDetails({...paymentDetails, walletProvider: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="">Select Wallet Provider</option>
                    <option value="paytm">Paytm Wallet</option>
                    <option value="amazonpay">Amazon Pay</option>
                    <option value="mobikwik">MobiKwik</option>
                  </select>
                </div>
              )}

              {/* Security Notice */}
              <div className="bg-blue-50 p-3 rounded-lg mt-4">
                <p className="text-sm text-blue-800">
                  🔒 Your payment information is secured with 256-bit SSL encryption
                </p>
              </div>

              {/* Pay Button */}
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full mt-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                  !isProcessing
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 transform hover:scale-105 shadow-lg hover:shadow-orange-500/25'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Processing Payment...
                  </div>
                ) : (
                  `Pay ₹${selectedPack.price} Now`
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Success Screen */}
            <div className="p-6 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h3>
                <p className="text-gray-600">Your diamonds will be credited within 5 minutes</p>
              </div>

              {/* Transaction Details */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6 text-left">
                <h4 className="font-medium text-gray-900 mb-3">Transaction Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <div className="flex items-center">
                      <span className="font-mono font-medium">{transactionId}</span>
                      <button
                        onClick={copyTransactionId}
                        className="ml-2 p-1 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                        title="Copy Transaction ID"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Diamonds:</span>
                    <span className="font-medium">{selectedPack.diamonds + (selectedPack.bonus || 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Player ID:</span>
                    <span className="font-medium">{playerId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount Paid:</span>
                    <span className="font-bold text-green-600">₹{selectedPack.price}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={generateReceipt}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Download Receipt
                </button>
                
                <button
                  onClick={onClose}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200"
                >
                  Continue Shopping
                </button>
              </div>

              {/* Support Info */}
              <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  Having issues? Contact support with Transaction ID: {transactionId}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

};

export default PaymentModal;