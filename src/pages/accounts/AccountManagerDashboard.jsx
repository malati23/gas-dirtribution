import React from 'react';
import { Route, Routes } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  History,
  Scale,
  Receipt,
  BarChart3,
} from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatCard from '../../components/erp/StatCard';
import RevenueChart from '../../components/erp/RevenueChart';
import { erpService } from '../../services/erpService';
import { MONTHLY_REVENUE_CHART } from '../../services/mockData';
import { formatCurrency } from '../../utils/formatters';
import PaymentsModule from '../shared/PaymentsModule';
import InvoicesModule from '../shared/InvoicesModule';
import NotificationsModule from '../shared/NotificationsModule';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/accounts', icon: LayoutDashboard, end: true },
  { label: 'Pending Payments', to: '/accounts/pending', icon: Clock },
  { label: 'Payment Verification', to: '/accounts/verification', icon: ShieldCheck },
  { label: 'Approved Payments', to: '/accounts/approved', icon: CheckCircle2 },
  { label: 'Rejected Payments', to: '/accounts/rejected', icon: XCircle },
  { label: 'Transaction History', to: '/accounts/history', icon: History },
  { label: 'Payment Reconciliation', to: '/accounts/reconciliation', icon: Scale },
  { label: 'Domestic Bills', to: '/accounts/domestic-bills', icon: Receipt },
  { label: 'Commercial Bills', to: '/accounts/commercial-bills', icon: Receipt },
  { label: 'Financial Reports', to: '/accounts/reports', icon: BarChart3 },
];

function AccountsOverview() {
  const payments = erpService.getPayments();
  const pending = payments.filter((p) => p.status === 'Pending');
  const approved = payments.filter((p) => p.status === 'Approved');
  const approvedSum = approved.reduce((a, b) => a + b.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Pending Verification" value={pending.length} icon={Clock} accent="amber" />
        <StatCard title="Approved Payments" value={approved.length} icon={CheckCircle2} accent="emerald" />
        <StatCard title="Verified Collection" value={formatCurrency(approvedSum)} icon={ShieldCheck} accent="blue" />
        <StatCard title="Total Transactions" value={payments.length} icon={History} />
      </div>
      <PaymentsModule filterStatus="Pending" canVerify />
    </div>
  );
}

export default function AccountManagerDashboard() {
  return (
    <DashboardLayout title="Account Manager" navItems={NAV_ITEMS}>
      <Routes>
        <Route index element={<AccountsOverview />} />
        <Route path="pending" element={<PaymentsModule filterStatus="Pending" canVerify />} />
        <Route path="verification" element={<PaymentsModule filterStatus="Pending" canVerify />} />
        <Route path="approved" element={<PaymentsModule filterStatus="Approved" />} />
        <Route path="rejected" element={<PaymentsModule filterStatus="Rejected" />} />
        <Route path="history" element={<PaymentsModule canVerify />} />
        <Route path="reconciliation" element={<PaymentsModule canVerify />} />
        <Route path="domestic-bills" element={<InvoicesModule filterType="Domestic" />} />
        <Route path="commercial-bills" element={<InvoicesModule filterType="Commercial" />} />
        <Route path="reports" element={<RevenueChart data={MONTHLY_REVENUE_CHART} title="Financial Reconciliation Reports" />} />
        <Route path="notifications" element={<NotificationsModule />} />
      </Routes>
    </DashboardLayout>
  );
}
