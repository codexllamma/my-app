'use client';

import { useState } from 'react';
import { Play, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UploadZone } from '@/components/validation/upload-zone';
import { ProgressStepper, Step } from '@/components/validation/progress-stepper';

const validationSteps: Step[] = [
  {
    label: 'OCR Extraction',
    description: 'Extracting text from PDF documents using PaddleOCR'
  },
  {
    label: 'Data Normalization',
    description: 'Standardizing provider information and field formats'
  },
  {
    label: 'External Validation',
    description: 'Verifying against NPI Registry and Google Maps API'
  },
  {
    label: 'Confidence Scoring',
    description: 'Calculating validation confidence and flagging discrepancies'
  }
];

export default function ValidatePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isValidating, setIsValidating] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [validationComplete, setValidationComplete] = useState(false);
  const [results, setResults] = useState<{
    processed: number;
    verified: number;
    flagged: number;
  } | null>(null);

  const startValidation = () => {
    setIsValidating(true);
    setCurrentStep(0);
    setValidationComplete(false);

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < validationSteps.length) {
        setCurrentStep(step);
      } else {
        clearInterval(interval);
        setIsValidating(false);
        setValidationComplete(true);
        setResults({
          processed: 127,
          verified: 114,
          flagged: 13
        });
      }
    }, 2000);
  };

  const resetValidation = () => {
    setFiles([]);
    setIsValidating(false);
    setCurrentStep(-1);
    setValidationComplete(false);
    setResults(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Upload & Validate</h1>
        <p className="mt-1 text-sm text-slate-600">
          Upload provider data files for automated AI validation
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">File Upload</h2>
            <p className="mt-1 text-xs text-slate-600">
              Select PDF or CSV files containing provider information
            </p>

            <div className="mt-4">
              <UploadZone onFilesSelected={setFiles} />
            </div>

            <div className="mt-6 flex gap-3">
              <Button
                onClick={startValidation}
                disabled={files.length === 0 || isValidating}
                className="flex-1"
              >
                <Play className="mr-2 h-4 w-4" />
                Initialize AI Agents
              </Button>
              {validationComplete && (
                <Button onClick={resetValidation} variant="outline">
                  Reset
                </Button>
              )}
            </div>
          </div>

          {validationComplete && results && (
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                <h2 className="text-sm font-semibold text-slate-900">Validation Complete</h2>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="rounded-md bg-slate-50 p-4">
                  <p className="text-xs text-slate-600">Processed</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">{results.processed}</p>
                </div>
                <div className="rounded-md bg-emerald-50 p-4">
                  <p className="text-xs text-emerald-700">Verified</p>
                  <p className="mt-1 text-2xl font-semibold text-emerald-700">{results.verified}</p>
                </div>
                <div className="rounded-md bg-rose-50 p-4">
                  <p className="text-xs text-rose-700">Flagged</p>
                  <p className="mt-1 text-2xl font-semibold text-rose-700">{results.flagged}</p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-md bg-blue-50 p-3">
                <AlertCircle className="mt-0.5 h-4 w-4 text-blue-600" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-blue-900">Next Steps</p>
                  <p className="mt-1 text-xs text-blue-700">
                    Review flagged providers in the Provider Directory for manual verification
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-900">Validation Pipeline</h2>
          <p className="mt-1 text-xs text-slate-600">
            Multi-agent AI workflow for comprehensive validation
          </p>

          <div className="mt-6">
            {currentStep >= 0 ? (
              <ProgressStepper steps={validationSteps} currentStep={currentStep} />
            ) : (
              <div className="space-y-4">
                {validationSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                      <span className="text-sm font-medium text-slate-500">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-700">{step.label}</p>
                      <p className="mt-1 text-xs text-slate-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
