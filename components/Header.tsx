
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-inner">
            L
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-none">Layout Mastery</h1>
            <p className="text-xs text-slate-500 font-medium">Frontend Foundations</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200 uppercase tracking-tighter">
            HTML/CSS Ready
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full border border-blue-200 uppercase tracking-tighter">
            Flexbox Enabled
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
