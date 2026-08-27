import React from 'react';
import {
  UploadCloud,
  Cpu,
  ShieldCheck,
  Lock,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Server,
} from 'lucide-react';

interface HowItWorksProps {
  onStartScanning: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onStartScanning }) => {
  const steps = [
    {
      num: '01',
      title: 'Upload or Capture',
      desc: 'Take a clear photograph of your medicine blister strip, carton box, bottle label, or dosage packaging.',
      icon: UploadCloud,
      badge: 'Client-Side Validation',
    },
    {
      num: '02',
      title: 'Secure Serverless Transmission',
      desc: 'The image is sent securely to the Vercel serverless API (/api/recognize-medicine). API keys are never exposed to browser code.',
      icon: Server,
      badge: 'Zero Browser Secrets',
    },
    {
      num: '03',
      title: 'Gemini Multimodal Analysis',
      desc: 'Google Gemini 3.7 Flash extracts visible typography, active compounds, dosage strengths, and manufacturer logos.',
      icon: Cpu,
      badge: 'Strict Structured JSON',
    },
    {
      num: '04',
      title: 'Clinical Safety Verification',
      desc: 'The system renders warnings, storage conditions, and usage guidance, emphasizing verification with a licensed pharmacist.',
      icon: ShieldCheck,
      badge: 'Safety-First Protocol',
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 py-4">
      
      {/* Hero Intro */}
      <div className="text-center space-y-2.5 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Multimodal Recognition Architecture
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          How MediScan AI Works
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Combining Google Gemini multimodal vision with strict pharmaceutical safety rules and a serverless architecture.
        </p>
      </div>

      {/* Architecture Flow Diagram */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-400" />
            <h3 className="font-semibold text-sm sm:text-base">
              Serverless Security Flow
            </h3>
          </div>
          <span className="text-[11px] font-mono text-blue-300 bg-blue-950/60 border border-blue-800/60 px-2.5 py-0.5 rounded-full">
            END-TO-END SECURE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center text-center">
          <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700/80">
            <p className="text-[10px] font-mono text-blue-400 uppercase">Step 1</p>
            <p className="font-bold text-xs mt-1">User Device</p>
            <p className="text-[11px] text-slate-400">Photo / File Upload</p>
          </div>

          <div className="hidden lg:flex justify-center text-blue-400 font-bold">
            →
          </div>

          <div className="p-3.5 bg-blue-950/60 rounded-xl border border-blue-700/60">
            <p className="text-[10px] font-mono text-blue-300 uppercase">Step 2</p>
            <p className="font-bold text-xs mt-1">Serverless API</p>
            <p className="text-[11px] text-blue-200/80">/api/recognize-medicine</p>
          </div>

          <div className="hidden lg:flex justify-center text-blue-400 font-bold">
            →
          </div>

          <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700/80">
            <p className="text-[10px] font-mono text-blue-400 uppercase">Step 3</p>
            <p className="font-bold text-xs mt-1">Gemini AI</p>
            <p className="text-[11px] text-slate-400">Multimodal Vision</p>
          </div>
        </div>
      </div>

      {/* 4 Step Detail Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-blue-400 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                    {s.num}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {s.badge}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-slate-100 text-slate-800">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-slate-900">
                    {s.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Why Visual Evidence Matters */}
      <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2.5 text-amber-900 font-bold text-sm sm:text-base">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <span>Why Unmarked Pills Cannot Be Safely Identified</span>
        </div>
        <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
          Over 10,000 distinct prescription and OTC medications share simple circular or oval white shapes. Identifying medication solely from color or shape is scientifically unreliable and hazardous. MediScan AI requires legible text, packaging, blister markings, or pharmacy labels to provide identification.
        </p>
      </div>

      {/* CTA */}
      <div className="text-center pt-2">
        <button
          onClick={onStartScanning}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl shadow-xs transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Try Scanning a Medicine</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

