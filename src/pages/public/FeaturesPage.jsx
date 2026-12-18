import React from 'react';
import {
  Building2,
  Truck,
  Users,
  Cylinder,
  ClipboardList,
  MapPin,
  Percent,
  CreditCard,
  CheckSquare,
  FileSpreadsheet,
  BarChart3,
} from 'lucide-react';
import distributionLogistics from '../../assets/distribution-logistics.jpg';

const featuresList = [
  { icon: Building2, title: 'Distributor Management', desc: 'Onboard, verify, and manage Government and Private distributors with state-level quotas.' },
  { icon: Truck, title: 'C&F Agent Management', desc: 'Assign unique distributor-linked agent codes and monitor forwarding operations.' },
  { icon: Users, title: 'Dealer Management', desc: 'Manage retail dealers, credit limits, and territory assignments.' },
  { icon: Cylinder, title: 'Gas Inventory Management', desc: 'Track full, empty, received, dispatched, and returned cylinders for Domestic & Commercial.' },
  { icon: ClipboardList, title: 'Booking & Purchase Orders', desc: 'Generate unique PO numbers with automated pricing, discounts, and status tracking.' },
  { icon: MapPin, title: 'State-wise Gas Pricing', desc: 'Configure government base rates and state-specific taxes with effective dates.' },
  { icon: Percent, title: 'Discount Management', desc: 'Set configurable flat or percentage distributor discounts per gas type and quantity.' },
  { icon: CreditCard, title: 'Online Payment', desc: 'Submit NEFT, RTGS, UPI, or NetBanking payment references directly against bookings.' },
  { icon: CheckSquare, title: 'Payment Approval', desc: 'Dedicated Account Manager workflow to verify, approve, or reject transactions.' },
  { icon: FileSpreadsheet, title: 'Automatic Invoice Generation', desc: 'Separate Domestic and Commercial GST invoice templates with print/export support.' },
  { icon: BarChart3, title: 'Analytics & Reporting', desc: 'Interactive Recharts revenue, stock, and reconciliation dashboards.' },
];

export default function FeaturesPage() {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="relative bg-[#002B5C] text-white border-b-4 border-[#D71920] overflow-hidden">
        <img
          src={distributionLogistics}
          alt="Gas distribution warehouse and inventory operations"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <span className="inline-block px-3 py-1 rounded bg-[#D71920] text-white text-xs font-bold uppercase tracking-wider">
            Platform Capabilities
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl">
            Everything Required to Run Gas Distribution at Scale
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base leading-relaxed">
            Modular, API-ready enterprise features designed for operational accuracy and financial control.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuresList.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#D71920]/40 active:scale-[0.99]">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-[#0B1F3A] text-base">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}
