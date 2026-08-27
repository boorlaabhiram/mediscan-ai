import React, { useState, useRef, useCallback } from 'react';
import {
  UploadCloud,
  Camera,
  Image as ImageIcon,
  Sparkles,
  AlertCircle,
  X,
  RefreshCw,
  CheckCircle2,
  Video,
  ArrowRight,
} from 'lucide-react';
import { SAMPLE_MEDICINES } from '../data/samples.ts';
import { SampleMedicine } from '../types.ts';
import { optimizeImageForScan } from '../utils/imageOptimizer.ts';

interface ImageUploaderProps {
  selectedImage: string | null;
  mimeType: string;
  onImageSelected: (dataUrl: string, mime: string) => void;
  onClearImage: () => void;
  onStartAnalysis: () => void;
  isLoading: boolean;
  errorMessage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  selectedImage,
  mimeType,
  onImageSelected,
  onClearImage,
  onStartAnalysis,
  isLoading,
  errorMessage,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showWebcamModal, setShowWebcamModal] = useState(false);
  const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Validate and load selected image file with fast client-side resizing
  const processFile = useCallback(async (file: File) => {
    setValidationError(null);

    // 1. MIME format check
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
    if (!validTypes.includes(file.type.toLowerCase()) && !file.name.match(/\.(jpe?g|png|webp|heic|heif)$/i)) {
      setValidationError('Unsupported image format. Please upload a JPG, PNG, or WEBP image.');
      return;
    }

    // 2. Size check (15MB raw input limit)
    const MAX_SIZE = 15 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setValidationError('Image is too large (exceeds 15MB). Please choose a smaller photo.');
      return;
    }

    try {
      // 3. Fast, text-preserving client-side optimization to prevent huge payload uploads
      const optimized = await optimizeImageForScan(file);
      onImageSelected(optimized.dataUrl, optimized.mimeType);
    } catch (err: any) {
      console.warn('Image optimization error:', err);
      setValidationError(err.message || 'Unable to decode the selected photo. Please try another image.');
    }
  }, [onImageSelected]);

  // Handle Drag & Drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  // Webcam live stream capture helpers
  const startWebcam = async () => {
    setValidationError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      setWebcamStream(stream);
      setShowWebcamModal(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(console.error);
        }
      }, 150);
    } catch (err: any) {
      console.warn('Webcam permission not granted or unsupported:', err);
      if (cameraInputRef.current) {
        cameraInputRef.current.click();
      } else {
        setValidationError('Camera access unavailable. You can upload an image file instead.');
      }
    }
  };

  const captureWebcamSnapshot = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        stopWebcam();
        onImageSelected(dataUrl, 'image/jpeg');
      }
    }
  };

  const stopWebcam = () => {
    if (webcamStream) {
      webcamStream.getTracks().forEach((track) => track.stop());
      setWebcamStream(null);
    }
    setShowWebcamModal(false);
  };

  const handleSelectSample = (sample: SampleMedicine) => {
    setValidationError(null);
    onImageSelected(sample.imageDataUrl, 'image/svg+xml');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/jpg"
        onChange={handleFileInputChange}
        className="hidden"
        id="medicine-file-input"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileInputChange}
        className="hidden"
        id="medicine-camera-input"
      />

      {/* Main Upload / Preview Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 transition-all">
        
        {/* If an image is selected, show Preview State */}
        {selectedImage ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                  Medicine Image Ready for Analysis
                </h3>
              </div>
              <button
                id="clear-image-btn"
                onClick={onClearImage}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600 px-3 py-1.5 rounded-lg hover:bg-rose-50 transition-colors disabled:opacity-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Remove</span>
              </button>
            </div>

            {/* Image Preview Box */}
            <div className="relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center max-h-[380px] sm:max-h-[440px] group">
              <img
                src={selectedImage}
                alt="Selected medicine"
                className="max-h-[380px] sm:max-h-[440px] w-auto object-contain rounded-lg"
              />
              
              {/* Overlay preview label */}
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-md">
                Ready for Gemini Vision OCR
              </div>
            </div>

            {/* Quality Confirmation */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900">
                  Ready to scan pharmaceutical packaging and text markings.
                </p>
                <p className="text-slate-500 text-xs mt-0.5">
                  Ensure medicine name, active ingredient, and dosage strength are readable for highest accuracy.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                id="replace-photo-btn"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Replace Image</span>
              </button>

              <button
                id="analyze-medicine-btn"
                onClick={onStartAnalysis}
                disabled={isLoading}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-bold text-base shadow-sm transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Analyze Medicine</span>
              </button>
            </div>
          </div>
        ) : (
          /* Dropzone / Upload State */
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Medicine Scanner
              </h2>
            </div>
            
            {/* Drag & Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-xl p-8 sm:p-12 text-center transition-all cursor-pointer group ${
                isDragging
                  ? 'border-blue-500 bg-blue-50/40'
                  : 'border-slate-200 hover:border-blue-400 bg-slate-50/70 hover:bg-slate-50'
              }`}
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-2xl bg-white shadow-xs border border-slate-200 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform duration-150">
                <UploadCloud className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.8]" />
              </div>

              <div className="mt-4 space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Upload or Capture Medicine Photo
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                  Drag and drop a photo of a <strong className="text-slate-700 font-semibold">blister pack, bottle, box, or prescription label</strong>.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  id="browse-files-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Browse Photos</span>
                </button>

                <button
                  type="button"
                  id="open-camera-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    startWebcam();
                  }}
                  className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs sm:text-sm font-medium rounded-lg shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-slate-600" />
                  <span>Take Photo</span>
                </button>
              </div>

              <p className="mt-3 text-[11px] text-slate-400">
                JPG, PNG, WEBP up to 10MB
              </p>
            </div>

            {/* Quick Clean Tips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-left">
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  Brand &amp; Strength
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Keep the name and strength (e.g. 500mg) clearly visible.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-left">
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Avoid Heavy Glare
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Flatten shiny blister foil to reduce light reflections.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-left">
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Box / Label Preferred
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Loose unmarked pills cannot be verified safely.
                </p>
              </div>
            </div>

            {/* Sample Medicine Presets for 1-Click Testing */}
            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                  Try Sample Medicine Presets (Instant 1-Click Test)
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SAMPLE_MEDICINES.map((sample) => (
                  <button
                    key={sample.id}
                    id={`sample-btn-${sample.id}`}
                    onClick={() => handleSelectSample(sample)}
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-500 bg-white hover:bg-slate-50/80 text-left transition-all group flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                          {sample.type}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <p className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-blue-900">
                        {sample.name}
                      </p>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                        {sample.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Validation or API Error Alerts */}
        {(validationError || errorMessage) && (
          <div className="mt-5 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-900 text-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-rose-950">
                {validationError ? 'Image Notice' : 'Analysis Error'}
              </p>
              <p className="text-rose-800 text-xs mt-0.5">
                {validationError || errorMessage}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Live Camera Snapshot Modal */}
      {showWebcamModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-sm sm:text-base">Capture Medicine Photo</h3>
              </div>
              <button
                onClick={stopWebcam}
                className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center min-h-[300px]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full max-h-[380px] object-cover"
              />
              <canvas ref={canvasRef} className="hidden" />

              {/* Viewfinder Target Guide */}
              <div className="absolute inset-8 border-2 border-blue-400/60 rounded-xl pointer-events-none flex items-center justify-center">
                <span className="text-[11px] font-semibold text-white/90 bg-black/60 px-2 py-1 rounded-md">
                  Align medicine label in frame
                </span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={stopWebcam}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={captureWebcamSnapshot}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-bold rounded-xl shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Capture Snapshot</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

