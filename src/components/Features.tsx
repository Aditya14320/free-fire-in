import React from 'react';
import { Shield, Zap, Clock, Headphones } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Instant Delivery',
      description: 'Diamonds credited to your account within 5 minutes',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: '256-bit SSL encryption for safe transactions',
      color: 'text-green-500',
      bgColor: 'bg-green-100',
    },
    {
      icon: Clock,
      title: '24/7 Service',
      description: 'Top-up your diamonds anytime, anywhere',
      color: 'text-blue-500',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: 'Dedicated support team ready to help you',
      color: 'text-purple-500',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our Service?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide the most reliable and secure Free Fire diamond top-up service with unmatched customer satisfaction
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:border-orange-200 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <IconComponent className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;