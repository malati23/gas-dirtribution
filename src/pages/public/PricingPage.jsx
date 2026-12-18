import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import heroGasSlide2 from '../../assets/hero-gas-slide2.jpg';

const plans = [
  {
    name: 'Government Distributor',
    badge: 'Public Sector',
    regFee: 'Configurable Registration Fee (Placeholder)',
    subFee: 'Configurable Annual / Monthly Plan',
    features: [
      'Govt base rate & state-wise pricing sync',
      'Unlimited C&F Agents & Dealers',
      'Domestic & Commercial inventory',
      'Account Manager reconciliation',
    ],
    cta: '/register/distributor',
  },
  {
    name: 'Private Distributor',
    badge: 'Enterprise',
    regFee: 'Configurable Registration Fee (Placeholder)',
    subFee: 'Configurable Annual / Monthly Plan',
    features: [
      'Custom commercial pricing & discounts',
      'Multi-warehouse cylinder tracking',
      'Automated PO & GST invoicing',
      'Priority API & ERP integration',
    ],
    cta: '/register/distributor',
    highlighted: true,
  },
  {
    name: 'C&F Agent',
    badge: 'Logistics Partner',
    regFee: 'Configurable Registration Fee (Placeholder)',
    subFee: 'Configurable Partner Plan',
    features: [
      'Unique Distributor-linked Agent Code',
      'Dealer order & dispatch management',
      'Empty cylinder return tracking',
      'Payment & invoice history',
    ],
    cta: '/register/cnf',
  },
  {
    name: 'Dealer',
    badge: 'Retail & Commercial',
    regFee: 'Configurable Registration Fee (Placeholder)',
    subFee: 'Configurable Dealer Plan',
    features: [
      'Domestic & Commercial gas booking',
      'Empty cylinder entry ledger',
      'Online payment submission',
      'Instant invoice downloads',
    ],
    cta: '/register/dealer',
  },
];

export default function PricingPage() {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="relative bg-[#002B5C] text-white border-b-4 border-[#D71920] overflow-hidden">
        <img
          src={heroGasSlide2}
          alt="Gas distributor loading bay and delivery truck"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <span className="inline-block px-3 py-1 rounded bg-[#D71920] text-white text-xs font-bold uppercase tracking-wider">
            Registration &amp; Subscriptions
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl">
            Transparent Role-Based Plans
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base leading-relaxed">
            Registration fees and subscription tiers are configurable by the Super Admin based on state regulations and volume.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-xl p-6 flex flex-col justify-between border cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-[0.99] ${
              p.highlighted
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-lg'
                : 'bg-white text-slate-900 border-slate-200 shadow-sm hover:border-[#D71920]/40'
            }`}
          >
            <div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  p.highlighted ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'
                }`}
              >
                {p.badge}
              </span>
              <h3 className="mt-4 text-lg font-bold">{p.name}</h3>
              <div className="mt-4 pb-4 border-b border-slate-200/20">
                <p className={`text-xs font-medium ${p.highlighted ? 'text-blue-200' : 'text-slate-500'}`}>
                  {p.regFee}
                </p>
                <p className="text-sm font-semibold mt-1">{p.subFee}</p>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        p.highlighted ? 'text-blue-400' : 'text-emerald-600'
                      }`}
                    />
                    <span className={p.highlighted ? 'text-slate-200' : 'text-slate-600'}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2">
              <Link
                to={p.cta}
                className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                  p.highlighted
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-[#0B1F3A] hover:bg-[#132D54] text-white'
                }`}
              >
                Register Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className={`w-full py-2 px-4 rounded-lg text-xs font-medium flex items-center justify-center border ${
                  p.highlighted
                    ? 'border-white/20 text-slate-200 hover:bg-white/10'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Contact Sales
              </Link>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
