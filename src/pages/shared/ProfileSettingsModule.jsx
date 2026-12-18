import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProfileSettingsModule({ mode = 'profile' }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0B1F3A]">{mode === 'settings' ? 'Portal Settings' : 'My Profile'}</h2>
        <p className="text-xs text-slate-500">Manage your account information and preferences</p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
            <input defaultValue={user?.name} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Email</label>
            <input defaultValue={user?.email} disabled className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50" />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Organization</label>
            <input defaultValue={user?.organization} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Role</label>
            <input defaultValue={user?.roleLabel} disabled className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Changes saved
            </span>
          ) : (
            <span />
          )}
          <button type="submit" className="px-5 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold hover:bg-[#132D54]">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
