import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ROLES } from './services/mockData';
import ProtectedRoute from './routes/ProtectedRoute';

// Public Website
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import FeaturesPage from './pages/public/FeaturesPage';
import SolutionsPage from './pages/public/SolutionsPage';
import PricingPage from './pages/public/PricingPage';
import ContactPage from './pages/public/ContactPage';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import OtpVerificationPage from './pages/auth/OtpVerificationPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Role Dashboards
import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';
import DistributorDashboard from './pages/distributor/DistributorDashboard';
import CnfAgentDashboard from './pages/cnf/CnfAgentDashboard';
import DealerDashboard from './pages/dealer/DealerDashboard';
import AccountManagerDashboard from './pages/accounts/AccountManagerDashboard';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Website (Default Entry) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Auth Pages inside Public Shell */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register/distributor" element={<RegisterPage type="distributor" />} />
            <Route path="/register/cnf" element={<RegisterPage type="cnf" />} />
            <Route path="/register/dealer" element={<RegisterPage type="dealer" />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/verify-otp" element={<OtpVerificationPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>

          {/* Role-Based Protected Dashboards */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRole={ROLES.SUPER_ADMIN}>
                <SuperAdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/distributor/*"
            element={
              <ProtectedRoute allowedRole={ROLES.DISTRIBUTOR}>
                <DistributorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cnf/*"
            element={
              <ProtectedRoute allowedRole={ROLES.CNF_AGENT}>
                <CnfAgentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dealer/*"
            element={
              <ProtectedRoute allowedRole={ROLES.DEALER}>
                <DealerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/accounts/*"
            element={
              <ProtectedRoute allowedRole={ROLES.ACCOUNT_MANAGER}>
                <AccountManagerDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
