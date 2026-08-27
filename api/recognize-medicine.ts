import type { IncomingMessage, ServerResponse } from 'http';
import { GoogleGenAI, Type } from '@google/genai';

interface VercelRequest extends IncomingMessage {
  method?: string;
  query?: Record<string, string | string[]>;
  body?: any;
}

interface VercelResponse extends ServerResponse {
  status: (statusCode: number) => VercelResponse;
  json: (body: any) => void;
  send: (body: any) => void;
  setHeader: (name: string, value: string | number | readonly string[]) => this;
}

// 20-second maximum server timeout for AI inference
const SERVER_AI_TIMEOUT_MS = 20000;

// Helper to read body if not automatically parsed by runtime
async function getRequestBody(req: VercelRequest): Promise<any> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return new Promise((resolve) => {
    let rawData = '';
    req.on('data', (chunk) => {
      rawData += chunk;
    });
    req.on('end', () => {
      try {
        resolve(rawData ? JSON.parse(rawData) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => {
      resolve({});
    });
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const reqStart = Date.now();

  // 1. Accept only POST requests
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      error: {
        code: 'METHOD_NOT_ALLOWED',
        message: 'Only POST requests are accepted on /api/recognize-medicine.',
      },
    });
  }

  try {
    // 2. Parse request body
    const body = await getRequestBody(req);
    const { image, mimeType } = body || {};

    // 3. Validate image presence
    if (!image || typeof image !== 'string') {
      return res.status(400).json({
        success: false,
        error: {
          code: 'MISSING_IMAGE',
          message: 'Please provide a valid medicine image in base64 format.',
        },
      });
    }

    // 4. Validate and normalize MIME type
    const validMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml'];
    const normalizedMime = (mimeType || '').toLowerCase();
    const isDataUri = image.startsWith('data:image/');
    
    let finalMimeType = 'image/jpeg';
    if (validMimes.includes(normalizedMime)) {
      finalMimeType = normalizedMime === 'image/jpg' ? 'image/jpeg' : normalizedMime;
    } else if (isDataUri) {
      const match = image.match(/^data:(image\/[a-zA-Z+]+);base64,/);
      if (match && validMimes.includes(match[1])) {
        finalMimeType = match[1] === 'image/jpg' ? 'image/jpeg' : match[1];
      }
    }

    // 5. Clean base64 string
    const cleanBase64 = image.includes('base64,') ? image.split('base64,')[1] : image;

    // Check payload size (~12MB safety threshold)
    if (cleanBase64.length > 16 * 1024 * 1024) {
      return res.status(413).json({
        success: false,
        error: {
          code: 'IMAGE_TOO_LARGE',
          message: 'The uploaded image exceeds size limits. Please upload a smaller or compressed photo.',
        },
      });
    }

    // 6. Check GEMINI_API_KEY server-side environment variable
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.trim() === '' || apiKey === 'your_gemini_api_key_here' || apiKey === 'MY_GEMINI_API_KEY') {
      return res.status(503).json({
        success: false,
        error: {
          code: 'AI_CONFIGURATION_ERROR',
          message: 'AI service is not configured. Please ensure GEMINI_API_KEY is configured in Vercel settings.',
        },
      });
    }

    const validationTime = Date.now() - reqStart;

    // 7. Initialize Gemini AI SDK
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

    // 8. Explicit instruction separating image readability from medicine identification
    const prompt = `Analyze this medicine image thoroughly:

STEP 1: IMAGE READABILITY EVALUATION
- Determine if the packaging, foil blister strip, bottle label, box, or imprint code contains readable visual or textual information.
- If the image is heavily blurred, completely dark, or obstructed such that NO text can be read, set imageReadable=false and explain in "reason" (e.g. "Medicine label text is blurred or out of focus.").
- If the image is clear, in-focus, and legible (even if it's a loose tablet, an unlabelled container, or unknown brand), set imageReadable=true.

STEP 2: PHARMACEUTICAL IDENTIFICATION
- Read all visible text across the entire packaging: brand/trade name, generic active molecule, dosage strength (e.g. 500mg, 10mg/5ml), dosage form (Tablet, Capsule, Syrup, Cream, etc.), manufacturer, and packaging markings.
- If pharmaceutical identification is confirmed: set identified=true, confidence="high" or "medium", and fill in all medicine fields and visual evidence.
- If image is readable (imageReadable=true) BUT medicine cannot be safely confirmed (e.g., loose pill/tablet without packaging, blank container, barcode-only side, or non-medicinal item): set identified=false, imageReadable=true, and set "reason" explaining clearly why (e.g. "Loose pills cannot be safely identified from color and shape alone without original packaging or imprint code. Please upload the carton box or blister pack.").

STRICT SAFETY CONSTRAINTS:
- Never guess a medication solely from generic tablet color or shape.
- Do not provide medical diagnoses or alter prescribed dosages.
- Always set verificationRequired=true.`;

    // 9. Execute with strict server-side timeout race
    const aiStart = Date.now();

    const generatePromise = ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: finalMimeType === 'image/svg+xml' ? 'image/png' : finalMimeType,
              data: cleanBase64,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        systemInstruction: `You are MediScan AI, an expert pharmaceutical vision engine. Analyze medicine packaging images with precision. Distinguish between unreadable image quality (imageReadable=false) versus readable images where packaging/identification is missing (imageReadable=true, identified=false). Return structured JSON.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            identified: { type: Type.BOOLEAN, description: 'True if medicine is confirmed from visible text/markings' },
            imageReadable: { type: Type.BOOLEAN, description: 'True if the photo is sharp and text/markings are legible' },
            medicineName: { type: Type.STRING, description: 'Commercial brand name or primary label title' },
            genericName: { type: Type.STRING, description: 'Active pharmaceutical ingredient molecule name' },
            brandName: { type: Type.STRING, description: 'Manufacturer brand trade name' },
            strength: { type: Type.STRING, description: 'Dosage strength e.g. 500 mg' },
            dosageForm: { type: Type.STRING, description: 'Form e.g. Tablet, Capsule, Syrup' },
            manufacturer: { type: Type.STRING, description: 'Pharmaceutical manufacturer' },
            medicineCategory: { type: Type.STRING, description: 'Therapeutic drug category' },
            commonUses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Primary educational indications'
            },
            commonSideEffects: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Common side effects'
            },
            importantWarnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Key precautions and warnings'
            },
            storageInformation: { type: Type.STRING, description: 'Storage conditions' },
            prescriptionStatus: { type: Type.STRING, description: 'Prescription, OTC, or Unknown' },
            confidence: { type: Type.STRING, description: 'high, medium, or low' },
            evidence: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Visible evidence points from image'
            },
            verificationRequired: { type: Type.BOOLEAN, description: 'Always true' },
            disclaimer: { type: Type.STRING, description: 'Clinical safety disclaimer' },
            reason: { type: Type.STRING, description: 'Detailed reason if identification is inconclusive or image is unreadable' },
            message: { type: Type.STRING, description: 'User-facing summary message' },
          },
          required: [
            'identified',
            'imageReadable',
            'confidence',
            'commonUses',
            'commonSideEffects',
            'importantWarnings',
            'evidence',
            'verificationRequired',
            'disclaimer'
          ],
        },
      },
    });

    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('AI_SERVER_TIMEOUT')), SERVER_AI_TIMEOUT_MS);
    });

    const response: any = await Promise.race([generatePromise, timeoutPromise]);

    const aiDuration = Date.now() - aiStart;
    const totalTime = Date.now() - reqStart;

    console.log(
      `[MEDISCAN] Validation: ${validationTime}ms | Gemini (${modelName}): ${aiDuration}ms | Total: ${totalTime}ms`
    );

    const responseText = response.text?.trim() || '{}';
    let parsedData: any;
    try {
      parsedData = JSON.parse(responseText);
    } catch {
      // Safe fallback if JSON formatting error
      parsedData = {
        identified: false,
        imageReadable: true,
        confidence: 'low',
        commonUses: [],
        commonSideEffects: [],
        importantWarnings: [],
        evidence: [],
        verificationRequired: true,
        disclaimer: 'AI-generated information must be verified with a healthcare provider.',
        reason: 'Could not parse structured recognition from image.',
      };
    }

    // Ensure imageReadable exists (default to true if identified or if unspecified)
    if (typeof parsedData.imageReadable !== 'boolean') {
      parsedData.imageReadable = parsedData.identified ? true : true;
    }

    // Enforce safety constraints
    parsedData.verificationRequired = true;
    if (!parsedData.disclaimer) {
      parsedData.disclaimer =
        'AI-generated information is for educational awareness only. Always verify with your doctor or licensed pharmacist before taking any medicine.';
    }

    return res.status(200).json({
      success: true,
      data: parsedData,
    });
  } catch (error: any) {
    const errorMsg = error?.message || '';

    // Handle timeout error
    if (errorMsg === 'AI_SERVER_TIMEOUT' || errorMsg.includes('deadline')) {
      console.warn('[MEDISCAN] Server AI request timeout fired at', SERVER_AI_TIMEOUT_MS, 'ms');
      return res.status(504).json({
        success: false,
        error: {
          code: 'AI_TIMEOUT',
          message: 'Medicine recognition timed out. Please try again.',
        },
      });
    }

    console.error('Medicine recognition API error:', errorMsg);

    if (errorMsg.includes('API_KEY') || errorMsg.includes('API key')) {
      return res.status(503).json({
        success: false,
        error: {
          code: 'AI_KEY_INVALID',
          message: 'The configured GEMINI_API_KEY is invalid or unauthorized.',
        },
      });
    }

    if (errorMsg.includes('quota') || errorMsg.includes('429') || errorMsg.includes('RESOURCE_EXHAUSTED')) {
      return res.status(503).json({
        success: false,
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'The AI service is temporarily busy. Please wait a few seconds and try again.',
        },
      });
    }

    return res.status(500).json({
      success: false,
      error: {
        code: 'API_ERROR',
        message: 'Unable to complete medicine recognition. Please try again.',
      },
    });
  }
}
