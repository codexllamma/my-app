'use client';

import { Bell, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface HeaderProps {
  breadcrumbs?: { label: string; href?: string }[];
}

export function Header({ breadcrumbs = [{ label: 'Dashboard' }] }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-2">
        {breadcrumbs.map((crumb, index) => (
          <div key={index} className="flex items-center gap-2">
            {index > 0 && <ChevronRight className="h-4 w-4 text-slate-400" />}
            <span
              className={
                index === breadcrumbs.length - 1
                  ? 'text-sm font-medium text-slate-900'
                  : 'text-sm text-slate-600'
              }
            >
              {crumb.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-md p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-600"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900">Dr. Admin User</p>
            <p className="text-xs text-slate-500">System Administrator</p>
          </div>
          <Avatar>
            <AvatarFallback className="bg-blue-600 text-white text-sm">AU</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
