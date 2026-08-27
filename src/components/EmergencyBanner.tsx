import React, { useState } from 'react';
import { AlertTriangle, Phone, X } from 'lucide-react';

export const EmergencyBanner: React.FC = () => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="bg-slate-900 text-white px-4 py-2 text-xs border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0" />
          <p className="text-slate-200">
            <strong className="text-white font-semibold">EMERGENCY NOTICE:</strong> AI information is educational only. If you or someone you know has taken incorrect medicine or dosage, contact emergency services immediately.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:18002221222"
            className="inline-flex items-center gap-1.5 font-bold text-red-400 hover:text-red-300 transition-colors"
            title="Poison Help Hotline"
          >
            <Phone className="w-3 h-3 text-red-400" />
            Poison Help: 1-800-222-1222
          </a>
          <button
            onClick={() => setIsDismissed(true)}
            className="text-slate-400 hover:text-white p-1 rounded transition-colors"
            title="Dismiss notice"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

