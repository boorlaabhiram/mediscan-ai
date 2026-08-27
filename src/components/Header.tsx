import React from 'react';
import { Pill, ShieldAlert, Sparkles, HelpCircle, Scan, Plus } from 'lucide-react';

interface HeaderProps {
  activeTab: 'scan' | 'how-it-works' | 'safety';
  setActiveTab: (tab: 'scan' | 'how-it-works' | 'safety') => void;
  onScanClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onScanClick,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <button
            id="brand-logo-btn"
            onClick={() => setActiveTab('scan')}
            className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-blue-600">
                MediScan <span className="text-slate-900 font-semibold">AI</span>
              </h1>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="flex items-center gap-6 sm:gap-8 text-sm font-medium text-slate-500">
            <button
              id="nav-scan-btn"
              onClick={() => {
                setActiveTab('scan');
                onScanClick();
              }}
              className={`py-5 transition-colors cursor-pointer relative ${
                activeTab === 'scan'
                  ? 'text-blue-600 font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Scan className="w-4 h-4" />
                <span>Recognize Medicine</span>
              </span>
              {activeTab === 'scan' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>

            <button
              id="nav-how-btn"
              onClick={() => setActiveTab('how-it-works')}
              className={`py-5 transition-colors cursor-pointer relative ${
                activeTab === 'how-it-works'
                  ? 'text-blue-600 font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                <span>How It Works</span>
              </span>
              {activeTab === 'how-it-works' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>

            <button
              id="nav-safety-btn"
              onClick={() => setActiveTab('safety')}
              className={`py-5 transition-colors cursor-pointer relative ${
                activeTab === 'safety'
                  ? 'text-blue-600 font-semibold'
                  : 'hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                <span>Safety Guidelines</span>
              </span>
              {activeTab === 'safety' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          </nav>

          {/* Action CTA Button */}
          <div className="flex items-center gap-3">
            <button
              id="header-scan-cta"
              onClick={() => {
                setActiveTab('scan');
                onScanClick();
              }}
              className="bg-blue-600 text-white px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Scan</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

