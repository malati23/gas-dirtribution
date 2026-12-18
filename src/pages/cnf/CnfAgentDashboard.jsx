import React from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Building2,
  KeyRound,
  Users,
  Cylinder,
  PackageOpen,
  ClipboardList,
  PlusCircle,
  History,
  MapPin,
  CreditCard,
  Receipt,
  Bell,
  BarChart3,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/erp/StatCard';
import RevenueChart from '../../components/erp/RevenueChart';
import { useAuth } from '../../context/AuthContext';
import { erpService } from '../../services/erpService';
import { MONTHLY_REVENUE_CHART } from '../../services/mockData';
import InventoryModule from '../shared/InventoryModule';
import PricingModule from '../shared/PricingModule';
import PurchaseOrdersModule from '../shared/PurchaseOrdersModule';
import PaymentsModule from '../shared/PaymentsModule';
import InvoicesModule from '../shared/InvoicesModule';
import NotificationsModule from '../shared/NotificationsModule';
import ProfileSettingsModule from '../shared/ProfileSettingsModule';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/cnf', icon: LayoutDashboard, end: true },
  { label: 'My Profile', to: '/cnf/profile', icon: User },
  { label: 'Distributor Details', to: '/cnf/distributor-details', icon: Building2 },
  { label: 'My Distributor Code', to: '/cnf/distributor-code', icon: KeyRound },
  { label: 'Dealer Management', to: '/cnf/dealers', icon: Users },
  { label: 'Gas Inventory', to: '/cnf/inventory', icon: Cylinder },
  { label: 'Empty Cylinders', to: '/cnf/empty-cylinders', icon: PackageOpen },
  { label: 'Gas Booking', to: '/cnf/booking', icon: ClipboardList },
  { label: 'Create Purchase Order', to: '/cnf/create-po', icon: PlusCircle },
  { label: 'Purchase Order History', to: '/cnf/po-history', icon: History },
  { label: 'State-wise Pricing', to: '/cnf/pricing', icon: MapPin },
  { label: 'Payments', to: '/cnf/payments', icon: CreditCard },
  { label: 'Invoices', to: '/cnf/invoices', icon: Receipt },
  { label: 'Notifications', to: '/cnf/notifications', icon: Bell },
  { label: 'Reports', to: '/cnf/reports', icon: BarChart3 },
];

function CnfOverview() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <div className="bg-[#0B1F3A] text-white rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-blue-300 uppercase font-semibold">Unique Distributor-Linked Agent Code</p>
          <p className="text-2xl font-bold mt-1">{user?.agentCode || 'CNF-MH-104'}</p>
          <p className="text-xs text-slate-300 mt-1">Linked Distributor: {user?.distributorName || 'Bharat Gas Maharashtra Depot'} ({user?.distributorCode || 'DIST-MH-01'})</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Assigned Dealers" value={erpService.getDealers().length} icon={Users} />
        <StatCard title="Active Purchase Orders" value={erpService.getPurchaseOrders().length} icon={ClipboardList} accent="blue" />
        <StatCard title="Empty Cylinders" value="1,965" icon={PackageOpen} accent="amber" />
      </div>

      <RevenueChart data={MONTHLY_REVENUE_CHART} title="C&F Forwarding Volume" />
    </div>
  );
}

export default function CnfAgentDashboard() {
  const { user } = useAuth();
  return (
    <DashboardLayout title="C&F Agent Portal" navItems={NAV_ITEMS}>
      <Routes>
        <Route index element={<CnfOverview />} />
        <Route path="profile" element={<ProfileSettingsModule mode="profile" />} />
        <Route path="distributor-details" element={<div className="bg-white p-6 rounded-xl border border-slate-200 text-sm">Linked Distributor: <strong>{user?.distributorName || 'Bharat Gas Maharashtra Depot'}</strong> ({user?.distributorCode || 'DIST-MH-01'})</div>} />
        <Route path="distributor-code" element={<div className="bg-white p-6 rounded-xl border border-slate-200 text-sm">Your Distributor-Linked Code: <strong className="text-blue-700">{user?.agentCode || 'CNF-MH-104'}</strong></div>} />
        <Route path="dealers" element={<PurchaseOrdersModule title="Dealer Orders" />} />
        <Route path="inventory" element={<InventoryModule />} />
        <Route path="empty-cylinders" element={<InventoryModule title="Empty Cylinders" />} />
        <Route path="booking" element={<PurchaseOrdersModule title="Gas Booking" />} />
        <Route path="create-po" element={<PurchaseOrdersModule title="Create Purchase Order" />} />
        <Route path="po-history" element={<PurchaseOrdersModule title="Purchase Order History" />} />
        <Route path="pricing" element={<PricingModule mode="pricing" canEdit={false} />} />
        <Route path="payments" element={<PaymentsModule allowSubmit />} />
        <Route path="invoices" element={<InvoicesModule />} />
        <Route path="notifications" element={<NotificationsModule />} />
        <Route path="reports" element={<RevenueChart data={MONTHLY_REVENUE_CHART} title="C&F Agent Reports" />} />
      </Routes>
    </DashboardLayout>
  );
}
