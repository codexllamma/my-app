'use client';

import { Provider } from '@/types/provider';
import { X, MapPin, Phone, Mail, FileText, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ProviderDetailsProps {
  provider: Provider;
  onClose: () => void;
}

export function ProviderDetails({ provider, onClose }: ProviderDetailsProps) {
  return (
    <div className="fixed inset-y-0 right-0 z-50 w-[480px] overflow-y-auto border-l border-slate-200 bg-white shadow-xl">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-900">Provider Details</h2>
        <button
          onClick={onClose}
          className="rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{provider.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{provider.specialty}</p>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            className={cn(
              provider.validationStatus === 'verified'
                ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                : provider.validationStatus === 'flagged'
                ? 'bg-rose-100 text-rose-700 border-rose-200'
                : 'bg-amber-100 text-amber-700 border-amber-200'
            )}
          >
            {provider.validationStatus.toUpperCase()}
          </Badge>
          <div className="flex items-center gap-2 rounded-md bg-slate-50 px-3 py-1">
            <span className="text-xs font-medium text-slate-700">Confidence:</span>
            <span
              className={cn(
                'text-xs font-semibold',
                provider.confidenceScore >= 90
                  ? 'text-emerald-600'
                  : provider.confidenceScore >= 70
                  ? 'text-amber-600'
                  : 'text-rose-600'
              )}
            >
              {provider.confidenceScore}%
            </span>
          </div>
        </div>

        <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h4 className="text-sm font-semibold text-slate-900">Contact Information</h4>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-slate-500" />
              <div className="flex-1">
                <p className="text-xs font-medium text-slate-700">Address</p>
                <p className="mt-0.5 text-sm text-slate-600">
                  {provider.address}
                  <br />
                  {provider.city}, {provider.state} {provider.zip}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-slate-500" />
              <div className="flex-1">
                <p className="text-xs font-medium text-slate-700">Phone</p>
                <p className="mt-0.5 text-sm text-slate-600">{provider.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-slate-500" />
              <div className="flex-1">
                <p className="text-xs font-medium text-slate-700">Email</p>
                <p className="mt-0.5 text-sm text-slate-600">{provider.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-4 w-4 text-slate-500" />
              <div className="flex-1">
                <p className="text-xs font-medium text-slate-700">NPI Number</p>
                <p className="mt-0.5 font-mono text-sm text-slate-600">{provider.npiNumber}</p>
              </div>
            </div>
          </div>
        </div>

        {provider.discrepancies && provider.discrepancies.length > 0 && (
          <div className="space-y-4 rounded-lg border border-rose-200 bg-rose-50 p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-rose-600" />
              <h4 className="text-sm font-semibold text-rose-900">Discrepancies Detected</h4>
            </div>

            <div className="space-y-3">
              {provider.discrepancies.map((discrepancy, index) => (
                <div key={index} className="rounded-md bg-white p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-900">{discrepancy.field}</p>
                    <Badge
                      variant={discrepancy.severity === 'high' ? 'destructive' : 'secondary'}
                      className="text-xs"
                    >
                      {discrepancy.severity}
                    </Badge>
                  </div>
                  <div className="mt-2 space-y-1">
                    <div>
                      <p className="text-xs text-slate-600">Source Value:</p>
                      <p className="text-sm font-medium text-slate-900">{discrepancy.sourceValue}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Validated Value:</p>
                      <p className="text-sm font-medium text-slate-900">
                        {discrepancy.validatedValue}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h4 className="text-sm font-semibold text-slate-900">Metadata</h4>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-slate-600">Data Source</p>
              <p className="mt-0.5 font-medium text-slate-900">{provider.source.toUpperCase()}</p>
            </div>
            <div>
              <p className="text-slate-600">Last Validated</p>
              <p className="mt-0.5 font-medium text-slate-900">
                {new Date(provider.lastValidated).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
