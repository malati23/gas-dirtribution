import React from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Building2,
  Truck,
  ClipboardList,
  Flame,
  PackageOpen,
  FileText,
  MapPin,
  CreditCard,
  History,
  Receipt,
  Bell,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/erp/StatCard';
import { erpService } from '../../services/erpService';
import InventoryModule from '../shared/InventoryModule';
import PricingModule from '../shared/PricingModule';
import PurchaseOrdersModule from '../shared/PurchaseOrdersModule';
import PaymentsModule from '../shared/PaymentsModule';
import InvoicesModule from '../shared/InvoicesModule';
import NotificationsModule from '../shared/NotificationsModule';
import ProfileSettingsModule from '../shared/ProfileSettingsModule';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dealer', icon: LayoutDashboard, end: true },
  { label: 'My Profile', to: '/dealer/profile', icon: User },
  { label: 'Distributor Details', to: '/dealer/distributor', icon: Building2 },
  { label: 'C&F Agent Details', to: '/dealer/cnf-agent', icon: Truck },
  { label: 'Gas Booking', to: '/dealer/booking', icon: ClipboardList },
  { label: 'Domestic Gas', to: '/dealer/domestic-gas', icon: Flame },
  { label: 'Commercial Gas', to: '/dealer/commercial-gas', icon: Building2 },
  { label: 'Empty Cylinder Entry', to: '/dealer/empty-cylinders', icon: PackageOpen },
  { label: 'Purchase Orders', to: '/dealer/purchase-orders', icon: FileText },
  { label: 'Pricing', to: '/dealer/pricing', icon: MapPin },
  { label: 'Online Payments', to: '/dealer/online-payments', icon: CreditCard },
  { label: 'Payment History', to: '/dealer/payment-history', icon: History },
  { label: 'My Invoices', to: '/dealer/invoices', icon: Receipt },
  { label: 'Notifications', to: '/dealer/notifications', icon: Bell },
];

function DealerOverview() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active Bookings" value={erpService.getPurchaseOrders().length} icon={ClipboardList} />
        <StatCard title="Empty Cylinders Returned" value="310" icon={PackageOpen} accent="amber" />
        <StatCard title="Approved Payments" value="1" icon={CreditCard} accent="emerald" />
        <StatCard title="Available Invoices" value={erpService.getInvoices().length} icon={Receipt} accent="blue" />
      </div>
      <PurchaseOrdersModule title="Recent Purchase Orders & Bookings" />
    </div>
  );
}

export default function DealerDashboard() {
  return (
    <DashboardLayout title="Dealer Portal" navItems={NAV_ITEMS}>
      <Routes>
        <Route index element={<DealerOverview />} />
        <Route path="profile" element={<ProfileSettingsModule mode="profile" />} />
        <Route path="distributor" element={<div className="bg-white p-6 rounded-xl border border-slate-200 text-sm">Assigned Distributor: <strong>Bharat Gas Maharashtra Depot</strong> (DIST-MH-01)</div>} />
        <Route path="cnf-agent" element={<div className="bg-white p-6 rounded-xl border border-slate-200 text-sm">Assigned C&amp;F Agent: <strong>Patel Carrying &amp; Forwarding</strong> (CNF-MH-104)</div>} />
        <Route path="booking" element={<PurchaseOrdersModule title="Gas Booking" />} />
        <Route path="domestic-gas" element={<InventoryModule filterType="Domestic" title="Domestic Gas (14.2 kg)" canEdit={false} />} />
        <Route path="commercial-gas" element={<InventoryModule filterType="Commercial" title="Commercial Gas (19 kg / 47.5 kg)" canEdit={false} />} />
        <Route path="empty-cylinders" element={<InventoryModule title="Empty Cylinder Entry" />} />
        <Route path="purchase-orders" element={<PurchaseOrdersModule />} />
        <Route path="pricing" element={<PricingModule mode="pricing" canEdit={false} />} />
        <Route path="online-payments" element={<PaymentsModule allowSubmit />} />
        <Route path="payment-history" element={<PaymentsModule />} />
        <Route path="invoices" element={<InvoicesModule />} />
        <Route path="notifications" element={<NotificationsModule />} />
      </Routes>
    </DashboardLayout>
  );
}
