import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cylinder,
  FileText,
  Layers,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import heroGasPlant from '../../assets/hero-gas-plant.jpg';
import heroGasSlide2 from '../../assets/hero-gas-slide2.jpg';
import distributionLogistics from '../../assets/distribution-logistics.jpg';
import commercialCylinders from '../../assets/commercial-cylinders.jpg';

const HERO_SLIDES = [
  { src: heroGasPlant, alt: 'LPG gas cylinder storage and forklift depot' },
  { src: heroGasSlide2, alt: 'Gas distributor loading bay and delivery truck' },
];

const stats = [
  { label: 'Active Distributors', value: '240+' },
  { label: 'C&F Agents Connected', value: '1,450+' },
  { label: 'Registered Dealers', value: '8,900+' },
  { label: 'Cylinders Tracked Daily', value: '1.2M+' },
];

const services = [
  {
    icon: Cylinder,
    title: 'Gas & Cylinder Inventory',
    desc: 'Real-time tracking of full and empty domestic (14.2 kg) & commercial (19 kg, 47.5 kg) cylinders across depots.',
  },
  {
    icon: Layers,
    title: 'State-wise & Govt Pricing',
    desc: 'Centralized government base rates, state tax configurations, and configurable distributor discount rules.',
  },
  {
    icon: FileText,
    title: 'PO & Automated Billing',
    desc: 'Generate unique Purchase Orders, verify online payments, and issue separate Domestic & Commercial GST invoices.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Based ERP Portals',
    desc: 'Dedicated dashboards for Super Admin, Distributors, C&F Agents, Dealers, and Account Managers.',
  },
];

const steps = [
  { step: '01', title: 'Register & Verify', desc: 'Distributors, C&F Agents, and Dealers onboard with KYC documents and role approval.' },
  { step: '02', title: 'Configure Pricing & Stock', desc: 'Super Admin & Distributors set state-wise rates, discounts, and depot cylinder stock.' },
  { step: '03', title: 'Book & Generate PO', desc: 'Dealers and C&F Agents place gas bookings and generate Purchase Orders with auto-calculated totals.' },
  { step: '04', title: 'Pay, Reconcile & Invoice', desc: 'Account Managers verify payments and the system issues Domestic or Commercial invoices.' },
];

const testimonials = [
  {
    quote: 'GasFlow ERP unified our 14 C&F agents and 80+ dealers onto one transparent platform. Empty cylinder reconciliation is now effortless.',
    author: 'Vikramaditya Singh',
    role: 'Regional Operations Head, Maharashtra Depot',
  },
  {
    quote: 'Separate Domestic and Commercial billing with configurable state-wise rates saved our finance team hours every single week.',
    author: 'Meera Krishnan',
    role: 'Lead Account Manager',
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Section (Full-Width Sliding Background + HP Deep Blue Overlay) */}
      <section className="relative bg-[#002B5C] text-white border-b-4 border-[#D71920] overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.alt}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
              idx === activeSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#002B5C]/95 via-[#002B5C]/80 to-[#002B5C]/45" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#D71920] text-white text-xs font-bold uppercase tracking-wider mb-6">
              Enterprise Gas Distribution ERP
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Smart Gas Distribution Management System
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-100 leading-relaxed">
              Streamline LPG &amp; commercial gas refilling operations across Government and Private Distributors, C&amp;F Agents, Dealers, and Finance teams—all from one unified platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register/distributor"
                className="px-6 py-3 rounded-lg bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-sm shadow-sm transition-colors inline-flex items-center gap-2"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/features"
                className="px-6 py-3 rounded-lg bg-white text-[#002B5C] hover:bg-slate-100 font-semibold text-sm transition-colors"
              >
                Explore Features
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-slate-200">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Govt &amp; Private Compliant
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                99.9% Uptime
              </span>
            </div>
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5 flex justify-end gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.alt}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeSlide ? 'w-7 bg-[#D71920]' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label} className="p-4">
              <p className="text-3xl font-extrabold text-[#0B1F3A]">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Services & Features */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Built for Complete Gas Distribution Control
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Every module is engineered to eliminate manual spreadsheets, prevent stock leakage, and accelerate payment approvals.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#D71920]/40 active:scale-[0.99]">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-[#0B1F3A] text-base">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How the System Works */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">How GasFlow ERP Works</h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              A structured four-step workflow connecting depots, forwarding agents, and retail dealers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((st) => (
              <div key={st.step} className="p-6 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#D71920]/40 active:scale-[0.99]">
                <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full">
                  STEP {st.step}
                </span>
                <h3 className="mt-4 font-semibold text-[#0B1F3A]">{st.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government & Private Distributor + Benefits */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#D71920]/40 active:scale-[0.99]">
          <img
            src={commercialCylinders}
            alt="Commercial 19kg and Domestic 14.2kg LPG cylinders in storage"
            className="w-full h-52 object-cover"
          />
          <div className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-6 h-6 text-blue-700" />
              <h3 className="text-xl font-bold text-[#0B1F3A]">Government &amp; Private Distributors</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Whether operating under public-sector LPG mandates or private commercial gas networks, GasFlow ERP adapts to your compliance, pricing, and quota rules.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Government base rate &amp; state-wise daily pricing</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Configurable distributor discount tiers</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Separate Domestic &amp; Commercial invoicing</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#D71920]/40 active:scale-[0.99]">
          <img
            src={distributionLogistics}
            alt="Gas distribution warehouse and logistics inventory inspection"
            className="w-full h-52 object-cover"
          />
          <div className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-blue-700" />
              <h3 className="text-xl font-bold text-[#0B1F3A]">Benefits for Agents &amp; Dealers</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Empower C&amp;F Agents and Dealers with self-service booking, unique distributor-linked codes, empty cylinder tracking, and instant payment receipts.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-blue-700" /> Real-time Purchase Order &amp; dispatch tracking</li>
              <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-blue-700" /> Empty cylinder return &amp; balance ledger</li>
              <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-blue-700" /> Online payment submission &amp; approval status</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#002B5C] text-white py-16 border-t-4 border-[#D71920]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Trusted by Distribution Leaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.author} className="bg-[#001F42] border border-white/10 rounded-xl p-6">
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">“{t.quote}”</p>
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="font-semibold text-white text-sm">{t.author}</p>
                  <p className="text-xs text-blue-300">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-[#0B1F3A]">Ready to Modernize Your Gas Distribution?</h2>
        <p className="mt-2 text-slate-600 text-sm">Register your organization or sign in to explore the role-based ERP dashboards.</p>
        <div className="mt-6 flex justify-center gap-4">
          <Link to="/login" className="px-6 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132D54]">
            Explore Demo Dashboards
          </Link>
          <Link to="/contact" className="px-6 py-2.5 rounded-lg border border-slate-300 bg-white text-[#0B1F3A] text-sm font-semibold hover:bg-slate-50">
            Contact Sales
          </Link>
        </div>
      </section>
    </div>
  );
}
