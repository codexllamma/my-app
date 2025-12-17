'use client';

import { Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure system parameters and validation thresholds
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">Validation Settings</h2>
            <p className="mt-1 text-xs text-slate-600">
              Configure AI agent validation parameters
            </p>

            <div className="mt-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-slate-700">
                    Confidence Threshold
                  </Label>
                  <span className="text-sm font-semibold text-blue-600">85%</span>
                </div>
                <Slider defaultValue={[85]} max={100} step={1} />
                <p className="text-xs text-slate-500">
                  Minimum confidence score required for automatic approval
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-slate-700">Fraud Alert Sensitivity</Label>
                  <span className="text-sm font-semibold text-blue-600">Medium</span>
                </div>
                <Slider defaultValue={[50]} max={100} step={1} />
                <p className="text-xs text-slate-500">
                  Sensitivity level for fraud detection algorithms
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Auto-validation</Label>
                  <p className="text-xs text-slate-500">
                    Automatically approve high-confidence records
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Email Notifications</Label>
                  <p className="text-xs text-slate-500">
                    Receive alerts for fraud flags and errors
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">External API Configuration</h2>
            <p className="mt-1 text-xs text-slate-600">
              Manage external data source integrations
            </p>

            <div className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700">NPI Registry API</Label>
                <div className="flex items-center gap-2">
                  <Input type="text" placeholder="API Endpoint" defaultValue="https://npiregistry.cms.hhs.gov" />
                  <div className="flex h-10 items-center justify-center rounded-md bg-emerald-50 px-3">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700">Google Maps API</Label>
                <div className="flex items-center gap-2">
                  <Input type="password" placeholder="API Key" defaultValue="••••••••••••••••" />
                  <div className="flex h-10 items-center justify-center rounded-md bg-emerald-50 px-3">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-md bg-slate-50 p-3">
                <div>
                  <p className="text-xs font-medium text-slate-700">Rate Limiting</p>
                  <p className="text-xs text-slate-500">Current usage: 1,234 / 10,000 requests</p>
                </div>
                <span className="text-xs font-semibold text-emerald-600">12.3%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">System Information</h2>
            <p className="mt-1 text-xs text-slate-600">
              Platform version and deployment details
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Version</span>
                <span className="text-sm font-semibold text-slate-900">2.4.1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Environment</span>
                <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                  Production
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Last Updated</span>
                <span className="text-sm font-semibold text-slate-900">Dec 2, 2025</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Database Size</span>
                <span className="text-sm font-semibold text-slate-900">2.4 GB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Active Users</span>
                <span className="text-sm font-semibold text-slate-900">12</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">Data Management</h2>
            <p className="mt-1 text-xs text-slate-600">
              Backup and retention policies
            </p>

            <div className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-slate-700">Data Retention Period</Label>
                <Input type="number" defaultValue="365" />
                <p className="text-xs text-slate-500">Number of days to retain audit logs</p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Automatic Backups</Label>
                  <p className="text-xs text-slate-500">
                    Daily database backups at 2:00 AM
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="rounded-md bg-blue-50 p-3">
                <p className="text-xs font-medium text-blue-900">Last Backup</p>
                <p className="mt-1 text-xs text-blue-700">
                  December 2, 2025 at 2:14 AM (Success)
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-rose-200 bg-rose-50 p-6">
            <h2 className="text-sm font-semibold text-rose-900">Danger Zone</h2>
            <p className="mt-1 text-xs text-rose-700">
              Irreversible actions that affect system data
            </p>

            <div className="mt-6 space-y-3">
              <Button variant="outline" className="w-full justify-start border-rose-300 text-rose-700 hover:bg-rose-100">
                Clear All Cache
              </Button>
              <Button variant="outline" className="w-full justify-start border-rose-300 text-rose-700 hover:bg-rose-100">
                Reset Validation History
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 rounded-lg border border-slate-200 bg-white p-4">
        <Button variant="outline">Cancel</Button>
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
