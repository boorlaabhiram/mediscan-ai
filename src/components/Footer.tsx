import React from 'react';
import { Pill, Shield, PhoneCall } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'scan' | 'how-it-works' | 'safety') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-12 pb-8 mt-16 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand & Purpose */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Pill className="w-4 h-4" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                MediScan <span className="text-blue-400 font-semibold">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              A clean, multimodal AI medicine recognition assistant helping users understand medicine boxes, blister strips, and labels safely.
            </p>
            <p className="text-[11px] text-slate-500">
              Powered by Google Gemini Multimodal Vision • Vercel Serverless Architecture
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setActiveTab('scan')}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Recognize Medicine
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('how-it-works')}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  How MediScan AI Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('safety')}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Safety &amp; Emergency Guidelines
                </button>
              </li>
            </ul>
          </div>

          {/* Medical Legal Disclaimer */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-blue-400" />
              Educational Purpose Only
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-800/60 p-3.5 rounded-xl border border-slate-800">
              Information provided by MediScan AI is generated for educational and reference purposes only. It is not medical advice, diagnosis, or treatment. Always verify medicine identity and dosages with a licensed doctor or pharmacist.
            </p>
          </div>

        </div>

        {/* Emergency Notice Strip */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-center text-center">
          <p className="text-slate-300 text-[11px] font-medium flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0" />
            EMERGENCY: If you have taken incorrect medicine or dosage, contact emergency services (911 / 112 / 1-800-222-1222) immediately.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MediScan AI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-[11px]">Clean Minimalism Design Theme</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

