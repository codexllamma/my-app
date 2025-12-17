export type ValidationStatus = 'verified' | 'flagged' | 'incomplete';
export type DataSource = 'scraped' | 'pdf' | 'manual';

export interface Provider {
  id: string;
  name: string;
  npiNumber: string;
  specialty: string;
  source: DataSource;
  validationStatus: ValidationStatus;
  confidenceScore: number;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  email?: string;
  discrepancies?: Discrepancy[];
  lastValidated: string;
}

export interface Discrepancy {
  field: string;
  sourceValue: string;
  validatedValue: string;
  severity: 'high' | 'medium' | 'low';
}

export interface ValidationMetrics {
  validationAccuracy: number;
  costSavings: number;
  activeProviders: number;
  fraudFlags: number;
}

export interface ProcessingStats {
  manualProcessing: number;
  aiProcessing: number;
}

export interface DataQuality {
  valid: number;
  inconsistent: number;
  fraud: number;
}
