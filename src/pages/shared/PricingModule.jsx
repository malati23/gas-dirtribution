import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import DataTable from '../../components/erp/DataTable';
import Modal from '../../components/erp/Modal';
import { erpService } from '../../services/erpService';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function PricingModule({ mode = 'pricing', canEdit = true }) {
  const [pricing, setPricing] = useState(() => erpService.getPricing());
  const [discounts, setDiscounts] = useState(() => erpService.getDiscounts());
  const [modalOpen, setModalOpen] = useState(false);

  const [priceForm, setPriceForm] = useState({
    state: 'Maharashtra',
    gasType: 'Domestic',
    cylinderSize: '14.2 kg',
    govtBaseRate: 902,
    stateTax: 45,
    effectiveDate: new Date().toISOString().slice(0, 10),
  });

  const [discountForm, setDiscountForm] = useState({
    distributorName: 'Bharat Gas Maharashtra Depot',
    gasType: 'Domestic',
    discountType: 'Flat per cylinder',
    discountValue: 100,
    minQuantity: 50,
    effectiveDate: new Date().toISOString().slice(0, 10),
  });

  const handleSavePrice = (e) => {
    e.preventDefault();
    const updated = erpService.addOrUpdatePricing({
      ...priceForm,
      govtBaseRate: Number(priceForm.govtBaseRate),
      stateTax: Number(priceForm.stateTax),
      updatedBy: 'Admin',
    });
    setPricing(updated);
    setModalOpen(false);
  };

  const handleSaveDiscount = (e) => {
    e.preventDefault();
    erpService.addDiscount({
      ...discountForm,
      discountValue: Number(discountForm.discountValue),
      minQuantity: Number(discountForm.minQuantity),
    });
    setDiscounts(erpService.getDiscounts());
    setModalOpen(false);
  };

  const pricingCols = [
    { key: 'state', label: 'State' },
    { key: 'gasType', label: 'Gas Type' },
    { key: 'cylinderSize', label: 'Size' },
    { key: 'govtBaseRate', label: 'Govt Base Rate', render: (r) => formatCurrency(r.govtBaseRate) },
    { key: 'stateTax', label: 'State Tax', render: (r) => formatCurrency(r.stateTax) },
    {
      key: 'total',
      label: 'Effective Rate',
      render: (r) => <span className="font-bold text-[#0B1F3A]">{formatCurrency(r.govtBaseRate + r.stateTax)}</span>,
    },
    { key: 'effectiveDate', label: 'Effective Date', render: (r) => formatDate(r.effectiveDate) },
  ];

  const discountCols = [
    { key: 'id', label: 'ID' },
    { key: 'distributorName', label: 'Distributor' },
    { key: 'gasType', label: 'Gas Type' },
    { key: 'discountType', label: 'Type' },
    {
      key: 'discountValue',
      label: 'Configurable Value',
      render: (r) => (r.discountType === 'Percentage' ? `${r.discountValue}%` : formatCurrency(r.discountValue)),
    },
    { key: 'minQuantity', label: 'Min Qty' },
    { key: 'effectiveDate', label: 'Effective Date', render: (r) => formatDate(r.effectiveDate) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#0B1F3A]">
            {mode === 'discounts' ? 'Configurable Discount Management' : 'Government & State-wise Gas Pricing'}
          </h2>
          <p className="text-xs text-slate-500">
            {mode === 'discounts'
              ? 'Configure distributor-level discounts by gas type and minimum order quantity'
              : 'Manage government-approved base rates and state-wise daily pricing'}
          </p>
        </div>
        {canEdit && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#132D54]"
          >
            <Plus className="w-4 h-4" /> {mode === 'discounts' ? 'Add Discount Rule' : 'Add / Update Rate'}
          </button>
        )}
      </div>

      {mode === 'discounts' ? (
        <DataTable columns={discountCols} data={discounts} searchPlaceholder="Search distributor or gas type..." />
      ) : (
        <DataTable
          columns={pricingCols}
          data={pricing}
          searchPlaceholder="Search state or gas type..."
          filterKey="gasType"
          filterOptions={['Domestic', 'Commercial']}
        />
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={mode === 'discounts' ? 'Configure Distributor Discount' : 'Configure State-wise Gas Rate'}
      >
        {mode === 'discounts' ? (
          <form onSubmit={handleSaveDiscount} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Distributor Name</label>
              <input
                required
                value={discountForm.distributorName}
                onChange={(e) => setDiscountForm({ ...discountForm, distributorName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Gas Type</label>
                <select
                  value={discountForm.gasType}
                  onChange={(e) => setDiscountForm({ ...discountForm, gasType: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                >
                  <option>Domestic</option>
                  <option>Commercial</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Discount Type</label>
                <select
                  value={discountForm.discountType}
                  onChange={(e) => setDiscountForm({ ...discountForm, discountType: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                >
                  <option>Flat per cylinder</option>
                  <option>Percentage</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Discount Value</label>
                <input
                  type="number"
                  required
                  value={discountForm.discountValue}
                  onChange={(e) => setDiscountForm({ ...discountForm, discountValue: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Min Quantity</label>
                <input
                  type="number"
                  required
                  value={discountForm.minQuantity}
                  onChange={(e) => setDiscountForm({ ...discountForm, minQuantity: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold">
                Save Discount
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSavePrice} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">State</label>
                <input
                  required
                  value={priceForm.state}
                  onChange={(e) => setPriceForm({ ...priceForm, state: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Gas Type</label>
                <select
                  value={priceForm.gasType}
                  onChange={(e) => setPriceForm({ ...priceForm, gasType: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                >
                  <option>Domestic</option>
                  <option>Commercial</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Govt Base Rate (₹)</label>
                <input
                  type="number"
                  required
                  value={priceForm.govtBaseRate}
                  onChange={(e) => setPriceForm({ ...priceForm, govtBaseRate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">State Tax (₹)</label>
                <input
                  type="number"
                  required
                  value={priceForm.stateTax}
                  onChange={(e) => setPriceForm({ ...priceForm, stateTax: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold">
                Save Rate
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
