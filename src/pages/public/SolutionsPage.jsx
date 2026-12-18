import React from 'react';
import { Building2, Factory, Truck, Store, PackageCheck, Wallet } from 'lucide-react';
import commercialCylinders from '../../assets/commercial-cylinders.jpg';

const solutions = [
  {
    icon: Building2,
    title: 'Government Gas Distribution',
    desc: 'Built to enforce government-approved base rates, subsidized domestic cylinder tracking, and state-level compliance reporting.',
  },
  {
    icon: Factory,
    title: 'Private Gas Distribution',
    desc: 'Flexible commercial pricing, custom distributor discount tiers, and high-volume industrial cylinder (19 kg & 47.5 kg) management.',
  },
  {
    icon: Truck,
    title: 'C&F Agent Management',
    desc: 'Carrying & Forwarding agents receive unique distributor-linked codes to manage regional stock, dealer orders, and dispatches.',
  },
  {
    icon: Store,
    title: 'Dealer Management',
    desc: 'Dealers can book domestic or commercial gas, log empty cylinder returns, pay online, and download GST invoices.',
  },
  {
    icon: PackageCheck,
    title: 'Gas Booking & Inventory',
    desc: 'Synchronized inventory ledger tracking full cylinders, empty returns, daily receipts, and dispatches across warehouses.',
  },
  {
    icon: Wallet,
    title: 'Payment & Billing Management',
    desc: 'End-to-end payment verification by Account Managers with separate Domestic and Commercial billing workflows.',
  },
];

export default function SolutionsPage() {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="relative bg-[#002B5C] text-white border-b-4 border-[#D71920] overflow-hidden">
        <img
          src={commercialCylinders}
          alt="Commercial and domestic LPG cylinders"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <span className="inline-block px-3 py-1 rounded bg-[#D71920] text-white text-xs font-bold uppercase tracking-wider">
            Industry Solutions
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl">
            Tailored Workflows for Every Stakeholder
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base leading-relaxed">
            Purpose-built portals ensure each role sees only the data, actions, and approvals relevant to their operations.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {solutions.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm flex gap-5 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#D71920]/40 active:scale-[0.99]">
              <div className="w-12 h-12 rounded-xl bg-[#0B1F3A] text-white flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-blue-300" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A]">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}
