import React from 'react';
import { Printer } from 'lucide-react';
import Modal from './Modal';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function InvoiceModal({ invoice, onClose }) {
  if (!invoice) return null;

  const isCommercial = invoice.gasType === 'Commercial';

  return (
    <Modal open={!!invoice} onClose={onClose} title={`${invoice.gasType} Gas Invoice`} maxWidth="max-w-2xl">
      <div className="space-y-6 text-xs text-slate-700">
        {/* Header */}
        <div className="flex flex-wrap justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                isCommercial ? 'bg-slate-900 text-white' : 'bg-blue-100 text-blue-800'
              }`}
            >
              {invoice.gasType} Tax Invoice
            </span>
            <h2 className="text-lg font-bold text-[#0B1F3A] mt-2">{invoice.id}</h2>
            <p className="text-slate-500">PO Reference: {invoice.poNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-slate-500">Issue Date: {formatDate(invoice.issueDate)}</p>
            <div className="mt-1.5">
              <StatusBadge status={invoice.status} />
            </div>
          </div>
        </div>

        {/* Parties */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-400">From (Distributor)</p>
            <p className="font-bold text-[#0B1F3A] mt-1">{invoice.distributorName}</p>
            <p className="text-slate-500">GSTIN: {invoice.distributorGstin}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-400">Billed To (Dealer)</p>
            <p className="font-bold text-[#0B1F3A] mt-1">{invoice.dealerName}</p>
            <p className="text-slate-500">GSTIN: {invoice.dealerGstin}</p>
          </div>
        </div>

        {/* Line Items */}
        <table className="w-full border border-slate-200 rounded-lg overflow-hidden">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-3 py-2 text-left">Description</th>
              <th className="px-3 py-2 text-right">Qty</th>
              <th className="px-3 py-2 text-right">Unit Price</th>
              <th className="px-3 py-2 text-right">Discount</th>
              <th className="px-3 py-2 text-right">Tax ({invoice.taxRate}%)</th>
              <th className="px-3 py-2 text-right">Final Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-slate-200">
              <td className="px-3 py-3 font-medium text-[#0B1F3A]">{invoice.gasType} Gas Refill</td>
              <td className="px-3 py-3 text-right">{invoice.quantity}</td>
              <td className="px-3 py-3 text-right">{formatCurrency(invoice.unitPrice)}</td>
              <td className="px-3 py-3 text-right text-emerald-700">-{formatCurrency(invoice.discount)}</td>
              <td className="px-3 py-3 text-right">{formatCurrency(invoice.taxAmount)}</td>
              <td className="px-3 py-3 text-right font-bold text-[#0B1F3A]">{formatCurrency(invoice.finalAmount)}</td>
            </tr>
          </tbody>
        </table>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold inline-flex items-center gap-1.5 hover:bg-[#132D54]"
          >
            <Printer className="w-4 h-4" /> Print Invoice
          </button>
        </div>
      </div>
    </Modal>
  );
}
