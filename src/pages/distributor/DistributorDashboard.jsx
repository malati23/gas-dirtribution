import React from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Truck,
  Users,
  Cylinder,
  Flame,
  Building2,
  PackageOpen,
  ClipboardList,
  FileText,
  Landmark,
  MapPin,
  Percent,
  CreditCard,
  Wallet,
  Receipt,
  Bell,
  BarChart3,
  Settings,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/erp/StatCard';
import RevenueChart from '../../components/erp/RevenueChart';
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
  { label: 'Dashboard', to: '/distributor', icon: LayoutDashboard, end: true },
  { label: 'My Profile', to: '/distributor/profile', icon: User },
  { label: 'C&F Agents', to: '/distributor/cnf-agents', icon: Truck },
  { label: 'Dealers', to: '/distributor/dealers', icon: Users },
  { label: 'Gas Inventory', to: '/distributor/inventory', icon: Cylinder },
  { label: 'Domestic Gas', to: '/distributor/domestic-gas', icon: Flame },
  { label: 'Commercial Gas', to: '/distributor/commercial-gas', icon: Building2 },
  { label: 'Empty Cylinders', to: '/distributor/empty-cylinders', icon: PackageOpen },
  { label: 'Gas Bookings', to: '/distributor/bookings', icon: ClipboardList },
  { label: 'Purchase Orders', to: '/distributor/purchase-orders', icon: FileText },
  { label: 'Government Rates', to: '/distributor/govt-rates', icon: Landmark },
  { label: 'State-wise Pricing', to: '/distributor/state-pricing', icon: MapPin },
  { label: 'Discount Management', to: '/distributor/discounts', icon: Percent },
  { label: 'Payment Management', to: '/distributor/payments', icon: CreditCard },
  { label: 'Account Section', to: '/distributor/accounts', icon: Wallet },
  { label: 'Domestic Invoices', to: '/distributor/domestic-invoices', icon: Receipt },
  { label: 'Commercial Invoices', to: '/distributor/commercial-invoices', icon: Receipt },
  { label: 'Notifications', to: '/distributor/notifications', icon: Bell },
  { label: 'Reports', to: '/distributor/reports', icon: BarChart3 },
  { label: 'Settings', to: '/distributor/settings', icon: Settings },
];

function DistributorOverview() {
  const inv = erpService.getInventory();
  const fullTotal = inv.reduce((a, b) => a + b.fullCylinders, 0);
  const emptyTotal = inv.reduce((a, b) => a + b.emptyCylinders, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Available Full Cylinders" value={fullTotal.toLocaleString()} icon={Cylinder} accent="emerald" />
        <StatCard title="Empty Cylinders" value={emptyTotal.toLocaleString()} icon={PackageOpen} accent="amber" />
        <StatCard title="Active C&F Agents" value={erpService.getCnfAgents().length} icon={Truck} />
        <StatCard title="Registered Dealers" value={erpService.getDealers().length} icon={Users} />
      </div>
      <RevenueChart data={MONTHLY_REVENUE_CHART} title="Distributor Revenue Analytics" />
    </div>
  );
}

export default function DistributorDashboard() {
  return (
    <DashboardLayout title="Distributor Portal" navItems={NAV_ITEMS}>
      <Routes>
        <Route index element={<DistributorOverview />} />
        <Route path="profile" element={<ProfileSettingsModule mode="profile" />} />
        <Route path="cnf-agents" element={<InventoryModule title="C&F Agent Stock Overview" canEdit={false} />} />
        <Route path="dealers" element={<PurchaseOrdersModule title="Dealer Bookings & Orders" canApprove />} />
        <Route path="inventory" element={<InventoryModule />} />
        <Route path="domestic-gas" element={<InventoryModule filterType="Domestic" title="Domestic Gas Inventory (14.2 kg)" />} />
        <Route path="commercial-gas" element={<InventoryModule filterType="Commercial" title="Commercial Gas Inventory (19 kg / 47.5 kg)" />} />
        <Route path="empty-cylinders" element={<InventoryModule title="Empty Cylinder Ledger" />} />
        <Route path="bookings" element={<PurchaseOrdersModule title="Gas Bookings" canApprove />} />
        <Route path="purchase-orders" element={<PurchaseOrdersModule canApprove />} />
        <Route path="govt-rates" element={<PricingModule mode="pricing" canEdit={false} />} />
        <Route path="state-pricing" element={<PricingModule mode="pricing" />} />
        <Route path="discounts" element={<PricingModule mode="discounts" />} />
        <Route path="payments" element={<PaymentsModule />} />
        <Route path="accounts" element={<PaymentsModule />} />
        <Route path="domestic-invoices" element={<InvoicesModule filterType="Domestic" />} />
        <Route path="commercial-invoices" element={<InvoicesModule filterType="Commercial" />} />
        <Route path="notifications" element={<NotificationsModule />} />
        <Route path="reports" element={<RevenueChart data={MONTHLY_REVENUE_CHART} title="Distributor Reports" />} />
        <Route path="settings" element={<ProfileSettingsModule mode="settings" />} />
      </Routes>
    </DashboardLayout>
  );
}
