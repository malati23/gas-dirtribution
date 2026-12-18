import React, { useState } from 'react';
import DataTable from '../../components/erp/DataTable';
import StatusBadge from '../../components/erp/StatusBadge';
import InvoiceModal from '../../components/erp/InvoiceModal';
import { erpService } from '../../services/erpService';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function InvoicesModule({ filterType = 'All' }) {
  const [invoices] = useState(() => erpService.getInvoices());
  const [selected, setSelected] = useState(null);

  const displayData = filterType === 'All' ? invoices : invoices.filter((i) => i.gasType === filterType);

  const columns = [
    { key: 'id', label: 'Invoice No.', render: (r) => <span className="font-semibold text-[#0B1F3A]">{r.id}</span> },
    { key: 'poNumber', label: 'PO Number' },
    { key: 'gasType', label: 'Type' },
    { key: 'dealerName', label: 'Dealer' },
    { key: 'quantity', label: 'Qty' },
    { key: 'finalAmount', label: 'Final Amount', render: (r) => <span className="font-bold">{formatCurrency(r.finalAmount)}</span> },
    { key: 'issueDate', label: 'Issue Date', render: (r) => formatDate(r.issueDate) },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      label: 'Invoice',
      render: (r) => (
        <button
          type="button"
          onClick={() => setSelected(r)}
          className="px-2.5 py-1 rounded bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100"
        >
          Preview
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0B1F3A]">
          {filterType === 'All' ? 'Billing & Invoices' : `${filterType} Gas Invoices`}
        </h2>
        <p className="text-xs text-slate-500">View and print separate Domestic and Commercial GST invoices</p>
      </div>

      <DataTable
        columns={columns}
        data={displayData}
        searchPlaceholder="Search invoice number or dealer..."
        filterKey={filterType === 'All' ? 'gasType' : undefined}
        filterOptions={filterType === 'All' ? ['Domestic', 'Commercial'] : undefined}
      />

      <InvoiceModal invoice={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
