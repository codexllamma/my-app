'use client';

import { useState } from 'react';
import { FileText, Download, Filter, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  status: 'success' | 'warning' | 'error';
}

const mockAuditLogs: AuditLog[] = [
  {
    id: 'log-001',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    action: 'Batch Validation Completed',
    user: 'System',
    details: 'Validated 127 provider records with 96.8% accuracy',
    status: 'success'
  },
  {
    id: 'log-002',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    action: 'Fraud Alert Generated',
    user: 'AI Agent',
    details: 'NPI mismatch detected for Dr. Robert Johnson',
    status: 'warning'
  },
  {
    id: 'log-003',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    action: 'Manual Review Completed',
    user: 'Dr. Admin User',
    details: 'Approved provider Dr. Sarah Williams after verification',
    status: 'success'
  },
  {
    id: 'log-004',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    action: 'External API Sync',
    user: 'System',
    details: 'Synchronized with NPI Registry - 1,247 records updated',
    status: 'success'
  },
  {
    id: 'log-005',
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    action: 'Validation Error',
    user: 'AI Agent',
    details: 'Failed to validate 3 records due to missing NPI numbers',
    status: 'error'
  },
  {
    id: 'log-006',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    action: 'Data Import',
    user: 'Dr. Admin User',
    details: 'Uploaded provider_data_2024.pdf containing 43 records',
    status: 'success'
  },
  {
    id: 'log-007',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    action: 'System Configuration Update',
    user: 'Dr. Admin User',
    details: 'Updated confidence threshold to 85%',
    status: 'success'
  },
  {
    id: 'log-008',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    action: 'API Rate Limit Warning',
    user: 'System',
    details: 'Approaching Google Maps API rate limit (87% usage)',
    status: 'warning'
  }
];

export default function AuditPage() {
  const [filter, setFilter] = useState<string>('all');

  const filteredLogs = mockAuditLogs.filter(
    (log) => filter === 'all' || log.status === filter
  );

  const getStatusIcon = (status: AuditLog['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-emerald-600" />;
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-amber-600" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-rose-600" />;
    }
  };

  const getStatusBadge = (status: AuditLog['status']) => {
    const config = {
      success: { label: 'Success', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
      warning: { label: 'Warning', className: 'bg-amber-100 text-amber-700 border-amber-200' },
      error: { label: 'Error', className: 'bg-rose-100 text-rose-700 border-rose-200' }
    };
    return <Badge className={config[status].className}>{config[status].label}</Badge>;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    return `${days} days ago`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Audit Logs</h1>
          <p className="mt-1 text-sm text-slate-600">
            Comprehensive system activity and validation history
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Logs
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-600">Total Events</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">{mockAuditLogs.length}</p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-xs font-medium text-emerald-700">Successful</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-700">
            {mockAuditLogs.filter((log) => log.status === 'success').length}
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs font-medium text-amber-700">Warnings</p>
          <p className="mt-1 text-2xl font-semibold text-amber-700">
            {mockAuditLogs.filter((log) => log.status === 'warning').length}
          </p>
        </div>
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4">
          <p className="text-xs font-medium text-rose-700">Errors</p>
          <p className="mt-1 text-2xl font-semibold text-rose-700">
            {mockAuditLogs.filter((log) => log.status === 'error').length}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            <SelectItem value="success">Success</SelectItem>
            <SelectItem value="warning">Warnings</SelectItem>
            <SelectItem value="error">Errors</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="rounded-lg border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                {getStatusIcon(log.status)}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">{log.action}</h3>
                    {getStatusBadge(log.status)}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{log.details}</p>
                  <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      {log.user}
                    </span>
                    <span>{formatTimestamp(log.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
