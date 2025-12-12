import React from 'react';
import { Battery, Activity } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Battery className="h-8 w-8 text-primary-600" />
            <Activity className="h-6 w-6 text-primary-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Battery Analytics Dashboard
            </h1>
            <p className="text-sm text-gray-600">
              Comprehensive cycle analysis and performance insights
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;