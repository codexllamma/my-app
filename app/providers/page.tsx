'use client';

import { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ProviderTable } from '@/components/providers/provider-table';
import { ProviderDetails } from '@/components/providers/provider-details';
import { generateMockProviders } from '@/lib/mock-data';
import { Provider } from '@/types/provider';

export default function ProvidersPage() {
  const [providers] = useState(() => generateMockProviders(50));
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesSearch =
        provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.npiNumber.includes(searchQuery) ||
        provider.specialty.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || provider.validationStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [providers, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: providers.length,
      verified: providers.filter((p) => p.validationStatus === 'verified').length,
      flagged: providers.filter((p) => p.validationStatus === 'flagged').length,
      incomplete: providers.filter((p) => p.validationStatus === 'incomplete').length
    };
  }, [providers]);

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Provider Directory</h1>
            <p className="mt-1 text-sm text-slate-600">
              Comprehensive validated provider database
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-600">Total Providers</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.total}</p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs font-medium text-emerald-700">Verified</p>
            <p className="mt-1 text-2xl font-semibold text-emerald-700">{stats.verified}</p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs font-medium text-amber-700">Incomplete</p>
            <p className="mt-1 text-2xl font-semibold text-amber-700">{stats.incomplete}</p>
          </div>
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-4">
            <p className="text-xs font-medium text-rose-700">Flagged</p>
            <p className="mt-1 text-2xl font-semibold text-rose-700">{stats.flagged}</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search by name, NPI, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="incomplete">Incomplete</SelectItem>
              <SelectItem value="flagged">Flagged</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <ProviderTable providers={filteredProviders} onRowClick={setSelectedProvider} />

        <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3">
          <p className="text-sm text-slate-600">
            Showing <span className="font-medium text-slate-900">{filteredProviders.length}</span> of{' '}
            <span className="font-medium text-slate-900">{providers.length}</span> providers
          </p>
        </div>
      </div>

      {selectedProvider && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/20"
            onClick={() => setSelectedProvider(null)}
          />
          <ProviderDetails
            provider={selectedProvider}
            onClose={() => setSelectedProvider(null)}
          />
        </>
      )}
    </>
  );
}
