
import React from 'react';
import { LogoIcon, UserIcon, PlusCircleIcon } from './IconComponents';

interface HeaderProps {
  onSellClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSellClick }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <LogoIcon className="h-8 w-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            Campus<span className="text-blue-600">Xchange</span>
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={onSellClick}
            className="hidden sm:flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <PlusCircleIcon className="h-5 w-5" />
            <span>SELL</span>
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <UserIcon className="h-6 w-6 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};
