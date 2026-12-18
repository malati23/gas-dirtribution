import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function OtpVerificationPage() {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/reset-password');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center">
        <ShieldCheck className="w-10 h-10 text-blue-700 mx-auto mb-3" />
        <h1 className="text-xl font-bold text-[#0B1F3A]">OTP Verification</h1>
        <p className="text-sm text-slate-500 mt-1">Enter the 6-digit verification code sent to your email/phone.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            required
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="000000"
            className="w-full text-center tracking-[0.5em] text-lg font-bold px-4 py-3 rounded-lg border border-slate-300"
          />
          <button type="submit" className="w-full py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold">
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}
