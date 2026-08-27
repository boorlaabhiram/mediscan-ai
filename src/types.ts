export type ConfidenceLevel = 'high' | 'medium' | 'low';
export type PrescriptionStatus = 'Prescription' | 'OTC' | 'Unknown';

export interface MedicineRecognitionResult {
  identified: boolean;
  imageReadable: boolean;
  medicineName: string | null;
  genericName: string | null;
  brandName: string | null;
  strength: string | null;
  dosageForm: string | null;
  manufacturer: string | null;
  medicineCategory: string | null;
  commonUses: string[];
  generalInformation?: string;
  commonSideEffects: string[];
  importantWarnings: string[];
  storageInformation?: string;
  prescriptionStatus?: PrescriptionStatus;
  confidence: ConfidenceLevel;
  evidence: string[];
  verificationRequired: boolean;
  disclaimer: string;
  reason?: string | null;
  message?: string;
  suggestion?: string;
  activeIngredients?: string[];
  dosageGuidanceNote?: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    suggestion?: string;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface SampleMedicine {
  id: string;
  name: string;
  description: string;
  category: string;
  imageDataUrl: string;
  type: 'box' | 'strip' | 'bottle' | 'unclear';
}
