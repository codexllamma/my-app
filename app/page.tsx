'use client';

import { Target, DollarSign, Users, AlertTriangle } from 'lucide-react';
import { KPICard } from '@/components/dashboard/kpi-card';
import { BarChart } from '@/components/dashboard/bar-chart';
import { DonutChart } from '@/components/dashboard/donut-chart';
import { getMockMetrics, getProcessingStats, getDataQuality } from '@/lib/mock-data';

export default function Dashboard() {
  const metrics = getMockMetrics();
  const processingStats = getProcessingStats();
  const dataQuality = getDataQuality();

  const chartData = [
    { label: 'Manual Processing', value: processingStats.manualProcessing },
    { label: 'AI Processing', value: processingStats.aiProcessing }
  ];

  const qualityData = [
    { label: 'Verified', value: dataQuality.valid, color: '#059669' },
    { label: 'Inconsistent', value: dataQuality.inconsistent, color: '#f59e0b' },
    { label: 'Fraud Flagged', value: dataQuality.fraud, color: '#dc2626' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Analytics Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">
          Real-time monitoring of provider validation operations
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Validation Accuracy"
          value={`${metrics.validationAccuracy}%`}
          subtitle="Target: 95%"
          icon={Target}
          variant="success"
          trend={{ value: 2.3, isPositive: true }}
        />
        <KPICard
          title="Cost Savings"
          value={`${metrics.costSavings}%`}
          subtitle="vs. manual processing"
          icon={DollarSign}
          variant="success"
          trend={{ value: 5.1, isPositive: true }}
        />
        <KPICard
          title="Active Providers"
          value={metrics.activeProviders.toLocaleString()}
          subtitle="In directory"
          icon={Users}
          variant="default"
        />
        <KPICard
          title="Fraud Flags"
          value={metrics.fraudFlags}
          subtitle="Requiring review"
          icon={AlertTriangle}
          variant="danger"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BarChart data={chartData} />
        <DonutChart data={qualityData} />
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h3 className="text-sm font-semibold text-slate-900">Recent Activity</h3>
        <div className="mt-4 space-y-3">
          {[
            {
              action: 'Batch validation completed',
              detail: '127 providers validated',
              time: '2 minutes ago',
              status: 'success'
            },
            {
              action: 'Fraud alert triggered',
              detail: 'NPI mismatch detected',
              time: '15 minutes ago',
              status: 'warning'
            },
            {
              action: 'External API sync',
              detail: 'NPI Registry updated',
              time: '1 hour ago',
              status: 'info'
            },
            {
              action: 'New providers uploaded',
              detail: '43 records from PDF',
              time: '2 hours ago',
              status: 'info'
            }
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-start gap-4 border-l-2 border-slate-200 pl-4 py-2"
            >
              <div
                className={`mt-1 h-2 w-2 rounded-full ${
                  activity.status === 'success'
                    ? 'bg-emerald-500'
                    : activity.status === 'warning'
                    ? 'bg-amber-500'
                    : 'bg-blue-500'
                }`}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                <p className="text-xs text-slate-600">{activity.detail}</p>
              </div>
              <span className="text-xs text-slate-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
