import React from 'react';
import { Bot } from 'lucide-react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-1.5 rounded">
        <Bot size={20} />
      </div>
      <span className="font-bold text-slate-800 tracking-tight">Outlier AI</span>
    </div>
  );
};

export default Logo;