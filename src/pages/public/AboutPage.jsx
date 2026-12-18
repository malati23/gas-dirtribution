import React from 'react';
import { Target, Eye, Globe2, Award, CheckCircle2 } from 'lucide-react';
import heroGasPlant from '../../assets/hero-gas-plant.jpg';
import distributionLogistics from '../../assets/distribution-logistics.jpg';
import commercialCylinders from '../../assets/commercial-cylinders.jpg';

export default function AboutPage() {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="relative bg-[#002B5C] text-white border-b-4 border-[#D71920] overflow-hidden">
        <img
          src={heroGasPlant}
          alt="GasFlow ERP Refilling & Distribution Depot"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <span className="inline-block px-3 py-1 rounded bg-[#D71920] text-white text-xs font-bold uppercase tracking-wider">
            About GasFlow ERP
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl">
            Digital Backbone for Gas Refilling &amp; Distribution
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base leading-relaxed">
            Connecting Government and Private Gas Distributors, Carrying &amp; Forwarding (C&amp;F) Agents, Retail Dealers, and Finance teams on a single auditable enterprise platform.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-xl border border-slate-200 border-t-4 border-t-[#D71920] shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-[0.99]">
            <Target className="w-7 h-7 text-[#D71920] mb-3" />
            <h2 className="text-xl font-bold text-[#002B5C]">Our Mission</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Eliminate manual paperwork, cylinder shrinkage, and payment reconciliation delays by providing real-time visibility from depot refilling to dealer delivery.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-slate-200 border-t-4 border-t-[#002B5C] shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-[0.99]">
            <Eye className="w-7 h-7 text-[#002B5C] mb-3" />
            <h2 className="text-xl font-bold text-[#002B5C]">Our Vision</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Become the standard operating system for LPG and commercial gas distribution networks across every state, supporting compliant pricing and automated billing.
            </p>
          </div>
        </div>

        {/* Distribution Network & Infrastructure */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 text-[#D71920] text-xs font-bold uppercase tracking-wider mb-2">
              <Globe2 className="w-4 h-4" /> Infrastructure &amp; Network
            </div>
            <h2 className="text-2xl font-bold text-[#002B5C]">Distribution Network Architecture</h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Our hierarchical model links Super Admin governance with State-level Distributors, Distributor-coded C&amp;F Agents, and Territory Dealers—ensuring every Purchase Order, empty cylinder return, and payment is tracked end-to-end.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 font-medium text-[#002B5C]">
                <CheckCircle2 className="w-4 h-4 text-[#D71920]" /> 100% Role-Based Access Control
              </div>
              <div className="flex items-center gap-2.5 font-medium text-[#002B5C]">
                <CheckCircle2 className="w-4 h-4 text-[#D71920]" /> Separate Domestic &amp; Commercial Tax Rules
              </div>
              <div className="flex items-center gap-2.5 font-medium text-[#002B5C]">
                <CheckCircle2 className="w-4 h-4 text-[#D71920]" /> Audit-Ready Payment Verification Logs
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 bg-slate-100">
            <img
              src={distributionLogistics}
              alt="Gas distribution warehouse and inventory operations"
              className="w-full h-64 lg:h-full object-cover"
            />
            <img
              src={commercialCylinders}
              alt="Commercial 19kg and Domestic 14.2kg LPG cylinders"
              className="w-full h-64 lg:h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
