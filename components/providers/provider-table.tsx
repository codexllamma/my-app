'use client';

import { Provider } from '@/types/provider';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ProviderTableProps {
  providers: Provider[];
  onRowClick: (provider: Provider) => void;
}

export function ProviderTable({ providers, onRowClick }: ProviderTableProps) {
  const getStatusBadge = (status: Provider['validationStatus']) => {
    const variants = {
      verified: { label: 'Verified', variant: 'default' as const, className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
      flagged: { label: 'Flagged', variant: 'destructive' as const, className: 'bg-rose-100 text-rose-700 border-rose-200' },
      incomplete: { label: 'Incomplete', variant: 'secondary' as const, className: 'bg-amber-100 text-amber-700 border-amber-200' }
    };
    const config = variants[status];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getSourceBadge = (source: Provider['source']) => {
    const labels = {
      scraped: 'Scraped',
      pdf: 'PDF',
      manual: 'Manual'
    };
    return (
      <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
        {labels[source]}
      </span>
    );
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                Provider Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                NPI Number
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                Specialty
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                Source
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">
                Confidence
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {providers.map((provider) => (
              <tr
                key={provider.id}
                onClick={() => onRowClick(provider)}
                className="cursor-pointer transition-colors hover:bg-slate-50"
              >
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-slate-900">{provider.name}</p>
                  <p className="text-xs text-slate-500">
                    {provider.city}, {provider.state}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono text-sm text-slate-700">{provider.npiNumber}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-slate-700">{provider.specialty}</span>
                </td>
                <td className="px-4 py-3">{getSourceBadge(provider.source)}</td>
                <td className="px-4 py-3">{getStatusBadge(provider.validationStatus)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 rounded-full bg-slate-200">
                      <div
                        className={cn(
                          'h-2 rounded-full transition-all',
                          provider.confidenceScore >= 90
                            ? 'bg-emerald-600'
                            : provider.confidenceScore >= 70
                            ? 'bg-amber-500'
                            : 'bg-rose-600'
                        )}
                        style={{ width: `${provider.confidenceScore}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-700">
                      {provider.confidenceScore}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
