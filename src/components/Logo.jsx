import React from 'react';
import { BrainCircuit } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-[#A7D3F3] p-2 rounded-lg">
        <BrainCircuit className="w-6 h-6 text-[#243B55]" />
      </div>
      <span className="text-2xl font-bold text-white hidden lg:block">BrainUp</span>
    </div>
  );
};

export default Logo;