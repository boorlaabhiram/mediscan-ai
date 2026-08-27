import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { EmergencyBanner } from './components/EmergencyBanner.tsx';
import { ImageUploader } from './components/ImageUploader.tsx';
import { ScannerOverlay } from './components/ScannerOverlay.tsx';
import { MedicineResult } from './components/MedicineResult.tsx';
import { UnclearResult } from './components/UnclearResult.tsx';
import { HowItWorks } from './components/HowItWorks.tsx';
import { SafetyNotice } from './components/SafetyNotice.tsx';
import { Footer } from './components/Footer.tsx';
import { MedicineRecognitionResult } from './types.ts';
import { recognizeMedicine } from './services/api.ts';
import { Sparkles, CheckCircle2, ShieldAlert, AlertTriangle, RefreshCw, UploadCloud } from 'lucide-react';

type ScanLifecycle = 'idle' | 'preparing' | 'scanning' | 'success' | 'error' | 'timeout';

export default function App() {
  const [activeTab, setActiveTab] = useState<'scan' | 'how-it-works' | 'safety'>('scan');
  
  // Scanning & Lifecycle State
  const [scanState, setScanState] = useState<ScanLifecycle>('idle');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<MedicineRecognitionResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const scannerRef = useRef<HTMLDivElement>(null);
  const activeControllerRef = useRef<AbortController | null>(null);

  // Clean up any in-flight request when component unmounts
  useEffect(() => {
    return () => {
      if (activeControllerRef.current) {
        activeControllerRef.current.abort();
        activeControllerRef.current = null;
      }
    };
  }, []);

  const handleImageSelected = (dataUrl: string, mime: string) => {
    // Abort any prior request
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
      activeControllerRef.current = null;
    }

    setSelectedImage(dataUrl);
    setMimeType(mime);
    setAnalysisResult(null);
    setErrorMessage(null);
    setScanState('idle');
  };

  const handleClearImage = () => {
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
      activeControllerRef.current = null;
    }
    setSelectedImage(null);
    setAnalysisResult(null);
    setErrorMessage(null);
    setScanState('idle');
  };

  const handleScanAgain = () => {
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
      activeControllerRef.current = null;
    }
    setSelectedImage(null);
    setAnalysisResult(null);
    setErrorMessage(null);
    setScanState('idle');
    setActiveTab('scan');
    setTimeout(() => {
      scannerRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleCancelScan = () => {
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
      activeControllerRef.current = null;
    }
    setIsLoading(false);
    setScanState('idle');
    setErrorMessage('Scan was cancelled.');
  };

  const handleStartAnalysis = async () => {
    if (!selectedImage) {
      setErrorMessage('Please select or capture a medicine image before starting analysis.');
      return;
    }

    // Prevent duplicate scan triggers
    if (isLoading) {
      return;
    }

    // 1. Abort any previous active request
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
    }

    const controller = new AbortController();
    activeControllerRef.current = controller;

    setScanState('scanning');
    setIsLoading(true);
    setErrorMessage(null);

    const scanStartTime = performance.now();

    try {
      // 2. Perform fast single Gemini recognition request with 25s timeout
      const data = await recognizeMedicine(selectedImage, mimeType, {
        signal: controller.signal,
        timeoutMs: 25000,
        retryOnTransient: true,
      });

      const elapsedMs = Math.round(performance.now() - scanStartTime);
      console.log(`[MEDISCAN] Scan completed successfully in ${elapsedMs}ms`);

      setAnalysisResult(data);
      setScanState('success');
    } catch (err: any) {
      const elapsedMs = Math.round(performance.now() - scanStartTime);
      console.warn(`[MEDISCAN] Scan failed after ${elapsedMs}ms:`, err?.message || err);

      const msg = err.message || 'The medicine analysis service encountered an error. Please try again.';
      setErrorMessage(msg);

      if (msg.includes('timed out') || msg.includes('too long')) {
        setScanState('timeout');
      } else {
        setScanState('error');
      }
    } finally {
      setIsLoading(false);
      activeControllerRef.current = null;
    }
  };

  const handleScrollToScanner = () => {
    scannerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Top Emergency Warning Notice */}
      <EmergencyBanner />

      {/* Main App Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onScanClick={handleScrollToScanner}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        
        {/* TAB 1: MEDICINE RECOGNITION (SCANNER / DASHBOARD) */}
        {activeTab === 'scan' && (
          <div className="space-y-10">
            
            {/* Hero Intro Header (shown when no result yet) */}
            {!analysisResult && !isLoading && (
              <div className="text-center space-y-3.5 max-w-3xl mx-auto py-2 sm:py-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  Multimodal Pharmaceutical Vision AI
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                  Understand Your Medicine.{' '}
                  <span className="text-blue-600">
                    Verify Before You Use.
                  </span>
                </h1>

                <p className="text-xs sm:text-sm sm:leading-relaxed text-slate-600 max-w-2xl mx-auto">
                  Upload or take a photo of a medicine blister strip, carton box, bottle, or prescription label. Our Gemini AI extracts pharmaceutical text, active ingredients, precautions, and safety guidance in seconds.
                </p>
              </div>
            )}

            {/* Scanning Target Anchor */}
            <div ref={scannerRef} className="scroll-mt-24">
              
              {/* STATE 1: LOADING SCANNER ANIMATION */}
              {isLoading && selectedImage && (
                <ScannerOverlay
                  imageSrc={selectedImage}
                  onCancelScan={handleCancelScan}
                />
              )}

              {/* TIMEOUT / ERROR RETRY CARD (WHEN SCAN FAILED) */}
              {!isLoading && (scanState === 'timeout' || scanState === 'error') && errorMessage && (
                <div className="w-full max-w-4xl mx-auto mb-6 bg-white rounded-2xl border border-rose-200 shadow-sm p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-rose-50 text-rose-600 shrink-0">
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                        {scanState === 'timeout' ? 'Scan Timed Out' : 'Analysis Service Notice'}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {errorMessage}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-3">
                        <button
                          onClick={handleStartAnalysis}
                          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span>Try Again</span>
                        </button>

                        <button
                          onClick={handleClearImage}
                          className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <UploadCloud className="w-4 h-4" />
                          <span>Choose Different Photo</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STATE 2: RECOGNITION RESULT (IDENTIFIED) */}
              {!isLoading && analysisResult && analysisResult.identified && selectedImage && (
                <MedicineResult
                  result={analysisResult}
                  imageSrc={selectedImage}
                  onScanAgain={handleScanAgain}
                />
              )}

              {/* STATE 3: UNCONFIRMED / BLURRY / UNCLEAR RESULT */}
              {!isLoading && analysisResult && !analysisResult.identified && selectedImage && (
                <UnclearResult
                  result={analysisResult}
                  imageSrc={selectedImage}
                  onScanAgain={handleScanAgain}
                />
              )}

              {/* STATE 4: INITIAL UPLOAD / SELECTION FORM */}
              {!isLoading && !analysisResult && (
                <ImageUploader
                  selectedImage={selectedImage}
                  mimeType={mimeType}
                  onImageSelected={handleImageSelected}
                  onClearImage={handleClearImage}
                  onStartAnalysis={handleStartAnalysis}
                  isLoading={isLoading}
                  errorMessage={scanState === 'idle' ? errorMessage : null}
                />
              )}

            </div>

            {/* Bottom Quick Feature Highlights */}
            {!analysisResult && !isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-4xl mx-auto">
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm text-slate-900">
                      Multi-Packaging Recognition
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      Identifies blister packs, carton boxes, prescription syrups, and bottles.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm text-slate-900">
                      Multimodal AI Evidence
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      Extracts visible dosage strength, brand names, and active compounds.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-700 shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm text-slate-900">
                      Safety-First Architecture
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      Educational reference only with physical verification checklists.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* TAB 2: HOW IT WORKS */}
        {activeTab === 'how-it-works' && (
          <HowItWorks onStartScanning={() => setActiveTab('scan')} />
        )}

        {/* TAB 3: SAFETY GUIDELINES */}
        {activeTab === 'safety' && (
          <SafetyNotice onStartScanning={() => setActiveTab('scan')} />
        )}

      </main>

      {/* Application Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
