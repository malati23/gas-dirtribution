import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import DataTable from '../../components/erp/DataTable';
import Modal from '../../components/erp/Modal';
import StatusBadge from '../../components/erp/StatusBadge';
import { erpService } from '../../services/erpService';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function PurchaseOrdersModule({ title = 'Purchase Orders & Gas Bookings', canApprove = false }) {
  const [orders, setOrders] = useState(() => erpService.getPurchaseOrders());
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({
    dealerName: 'Deshmukh Gas Agencies',
    distributorName: 'Bharat Gas Maharashtra Depot',
    cnfName: 'Patel Carrying & Forwarding',
    gasType: 'Domestic',
    cylinderSize: '14.2 kg',
    quantity: 50,
    unitPrice: 947,
    discountApplied: 120,
  });

  const calculatedTotal = Math.max(0, (Number(form.unitPrice) - Number(form.discountApplied)) * Number(form.quantity));

  const handleCreate = (e) => {
    e.preventDefault();
    erpService.createPurchaseOrder({
      ...form,
      quantity: Number(form.quantity),
      unitPrice: Number(form.unitPrice),
      discountApplied: Number(form.discountApplied),
      totalAmount: calculatedTotal,
    });
    setOrders(erpService.getPurchaseOrders());
    setCreateOpen(false);
  };

  const handleStatus = (id, status) => {
    setOrders(erpService.updatePOStatus(id, status));
  };

  const columns = [
    { key: 'id', label: 'PO Number', render: (r) => <span className="font-semibold text-[#0B1F3A]">{r.id}</span> },
    { key: 'bookingId', label: 'Booking ID' },
    { key: 'dealerName', label: 'Dealer' },
    { key: 'gasType', label: 'Gas Type' },
    { key: 'quantity', label: 'Qty' },
    { key: 'totalAmount', label: 'Total Amount', render: (r) => <span className="font-bold">{formatCurrency(r.totalAmount)}</span> },
    { key: 'createdAt', label: 'Date', render: (r) => formatDate(r.createdAt) },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    ...(canApprove
      ? [
          {
            key: 'actions',
            label: 'Actions',
            render: (r) =>
              r.status === 'Pending' ? (
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStatus(r.id, 'Approved')}
                    className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 font-semibold hover:bg-emerald-100"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatus(r.id, 'Dispatched')}
                    className="px-2 py-1 rounded bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100"
                  >
                    Dispatch
                  </button>
                </div>
              ) : (
                <span className="text-slate-400">—</span>
              ),
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#0B1F3A]">{title}</h2>
          <p className="text-xs text-slate-500">Create purchase orders with automatic pricing, configurable discounts, and tracking</p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#132D54]"
        >
          <Plus className="w-4 h-4" /> Create Purchase Order
        </button>
      </div>

      <DataTable
        columns={columns}
        data={orders}
        searchPlaceholder="Search PO number, booking ID, or dealer..."
        filterKey="status"
        filterOptions={['Pending', 'Approved', 'Dispatched']}
      />

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create New Purchase Order">
        <form onSubmit={handleCreate} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Gas Type</label>
              <select
                value={form.gasType}
                onChange={(e) => {
                  const isDom = e.target.value === 'Domestic';
                  setForm({
                    ...form,
                    gasType: e.target.value,
                    cylinderSize: isDom ? '14.2 kg' : '19 kg',
                    unitPrice: isDom ? 947 : 1927,
                    discountApplied: isDom ? 120 : 210,
                  });
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              >
                <option value="Domestic">Domestic (14.2 kg)</option>
                <option value="Commercial">Commercial (19 kg)</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Quantity (Cylinders)</label>
              <input
                type="number"
                min={1}
                required
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Applicable Unit Price (₹)</label>
              <input
                type="number"
                required
                value={form.unitPrice}
                onChange={(e) => setForm({ ...form, unitPrice: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Distributor Discount / Cyl (₹)</label>
              <input
                type="number"
                required
                value={form.discountApplied}
                onChange={(e) => setForm({ ...form, discountApplied: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <span className="font-semibold text-slate-600">Calculated Total Amount</span>
            <span className="text-lg font-bold text-[#0B1F3A]">{formatCurrency(calculatedTotal)}</span>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold">
              Generate PO
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
