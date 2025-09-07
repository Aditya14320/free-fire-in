import React from 'react';
import { Gamepad2, Menu, X } from 'lucide-react';

interface HeaderProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  return (
    <header className="bg-slate-900/95 backdrop-blur-md border-b border-orange-500/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-orange-400 to-red-500 p-2 rounded-lg">
              <Gamepad2 className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                Free Fire
              </h1>
              <p className="text-xs text-gray-400">Diamond Top-Up</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-300 hover:text-orange-400 transition-colors duration-200">
              Home
            </a>
            <a href="#topup" className="text-gray-300 hover:text-orange-400 transition-colors duration-200">
              Top-Up
            </a>
            <a href="#support" className="text-gray-300 hover:text-orange-400 transition-colors duration-200">
              Support
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-orange-400 hover:bg-gray-800 transition-colors duration-200"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-700 py-4">
            <nav className="flex flex-col space-y-2">
              <a href="#home" className="px-4 py-2 text-gray-300 hover:text-orange-400 hover:bg-gray-800 rounded-lg transition-colors duration-200">
                Home
              </a>
              <a href="#topup" className="px-4 py-2 text-gray-300 hover:text-orange-400 hover:bg-gray-800 rounded-lg transition-colors duration-200">
                Top-Up
              </a>
              <a href="#support" className="px-4 py-2 text-gray-300 hover:text-orange-400 hover:bg-gray-800 rounded-lg transition-colors duration-200">
                Support
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;