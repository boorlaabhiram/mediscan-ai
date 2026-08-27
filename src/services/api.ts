import { MedicineRecognitionResult, ApiResponse } from '../types.ts';

export interface HealthCheckResponse {
  success: boolean;
  service: string;
  status: string;
}

export interface ScanOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
  retryOnTransient?: boolean;
}

const DEFAULT_TIMEOUT_MS = 25000; // 25s hard client timeout

/**
 * Checks serverless API health status
 */
export async function checkApiHealth(): Promise<HealthCheckResponse> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch('/api/health', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Health check returned status ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('Health check query failed:', error);
    return {
      success: false,
      service: 'MediScan AI API',
      status: 'offline',
    };
  }
}

/**
 * Internal single attempt for medicine recognition with strict timeout
 */
async function executeRecognizeRequest(
  imageDataUrl: string,
  mimeType: string,
  signal?: AbortSignal,
  timeoutMs: number = DEFAULT_TIMEOUT_MS
): Promise<MedicineRecognitionResult> {
  const startTime = performance.now();
  
  // Combine custom signal with timeout abort controller
  const timeoutController = new AbortController();
  const timeoutId = setTimeout(() => {
    timeoutController.abort(new Error('SCAN_TIMEOUT'));
  }, timeoutMs);

  const abortListener = () => timeoutController.abort(new Error('USER_ABORTED'));
  if (signal) {
    signal.addEventListener('abort', abortListener, { once: true });
  }

  try {
    console.log(`[MEDISCAN] Sending recognition request (${Math.round((imageDataUrl.length * 3) / 4 / 1024)} KB payload)...`);

    const response = await fetch('/api/recognize-medicine', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        image: imageDataUrl,
        mimeType: mimeType || 'image/jpeg',
      }),
      signal: timeoutController.signal,
    });

    const networkTimeMs = Math.round(performance.now() - startTime);
    console.log(`[MEDISCAN] Network response received in ${networkTimeMs}ms (HTTP ${response.status})`);

    // 404 handler
    if (response.status === 404) {
      throw new Error(
        'Medicine recognition API is not available in this environment. If previewing in development, deploy the project to Vercel and configure GEMINI_API_KEY to test live AI recognition.'
      );
    }

    // Parse JSON
    let json: ApiResponse<MedicineRecognitionResult>;
    try {
      json = await response.json();
    } catch {
      if (response.status === 504) {
        throw new Error('The scan took too long to complete. Please try again.');
      }
      if (response.status >= 500) {
        throw new Error('The medicine analysis service encountered a temporary error. Please try again.');
      }
      throw new Error('Received an unexpected response from the recognition service.');
    }

    // Handle structured JSON error returns
    if (json.success === false) {
      const code = json.error?.code;
      const msg = json.error?.message;

      if (code === 'AI_TIMEOUT' || response.status === 504) {
        throw new Error('The scan took too long to complete. Please try again.');
      }
      if (code === 'RATE_LIMIT_EXCEEDED' || response.status === 429) {
        throw new Error('The AI service is temporarily busy. Please wait a few seconds and try again.');
      }
      if (code === 'AI_KEY_MISSING' || code === 'AI_CONFIGURATION_ERROR') {
        throw new Error('AI service is not configured. Please ensure GEMINI_API_KEY is configured in Vercel settings.');
      }
      if (code === 'IMAGE_TOO_LARGE' || response.status === 413) {
        throw new Error('Image file size is too large. Please upload a photo under 15MB.');
      }
      if (response.status === 503) {
        throw new Error(msg || 'The AI service is temporarily unavailable. Please try again shortly.');
      }

      throw new Error(msg || 'Unable to complete medicine analysis. Please try again.');
    }

    return json.data;
  } catch (err: any) {
    if (err.name === 'AbortError' || err.message === 'SCAN_TIMEOUT') {
      throw new Error('The scan took too long to complete. Please check your network and try again.');
    }
    if (err.message === 'USER_ABORTED') {
      throw new Error('Scan was cancelled.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', abortListener);
    }
  }
}

/**
 * Sends image data to Vercel Serverless Function /api/recognize-medicine
 * with strict timeout, AbortController, and 1 smart transient retry.
 */
export async function recognizeMedicine(
  imageDataUrl: string,
  mimeType = 'image/jpeg',
  options: ScanOptions = {}
): Promise<MedicineRecognitionResult> {
  if (!imageDataUrl) {
    throw new Error('Please select or capture a medicine image before starting analysis.');
  }

  const { signal, timeoutMs = DEFAULT_TIMEOUT_MS, retryOnTransient = true } = options;

  try {
    return await executeRecognizeRequest(imageDataUrl, mimeType, signal, timeoutMs);
  } catch (firstError: any) {
    const errorMsg = firstError?.message || '';

    // Check if error is transient (e.g. temporary network drop or 503 service busy)
    const isTransient =
      errorMsg.includes('Failed to fetch') ||
      errorMsg.includes('temporarily unavailable') ||
      errorMsg.includes('network');

    // Perform maximum of 1 retry only for transient failures
    if (retryOnTransient && isTransient && !signal?.aborted) {
      console.warn('[MEDISCAN] Transient failure encountered, performing 1 automatic retry...', errorMsg);
      try {
        return await executeRecognizeRequest(imageDataUrl, mimeType, signal, timeoutMs);
      } catch (retryError: any) {
        throw new Error(retryError.message || errorMsg);
      }
    }

    throw new Error(errorMsg || 'Unable to complete scan. Please try again.');
  }
}
