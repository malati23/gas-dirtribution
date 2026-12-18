import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload, CheckCircle2, Building2, Truck, Store } from 'lucide-react';
import { erpService } from '../../services/erpService';

const ROLE_CONFIG = {
  distributor: {
    title: 'Distributor Registration',
    subtitle: 'Register a Government or Private Gas Distribution entity',
    icon: Building2,
    feeLabel: 'Configurable Distributor Registration Fee (Placeholder)',
  },
  cnf: {
    title: 'C&F Agent Registration',
    subtitle: 'Register as a Carrying & Forwarding Agent linked to a Distributor',
    icon: Truck,
    feeLabel: 'Configurable C&F Agent Registration Fee (Placeholder)',
  },
  dealer: {
    title: 'Dealer Registration',
    subtitle: 'Register a retail or commercial gas dealership',
    icon: Store,
    feeLabel: 'Configurable Dealer Registration Fee (Placeholder)',
  },
};

export default function RegisterPage({ type = 'distributor' }) {
  const navigate = useNavigate();
  const cfg = ROLE_CONFIG[type] || ROLE_CONFIG.distributor;
  const Icon = cfg.icon;

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    distributorType: 'Government',
    distributorCode: 'DIST-MH-01',
    state: 'Maharashtra',
    city: '',
    address: '',
    gstNumber: '',
    documentName: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === 'distributor') {
      erpService.addDistributor({
        name: form.businessName,
        type: form.distributorType,
        state: form.state,
        city: form.city,
        contactPerson: form.contactPerson,
        phone: form.phone,
        email: form.email,
        registrationFeeStatus: 'Pending',
        status: 'Pending',
        cnfCount: 0,
        dealerCount: 0,
        joinedDate: new Date().toISOString().slice(0, 10),
      });
    } else if (type === 'cnf') {
      erpService.addCnfAgent({
        name: form.businessName,
        distributorId: form.distributorCode,
        distributorName: 'Linked Distributor',
        state: form.state,
        city: form.city,
        contactPerson: form.contactPerson,
        phone: form.phone,
        dealerCount: 0,
        status: 'Pending',
      });
    } else {
      erpService.addDealer({
        name: form.businessName,
        distributorId: form.distributorCode,
        cnfId: 'CNF-MH-104',
        state: form.state,
        city: form.city,
        contactPerson: form.contactPerson,
        phone: form.phone,
        creditLimit: 250000,
        status: 'Pending',
      });
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-[#0B1F3A]">Registration Submitted</h2>
          <p className="text-sm text-slate-600 mt-2">
            Your {cfg.title.toLowerCase()} for <strong>{form.businessName}</strong> has been submitted for verification and approval.
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => navigate('/verify-otp')}
              className="w-full py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
            >
              Proceed to OTP Verification
            </button>
            <Link to="/login" className="text-xs text-slate-500 hover:text-[#0B1F3A] py-2">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <div className="flex items-center gap-3 mb-6 pb-5 border-b border-slate-200">
          <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center">
            <Icon className="w-5 h-5 text-blue-300" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0B1F3A]">{cfg.title}</h1>
            <p className="text-xs text-slate-500">{cfg.subtitle}</p>
          </div>
        </div>

        {/* Role Switch Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Link
            to="/register/distributor"
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              type === 'distributor' ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Distributor
          </Link>
          <Link
            to="/register/cnf"
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              type === 'cnf' ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            C&amp;F Agent
          </Link>
          <Link
            to="/register/dealer"
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              type === 'dealer' ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Dealer
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Business / Agency Name</label>
              <input
                required
                type="text"
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                placeholder="e.g., Horizon Gas Agencies"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Person</label>
              <input
                required
                type="text"
                value={form.contactPerson}
                onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                placeholder="Full Name"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Business Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="ops@company.com"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98000 00000"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            {type === 'distributor' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Distributor Category</label>
                <select
                  value={form.distributorType}
                  onChange={(e) => setForm({ ...form, distributorType: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                >
                  <option value="Government">Government Gas Distributor</option>
                  <option value="Private">Private Gas Distributor</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Linked Distributor Code</label>
                <input
                  required
                  type="text"
                  value={form.distributorCode}
                  onChange={(e) => setForm({ ...form, distributorCode: e.target.value })}
                  placeholder="DIST-MH-01"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">GSTIN / Tax ID</label>
              <input
                required
                type="text"
                value={form.gstNumber}
                onChange={(e) => setForm({ ...form, gstNumber: e.target.value })}
                placeholder="27AAACB1234F1Z5"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">State</label>
              <input
                required
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
              <input
                required
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Mumbai"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Registered Business Address</label>
            <textarea
              required
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Full depot / office address"
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">KYC &amp; License Document Upload</label>
            <label className="flex items-center justify-center gap-2 px-4 py-4 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 text-xs text-slate-600">
              <Upload className="w-4 h-4 text-blue-700" />
              <span>{form.documentName || 'Upload Business License / GST Certificate (PDF, JPG)'}</span>
              <input
                type="file"
                className="hidden"
                onChange={(e) => setForm({ ...form, documentName: e.target.files?.[0]?.name || '' })}
              />
            </label>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-900">
            <p className="font-semibold">{cfg.feeLabel}</p>
            <p className="mt-1 text-blue-700">
              Registration fee is payable upon Super Admin / Distributor verification.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#132D54] text-white font-semibold text-sm transition-colors"
          >
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
}
