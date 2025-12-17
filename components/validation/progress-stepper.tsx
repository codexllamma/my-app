'use client';

import { Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Step {
  label: string;
  description: string;
}

interface ProgressStepperProps {
  steps: Step[];
  currentStep: number;
}

export function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isPending = index > currentStep;

        return (
          <div key={index} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full transition-all',
                  isCompleted && 'bg-emerald-600',
                  isCurrent && 'bg-blue-600',
                  isPending && 'bg-slate-200'
                )}
              >
                {isCompleted && <Check className="h-5 w-5 text-white" />}
                {isCurrent && <Loader2 className="h-5 w-5 animate-spin text-white" />}
                {isPending && <span className="text-sm font-medium text-slate-500">{index + 1}</span>}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'h-12 w-0.5 transition-colors',
                    index < currentStep ? 'bg-emerald-600' : 'bg-slate-200'
                  )}
                />
              )}
            </div>

            <div className="flex-1 pb-8">
              <p
                className={cn(
                  'text-sm font-semibold',
                  isCompleted && 'text-emerald-700',
                  isCurrent && 'text-blue-700',
                  isPending && 'text-slate-500'
                )}
              >
                {step.label}
              </p>
              <p className="mt-1 text-xs text-slate-600">{step.description}</p>
              {isCurrent && (
                <div className="mt-2">
                  <div className="h-1.5 w-full rounded-full bg-slate-200">
                    <div className="h-1.5 w-2/3 animate-pulse rounded-full bg-blue-600" />
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
