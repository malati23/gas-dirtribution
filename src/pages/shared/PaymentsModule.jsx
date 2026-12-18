import React, { useState } from 'react';
import { CreditCard } from 'lucide-react';
import DataTable from '../../components/erp/DataTable';
import StatusBadge from '../../components/erp/StatusBadge';
import ConfirmDialog from '../../components/erp/ConfirmDialog';
import Modal from '../../components/erp/Modal';
import { erpService } from '../../services/erpService';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function PaymentsModule({ filterStatus = 'All', canVerify = false, allowSubmit = false }) {
  const [payments, setPayments] = useState(() => erpService.getPayments());
  const [confirmState, setConfirmState] = useState({ open: false, id: null, status: null });
  const [viewPayment, setViewPayment] = useState(null);
  const [payModal, setPayModal] = useState(false);
  const [payForm, setPayForm] = useState({
    bookingId: 'BK-9045',
    customerName: 'Deshmukh Gas Agencies',
    distributorName: 'Bharat Gas Maharashtra Depot',
    amount: 54000,
    paymentMethod: 'UPI Corporate',
    transactionRef: 'UPI9912004411',
  });

  const displayData = filterStatus === 'All' ? payments : payments.filter((p) => p.status === filterStatus);

  const handleAction = () => {
    const updated = erpService.updatePaymentStatus(confirmState.id, confirmState.status);
    setPayments(updated);
  };

  const handlePaySubmit = (e) => {
    e.preventDefault();
    erpService.createPayment({ ...payForm, amount: Number(payForm.amount) });
    setPayments(erpService.getPayments());
    setPayModal(false);
  };

  const columns = [
    { key: 'id', label: 'Transaction ID', render: (r) => <span className="font-semibold text-[#0B1F3A]">{r.id}</span> },
    { key: 'bookingId', label: 'Booking ID' },
    { key: 'customerName', label: 'Customer / Dealer' },
    { key: 'distributorName', label: 'Distributor' },
    { key: 'amount', label: 'Amount', render: (r) => <span className="font-bold">{formatCurrency(r.amount)}</span> },
    { key: 'paymentDate', label: 'Date', render: (r) => formatDate(r.paymentDate) },
    { key: 'paymentMethod', label: 'Method' },
    { key: 'transactionRef', label: 'Reference' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewPayment(r)}
            className="px-2 py-1 rounded bg-slate-100 text-slate-700 font-medium hover:bg-slate-200"
          >
            View
          </button>
          {canVerify && r.status === 'Pending' && (
            <>
              <button
                type="button"
                onClick={() => setConfirmState({ open: true, id: r.id, status: 'Approved' })}
                className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 font-semibold hover:bg-emerald-100"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => setConfirmState({ open: true, id: r.id, status: 'Rejected' })}
                className="px-2 py-1 rounded bg-red-50 text-red-700 font-semibold hover:bg-red-100"
              >
                Reject
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#0B1F3A]">
            {filterStatus === 'All' ? 'Payments & Transaction History' : `${filterStatus} Payments`}
          </h2>
          <p className="text-xs text-slate-500">Track online payments, transaction references, and verification status</p>
        </div>
        {allowSubmit && (
          <button
            type="button"
            onClick={() => setPayModal(true)}
            className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#132D54]"
          >
            <CreditCard className="w-4 h-4" /> Make Online Payment
          </button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={displayData}
        searchPlaceholder="Search transaction ID, booking ID, or dealer..."
        filterKey={filterStatus === 'All' ? 'status' : undefined}
        filterOptions={filterStatus === 'All' ? ['Pending', 'Approved', 'Rejected'] : undefined}
      />

      <ConfirmDialog
        open={confirmState.open}
        onClose={() => setConfirmState({ open: false, id: null, status: null })}
        onConfirm={handleAction}
        title={`${confirmState.status} Payment`}
        message={`Are you sure you want to mark transaction ${confirmState.id} as ${confirmState.status}?`}
        confirmText={confirmState.status || 'Confirm'}
        variant={confirmState.status === 'Rejected' ? 'danger' : 'primary'}
      />

      <Modal open={!!viewPayment} onClose={() => setViewPayment(null)} title="Payment Receipt Details">
        {viewPayment && (
          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Transaction ID</span>
              <span className="font-bold text-[#0B1F3A]">{viewPayment.id}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Booking ID</span>
              <span className="font-semibold">{viewPayment.bookingId}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Customer / Dealer</span>
              <span className="font-semibold">{viewPayment.customerName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Amount</span>
              <span className="font-bold text-emerald-700">{formatCurrency(viewPayment.amount)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Method &amp; Ref</span>
              <span>{viewPayment.paymentMethod} ({viewPayment.transactionRef})</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Status</span>
              <StatusBadge status={viewPayment.status} />
            </div>
          </div>
        )}
      </Modal>

      <Modal open={payModal} onClose={() => setPayModal(false)} title="Submit Online Payment">
        <form onSubmit={handlePaySubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Booking ID</label>
              <input
                required
                value={payForm.bookingId}
                onChange={(e) => setPayForm({ ...payForm, bookingId: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Amount (₹)</label>
              <input
                type="number"
                required
                value={payForm.amount}
                onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Payment Method</label>
              <select
                value={payForm.paymentMethod}
                onChange={(e) => setPayForm({ ...payForm, paymentMethod: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              >
                <option>UPI Corporate</option>
                <option>NEFT / RTGS</option>
                <option>NetBanking</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Transaction Reference</label>
              <input
                required
                value={payForm.transactionRef}
                onChange={(e) => setPayForm({ ...payForm, transactionRef: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setPayModal(false)} className="px-4 py-2 rounded-lg border border-slate-300">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold">
              Submit Payment
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
