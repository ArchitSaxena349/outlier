import React from 'react';
import { Menu, BellDot, User, Search } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSidebar}
            className="lg:hidden rounded-full p-2 hover:bg-slate-100 transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          <Logo />
        </div>
        
        <div className="hidden md:flex items-center relative mx-auto max-w-md w-full">
          <div className="absolute left-3 text-slate-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search insights, reports, metrics..." 
            className="bg-slate-100 pl-10 pr-4 py-2 rounded-full w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <button className="relative rounded-full p-2 hover:bg-slate-100 transition-colors">
            <BellDot size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="h-8 w-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
            <User size={16} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;