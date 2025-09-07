import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TopUpForm from './components/TopUpForm';
import SummaryPanel from './components/SummaryPanel';
import PaymentModal from './components/PaymentModal';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [playerId, setPlayerId] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedPack, setSelectedPack] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayNow = () => {
    if (playerId && selectedRegion && selectedPack && paymentMethod) {
      setIsPaymentModalOpen(true);
    }
  };

  const closePaymentModal = () => {
    setIsPaymentModalOpen(false);
    // Reset form after successful payment
    setPlayerId('');
    setSelectedRegion('');
    setSelectedPack(null);
    setPaymentMethod('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main>
        <HeroSection />
        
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

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Form Section */}
              <div className="lg:col-span-2">
                <TopUpForm
                  playerId={playerId}
                  setPlayerId={setPlayerId}
                  selectedRegion={selectedRegion}
                  setSelectedRegion={setSelectedRegion}
                  selectedPack={selectedPack}
                  setSelectedPack={setSelectedPack}
                />
              </div>

              {/* Summary Section */}
              <div className="lg:col-span-1">
                <SummaryPanel
                  playerId={playerId}
                  selectedRegion={selectedRegion}
                  selectedPack={selectedPack}
                  paymentMethod={paymentMethod}
                  setPaymentMethod={setPaymentMethod}
                  onPayNow={handlePayNow}
                  isProcessing={isProcessing}
                />
              </div>
            </div>
          </div>
        </section>

        <Features />
      </main>

      <Footer />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={closePaymentModal}
        selectedPack={selectedPack}
        playerId={playerId}
        selectedRegion={selectedRegion}
        paymentMethod={paymentMethod}
      />
    </div>
  );
}

export default App;