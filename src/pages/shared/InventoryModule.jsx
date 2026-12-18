import React, { useState } from 'react';
import { Plus, Cylinder } from 'lucide-react';
import DataTable from '../../components/erp/DataTable';
import Modal from '../../components/erp/Modal';
import StatCard from '../../components/erp/StatCard';
import { erpService } from '../../services/erpService';

export default function InventoryModule({ filterType = 'All', title = 'Gas Inventory Management', canEdit = true }) {
  const [inventory, setInventory] = useState(() => erpService.getInventory());
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ fullCylinders: 0, emptyCylinders: 0, receivedToday: 0, dispatchedToday: 0 });

  const displayData = filterType === 'All' ? inventory : inventory.filter((i) => i.gasType === filterType);

  const totalFull = displayData.reduce((acc, i) => acc + i.fullCylinders, 0);
  const totalEmpty = displayData.reduce((acc, i) => acc + i.emptyCylinders, 0);

  const openEdit = (row) => {
    setEditing(row);
    setForm({
      fullCylinders: row.fullCylinders,
      emptyCylinders: row.emptyCylinders,
      receivedToday: row.receivedToday,
      dispatchedToday: row.dispatchedToday,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const updated = erpService.updateInventory(editing.id, {
      fullCylinders: Number(form.fullCylinders),
      emptyCylinders: Number(form.emptyCylinders),
      receivedToday: Number(form.receivedToday),
      dispatchedToday: Number(form.dispatchedToday),
    });
    setInventory(updated);
    setEditing(null);
  };

  const columns = [
    { key: 'id', label: 'SKU' },
    { key: 'gasType', label: 'Gas Type' },
    { key: 'cylinderSize', label: 'Cylinder Size' },
    { key: 'fullCylinders', label: 'Full Qty', render: (r) => <span className="font-bold text-emerald-700">{r.fullCylinders}</span> },
    { key: 'emptyCylinders', label: 'Empty Qty', render: (r) => <span className="font-bold text-amber-700">{r.emptyCylinders}</span> },
    { key: 'receivedToday', label: 'Received' },
    { key: 'dispatchedToday', label: 'Dispatched' },
    { key: 'returnedToday', label: 'Returned' },
    { key: 'warehouse', label: 'Warehouse' },
    ...(canEdit
      ? [
          {
            key: 'actions',
            label: 'Action',
            render: (r) => (
              <button
                type="button"
                onClick={() => openEdit(r)}
                className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100"
              >
                Update Stock
              </button>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0B1F3A]">{title}</h2>
          <p className="text-xs text-slate-500">Track full cylinders, empty returns, daily receipts, and dispatches</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Available Full Cylinders" value={totalFull.toLocaleString()} icon={Cylinder} accent="emerald" />
        <StatCard title="Empty Cylinders" value={totalEmpty.toLocaleString()} icon={Cylinder} accent="amber" />
        <StatCard title="Total Stock Units" value={(totalFull + totalEmpty).toLocaleString()} icon={Plus} accent="blue" />
      </div>

      <DataTable
        columns={columns}
        data={displayData}
        searchPlaceholder="Search warehouse or cylinder size..."
        filterKey="gasType"
        filterOptions={filterType === 'All' ? ['Domestic', 'Commercial'] : undefined}
      />

      <Modal open={!!editing} onClose={() => setEditing(null)} title={`Update Stock — ${editing?.cylinderSize} (${editing?.gasType})`}>
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Cylinders</label>
              <input
                type="number"
                required
                value={form.fullCylinders}
                onChange={(e) => setForm({ ...form, fullCylinders: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Empty Cylinders</label>
              <input
                type="number"
                required
                value={form.emptyCylinders}
                onChange={(e) => setForm({ ...form, emptyCylinders: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Received Today</label>
              <input
                type="number"
                required
                value={form.receivedToday}
                onChange={(e) => setForm({ ...form, receivedToday: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Dispatched Today</label>
              <input
                type="number"
                required
                value={form.dispatchedToday}
                onChange={(e) => setForm({ ...form, dispatchedToday: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-slate-300">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold">
              Save Stock
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
