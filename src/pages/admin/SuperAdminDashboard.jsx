import React, { useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Truck,
  Users,
  Wallet,
  Cylinder,
  Landmark,
  MapPin,
  Percent,
  ClipboardList,
  FileText,
  CreditCard,
  Receipt,
  Bell,
  BarChart3,
  Settings,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/erp/StatCard';
import RevenueChart from '../../components/erp/RevenueChart';
import DataTable from '../../components/erp/DataTable';
import StatusBadge from '../../components/erp/StatusBadge';
import { erpService } from '../../services/erpService';
import { MONTHLY_REVENUE_CHART } from '../../services/mockData';
import { formatCurrency } from '../../utils/formatters';
import InventoryModule from '../shared/InventoryModule';
import PricingModule from '../shared/PricingModule';
import PurchaseOrdersModule from '../shared/PurchaseOrdersModule';
import PaymentsModule from '../shared/PaymentsModule';
import InvoicesModule from '../shared/InvoicesModule';
import NotificationsModule from '../shared/NotificationsModule';
import ProfileSettingsModule from '../shared/ProfileSettingsModule';

const NAV_ITEMS = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Distributor Management', to: '/admin/distributors', icon: Building2 },
  { label: 'C&F Agent Management', to: '/admin/cnf-agents', icon: Truck },
  { label: 'Dealer Management', to: '/admin/dealers', icon: Users },
  { label: 'Registration Fees', to: '/admin/registration-fees', icon: Wallet },
  { label: 'Gas Management', to: '/admin/gas-management', icon: Cylinder },
  { label: 'Government Pricing', to: '/admin/govt-pricing', icon: Landmark },
  { label: 'State-wise Pricing', to: '/admin/state-pricing', icon: MapPin },
  { label: 'Discount Management', to: '/admin/discounts', icon: Percent },
  { label: 'Booking Management', to: '/admin/bookings', icon: ClipboardList },
  { label: 'Purchase Orders', to: '/admin/purchase-orders', icon: FileText },
  { label: 'Payments', to: '/admin/payments', icon: CreditCard },
  { label: 'Billing and Invoices', to: '/admin/invoices', icon: Receipt },
  { label: 'Notifications', to: '/admin/notifications', icon: Bell },
  { label: 'Reports and Analytics', to: '/admin/reports', icon: BarChart3 },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

function AdminOverview() {
  const navigate = useNavigate();
  const distributors = erpService.getDistributors();
  const cnfAgents = erpService.getCnfAgents();
  const dealers = erpService.getDealers();
  const orders = erpService.getPurchaseOrders();
  const payments = erpService.getPayments();

  const govtCount = distributors.filter((d) => d.type === 'Government').length;
  const pvtCount = distributors.filter((d) => d.type === 'Private').length;
  const pendingPayments = payments.filter((p) => p.status === 'Pending').length;
  const totalRevenue = payments
    .filter((p) => p.status === 'Approved')
    .reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Distributors" value={distributors.length} icon={Building2} onClick={() => navigate('/admin/distributors')} />
        <StatCard title="Government Distributors" value={govtCount} icon={Landmark} accent="navy" />
        <StatCard title="Private Distributors" value={pvtCount} icon={Building2} accent="blue" />
        <StatCard title="Total C&F Agents" value={cnfAgents.length} icon={Truck} onClick={() => navigate('/admin/cnf-agents')} />
        <StatCard title="Total Dealers" value={dealers.length} icon={Users} onClick={() => navigate('/admin/dealers')} />
        <StatCard title="Total Bookings" value={orders.length} icon={ClipboardList} onClick={() => navigate('/admin/bookings')} />
        <StatCard title="Pending Payments" value={pendingPayments} icon={CreditCard} accent="amber" onClick={() => navigate('/admin/payments')} />
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} icon={Wallet} accent="emerald" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={MONTHLY_REVENUE_CHART} />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-sm font-bold text-[#0B1F3A] mb-4">Pending Approvals</h3>
          <div className="space-y-3 text-xs">
            {distributors
              .filter((d) => d.status === 'Pending')
              .map((d) => (
                <div key={d.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">{d.name}</p>
                    <p className="text-slate-500">{d.type} • {d.state}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/admin/distributors')}
                    className="px-2.5 py-1 rounded bg-blue-600 text-white font-semibold"
                  >
                    Review
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EntityManagement({ type }) {
  const [distributors, setDistributors] = useState(() => erpService.getDistributors());
  const [cnfAgents, setCnfAgents] = useState(() => erpService.getCnfAgents());
  const [dealers, setDealers] = useState(() => erpService.getDealers());

  if (type === 'distributors') {
    const cols = [
      { key: 'id', label: 'Code' },
      { key: 'name', label: 'Distributor Name', render: (r) => <span className="font-semibold text-[#0B1F3A]">{r.name}</span> },
      { key: 'type', label: 'Category' },
      { key: 'state', label: 'State' },
      { key: 'registrationFeeStatus', label: 'Fee', render: (r) => <StatusBadge status={r.registrationFeeStatus} /> },
      { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      {
        key: 'actions',
        label: 'Action',
        render: (r) =>
          r.status === 'Pending' ? (
            <button
              type="button"
              onClick={() => setDistributors(erpService.updateDistributorStatus(r.id, 'Approved'))}
              className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-semibold hover:bg-emerald-100"
            >
              Approve
            </button>
          ) : (
            <span className="text-slate-400">Verified</span>
          ),
      },
    ];
    return <DataTable columns={cols} data={distributors} searchPlaceholder="Search distributors..." filterKey="type" filterOptions={['Government', 'Private']} />;
  }

  if (type === 'cnf') {
    const cols = [
      { key: 'id', label: 'Agent Code' },
      { key: 'name', label: 'C&F Agent Name', render: (r) => <span className="font-semibold text-[#0B1F3A]">{r.name}</span> },
      { key: 'distributorId', label: 'Distributor Code' },
      { key: 'city', label: 'City' },
      { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
      {
        key: 'actions',
        label: 'Action',
        render: (r) =>
          r.status === 'Pending' ? (
            <button
              type="button"
              onClick={() => setCnfAgents(erpService.updateCnfStatus(r.id, 'Approved'))}
              className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-semibold"
            >
              Approve
            </button>
          ) : (
            <span className="text-slate-400">Verified</span>
          ),
      },
    ];
    return <DataTable columns={cols} data={cnfAgents} searchPlaceholder="Search C&F agents..." />;
  }

  const dealerCols = [
    { key: 'id', label: 'Dealer Code' },
    { key: 'name', label: 'Dealer Name', render: (r) => <span className="font-semibold text-[#0B1F3A]">{r.name}</span> },
    { key: 'distributorId', label: 'Distributor' },
    { key: 'city', label: 'City' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'actions',
      label: 'Action',
      render: (r) =>
        r.status === 'Pending' ? (
          <button
            type="button"
            onClick={() => setDealers(erpService.updateDealerStatus(r.id, 'Approved'))}
            className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-semibold"
          >
            Approve
          </button>
        ) : (
          <span className="text-slate-400">Verified</span>
        ),
    },
  ];
  return <DataTable columns={dealerCols} data={dealers} searchPlaceholder="Search dealers..." />;
}

export default function SuperAdminDashboard() {
  return (
    <DashboardLayout title="Super Admin" navItems={NAV_ITEMS}>
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="distributors" element={<EntityManagement type="distributors" />} />
        <Route path="cnf-agents" element={<EntityManagement type="cnf" />} />
        <Route path="dealers" element={<EntityManagement type="dealers" />} />
        <Route path="registration-fees" element={<EntityManagement type="distributors" />} />
        <Route path="gas-management" element={<InventoryModule />} />
        <Route path="govt-pricing" element={<PricingModule mode="pricing" />} />
        <Route path="state-pricing" element={<PricingModule mode="pricing" />} />
        <Route path="discounts" element={<PricingModule mode="discounts" />} />
        <Route path="bookings" element={<PurchaseOrdersModule title="Booking Management" canApprove />} />
        <Route path="purchase-orders" element={<PurchaseOrdersModule canApprove />} />
        <Route path="payments" element={<PaymentsModule canVerify />} />
        <Route path="invoices" element={<InvoicesModule />} />
        <Route path="notifications" element={<NotificationsModule />} />
        <Route path="reports" element={<RevenueChart data={MONTHLY_REVENUE_CHART} title="Platform-wide Revenue Analytics" />} />
        <Route path="settings" element={<ProfileSettingsModule mode="settings" />} />
      </Routes>
    </DashboardLayout>
  );
}
