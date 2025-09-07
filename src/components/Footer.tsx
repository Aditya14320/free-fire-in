import React from 'react';
import { Gamepad2, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-orange-400 to-red-500 p-2 rounded-lg">
                <Gamepad2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                  Free Fire
                </h3>
                <p className="text-xs text-gray-400">Diamond Top-Up</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              The most trusted platform for Free Fire diamond top-ups. Fast, secure, and reliable service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-orange-400 transition-colors duration-200">Home</a></li>
              <li><a href="#topup" className="hover:text-orange-400 transition-colors duration-200">Top-Up</a></li>
              <li><a href="#support" className="hover:text-orange-400 transition-colors duration-200">Support</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">FAQ</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Help Center</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Terms of Service</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors duration-200">Refund Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-orange-400" />
                <span>support@freefiretopup.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-orange-400" />
                <span>+91-XXXX-XXXX-XX</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-orange-400" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Free Fire Diamond Top-Up. All rights reserved. This is not affiliated with Garena Free Fire.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;