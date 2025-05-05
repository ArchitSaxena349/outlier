import React from 'react';
import { X } from 'lucide-react';

interface WelcomeBannerProps {
  onDismiss: () => void;
}

const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ onDismiss }) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white p-4 relative">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="hidden md:block">
            <span className="bg-white bg-opacity-20 py-1 px-3 rounded-full text-sm font-medium">New</span>
          </div>
          <p className="text-sm md:text-base">
            Welcome to <span className="font-semibold">Outlier AI</span> – Discover anomalies in your data instantly.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 transition-all text-sm py-1 px-3 rounded-full">
            Take a Tour
          </button>
          <button 
            onClick={onDismiss} 
            className="p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
            aria-label="Dismiss"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;