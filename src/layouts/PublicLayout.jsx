import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Flame, Menu, X, ArrowRight, Phone, Mail, MapPin, Send } from 'lucide-react';

function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.615 4.648 1.783 6.672L2.56 29.44l6.942-1.82a13.28 13.28 0 0 0 6.502 1.703h.005c7.362 0 13.335-5.973 13.335-13.336 0-3.562-1.387-6.912-3.905-9.43a13.25 13.25 0 0 0-9.435-3.89zm0 24.415h-.004a11.06 11.06 0 0 1-5.64-1.544l-.405-.24-4.12 1.08 1.1-4.017-.263-.418a11.04 11.04 0 0 1-1.693-5.939c0-6.112 4.972-11.084 11.086-11.084 2.96 0 5.743 1.154 7.835 3.248a11.01 11.01 0 0 1 3.243 7.838c0 6.113-4.973 11.084-11.089 11.084zm6.08-8.302c-.333-.167-1.97-.972-2.275-1.083-.305-.11-.528-.167-.75.167-.222.333-.86 1.083-1.055 1.305-.194.222-.388.25-.721.083-.333-.167-1.406-.518-2.678-1.653-.99-.883-1.658-1.973-1.852-2.306-.194-.333-.02-.513.146-.679.15-.15.333-.389.5-.583.166-.194.222-.333.333-.555.111-.222.055-.416-.028-.583-.083-.167-.75-1.806-1.027-2.472-.27-.65-.545-.562-.75-.572l-.638-.011c-.222 0-.583.083-.888.416-.305.333-1.166 1.139-1.166 2.778 0 1.639 1.194 3.222 1.36 3.444.167.222 2.35 3.588 5.693 5.032.795.343 1.416.548 1.9.701.798.254 1.525.218 2.1.132.64-.096 1.97-.805 2.248-1.583.277-.778.277-1.444.194-1.583-.083-.139-.305-.222-.638-.389z" />
    </svg>
  );
}

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact Us', to: '/contact' },
];

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Utility Bar (HP-style Deep Blue) */}
      <div className="bg-[#002B5C] text-white text-xs py-2 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-5 text-slate-200">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#D71920]" /> +91 (000) 000-0000
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#D71920]" /> enterprise@gasflow-erp.example
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/register/distributor" className="hover:text-white text-slate-200 transition-colors">
              Become a Distributor
            </Link>
            <span className="text-slate-500">|</span>
            <Link to="/login" className="font-semibold text-white hover:text-red-300 transition-colors">
              Partner Portal Login
            </Link>
          </div>
        </div>
      </div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b-2 border-[#D71920] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#002B5C] flex items-center justify-center text-white shadow-sm">
              <Flame className="w-5 h-5 text-[#D71920]" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#002B5C]">GasFlow</span>
              <span className="ml-1.5 text-[11px] font-bold uppercase tracking-wider text-white bg-[#D71920] px-1.5 py-0.5 rounded">
                ERP
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'text-[#D71920] border-[#D71920]'
                      : 'text-[#002B5C] border-transparent hover:text-[#D71920]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Auth Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-[#002B5C] border border-[#002B5C]/25 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register/distributor"
              className="px-4 py-2 text-sm font-semibold text-white bg-[#D71920] hover:bg-[#B8141A] rounded-lg shadow-sm transition-colors inline-flex items-center gap-1.5"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-sm font-medium ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2 text-sm font-medium border border-slate-300 rounded-lg text-[#0B1F3A]"
              >
                Sign In
              </Link>
              <Link
                to="/register/distributor"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2 text-sm font-medium bg-blue-700 text-white rounded-lg"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Enterprise Footer */}
      <footer className="bg-[#002B5C] text-slate-200 border-t-4 border-[#D71920]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center text-white">
                <Flame className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white">GasFlow ERP</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Enterprise-grade Gas Refilling & Distribution Management System built for Government & Private Distributors, C&F Agents, and Dealers.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link to="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing & Plans</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Portals</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/login" className="hover:text-white transition-colors">Unified Login</Link></li>
              <li><Link to="/register/distributor" className="hover:text-white transition-colors">Distributor Registration</Link></li>
              <li><Link to="/register/cnf" className="hover:text-white transition-colors">C&F Agent Registration</Link></li>
              <li><Link to="/register/dealer" className="hover:text-white transition-colors">Dealer Registration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>enterprise@gasflow-erp.example</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>+91 (000) 000-0000 (Placeholder)</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>120 Enterprise Energy Park, Business District</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} GasFlow ERP. Powered by{' '}
          <a
            href="https://briskodetechnology.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white font-semibold hover:text-[#D71920] underline underline-offset-2 transition-colors"
          >
            Briskode Technology
          </a>
          .
        </div>
      </footer>

      {/* Floating WhatsApp Popup (Bottom-Right) */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        {waOpen && (
          <div className="w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <WhatsAppIcon className="w-5 h-5" />
                <div>
                  <p className="text-xs font-bold leading-none">GasFlow ERP Support</p>
                  <p className="text-[10px] text-emerald-200 mt-0.5">Typically replies in minutes</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                className="p-1 rounded hover:bg-white/15"
                aria-label="Close WhatsApp popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#ECE5DD]/50 text-xs text-slate-700 space-y-3">
              <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-xs border border-slate-100">
                Hello! Need help with Distributor, C&amp;F Agent, or Dealer onboarding? Chat with us on WhatsApp.
              </div>
              <a
                href="https://wa.me/910000000000?text=Hello%20GasFlow%20ERP%20Team%2C%20I%20would%20like%20to%20know%20more."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Send className="w-3.5 h-3.5" /> Start WhatsApp Chat
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWaOpen((prev) => !prev)}
          aria-label="Open WhatsApp chat"
          className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer transition-all flex items-center justify-center"
        >
          {waOpen ? <X className="w-6 h-6" /> : <WhatsAppIcon className="w-7 h-7" />}
        </button>
      </div>
    </div>
  );
}
