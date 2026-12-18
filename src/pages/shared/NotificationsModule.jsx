import React, { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { erpService } from '../../services/erpService';

export default function NotificationsModule() {
  const [items, setItems] = useState(() => erpService.getNotifications());

  const markAll = () => {
    setItems(erpService.markAllNotificationsRead());
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#0B1F3A]">Notifications</h2>
          <p className="text-xs text-slate-500">System alerts, approval requests, and stock updates</p>
        </div>
        <button
          type="button"
          onClick={markAll}
          className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 hover:bg-slate-50"
        >
          <CheckCheck className="w-4 h-4 text-blue-700" /> Mark All Read
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 shadow-sm">
        {items.map((n) => (
          <div key={n.id} className={`p-4 flex items-start gap-3 ${!n.read ? 'bg-blue-50/40' : ''}`}>
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#0B1F3A]">{n.title}</p>
                <span className="text-[11px] text-slate-400">{n.time}</span>
              </div>
              <p className="text-xs text-slate-600 mt-1">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
