/**
 * Client-Side Image Optimizer for MediScan AI
 * High-fidelity, text-preserving image optimizer.
 * Ensures HD text on medicine packaging, blister foils, and labels remains sharp and legible.
 */

export interface OptimizedImageResult {
  dataUrl: string;
  mimeType: string;
  width: number;
  height: number;
  originalSizeBytes: number;
  optimizedSizeBytes: number;
  processingTimeMs: number;
}

// 1920px max dimension ensures crystal-clear readability for fine print, active ingredients & batch numbers
const MAX_DIMENSION = 1920;
// 0.90 JPEG quality preserves crisp typography without blurring small font sizes
const JPEG_QUALITY = 0.90;
const TIMEOUT_MS = 5000;

/**
 * Optimizes an image (Data URL or File) while strictly preserving text readability.
 */
export async function optimizeImageForScan(
  source: string | File
): Promise<OptimizedImageResult> {
  const startTime = performance.now();

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Image preprocessing took too long. Please try another image.'));
    }, TIMEOUT_MS);

    const cleanup = () => clearTimeout(timer);

    const processDataUrl = (dataUrl: string, originalSize: number, sourceMime: string) => {
      // If SVG (e.g. sample presets), return as is
      if (dataUrl.startsWith('data:image/svg+xml') || sourceMime === 'image/svg+xml') {
        cleanup();
        return resolve({
          dataUrl,
          mimeType: 'image/svg+xml',
          width: 800,
          height: 600,
          originalSizeBytes: originalSize,
          optimizedSizeBytes: originalSize,
          processingTimeMs: Math.round(performance.now() - startTime),
        });
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        try {
          const originalWidth = img.naturalWidth || img.width;
          const originalHeight = img.naturalHeight || img.height;

          let width = originalWidth;
          let height = originalHeight;

          // If image is already reasonably sized (< 1920px max dimension) and under 3MB,
          // do NOT downscale or degrade it — preserve 100% original fidelity!
          const needsResize = width > MAX_DIMENSION || height > MAX_DIMENSION;
          const needsCompression = originalSize > 3.5 * 1024 * 1024;

          if (!needsResize && !needsCompression && dataUrl.startsWith('data:image/')) {
            const detectedMime = sourceMime || (dataUrl.startsWith('data:image/png') ? 'image/png' : 'image/jpeg');
            const processingTimeMs = Math.round(performance.now() - startTime);

            console.log(
              `[IMAGE] Kept original HD fidelity: ${width}x${height} (${Math.round(originalSize / 1024)} KB) in ${processingTimeMs}ms`
            );

            cleanup();
            return resolve({
              dataUrl,
              mimeType: detectedMime,
              width,
              height,
              originalSizeBytes: originalSize,
              optimizedSizeBytes: originalSize,
              processingTimeMs,
            });
          }

          // Downscale proportionally only if exceeding MAX_DIMENSION
          if (needsResize) {
            if (width > height) {
              height = Math.round((height * MAX_DIMENSION) / width);
              width = MAX_DIMENSION;
            } else {
              width = Math.round((width * MAX_DIMENSION) / height);
              height = MAX_DIMENSION;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            cleanup();
            return resolve({
              dataUrl,
              mimeType: sourceMime || 'image/jpeg',
              width: originalWidth,
              height: originalHeight,
              originalSizeBytes: originalSize,
              optimizedSizeBytes: originalSize,
              processingTimeMs: Math.round(performance.now() - startTime),
            });
          }

          // Premium bicubic image smoothing to preserve fine medicine imprint & foil typography
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          // White background for transparent PNG/WebP images
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);

          ctx.drawImage(img, 0, 0, width, height);

          const targetMime = 'image/jpeg';
          const optimizedDataUrl = canvas.toDataURL(targetMime, JPEG_QUALITY);
          const optimizedSizeBytes = Math.round((optimizedDataUrl.length * 3) / 4);
          const processingTimeMs = Math.round(performance.now() - startTime);

          console.log(
            `[IMAGE] Optimized: ${originalWidth}x${originalHeight} (${Math.round(originalSize / 1024)} KB) -> ${width}x${height} (${Math.round(optimizedSizeBytes / 1024)} KB) in ${processingTimeMs}ms`
          );

          cleanup();
          resolve({
            dataUrl: optimizedDataUrl,
            mimeType: targetMime,
            width,
            height,
            originalSizeBytes: originalSize,
            optimizedSizeBytes,
            processingTimeMs,
          });
        } catch (err) {
          console.warn('[IMAGE] Canvas optimization fallback triggered:', err);
          cleanup();
          resolve({
            dataUrl,
            mimeType: sourceMime || 'image/jpeg',
            width: img.width || 800,
            height: img.height || 600,
            originalSizeBytes: originalSize,
            optimizedSizeBytes: originalSize,
            processingTimeMs: Math.round(performance.now() - startTime),
          });
        }
      };

      img.onerror = () => {
        cleanup();
        reject(new Error('Failed to load image for scanning. Please select a valid JPG, PNG, or WEBP photo.'));
      };

      img.src = dataUrl;
    };

    if (typeof source === 'string') {
      const approxBytes = Math.round((source.length * 3) / 4);
      const mimeMatch = source.match(/^data:(image\/[a-zA-Z+]+);/);
      const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
      processDataUrl(source, approxBytes, mime);
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        if (!dataUrl) {
          cleanup();
          reject(new Error('Could not read image file.'));
          return;
        }
        processDataUrl(dataUrl, source.size, source.type || 'image/jpeg');
      };
      reader.onerror = () => {
        cleanup();
        reject(new Error('File reader error.'));
      };
      reader.readAsDataURL(source);
    }
  });
}
