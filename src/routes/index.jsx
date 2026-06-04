import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

// Lazy load pages
const Dashboard = lazy(() => import("../pages/Dashboard"));
const Leads = lazy(() => import("../pages/Leads"));
const Clients = lazy(() => import("../pages/Clients"));
const Sales = lazy(() => import("../pages/Sales"));
const Agents = lazy(() => import("../pages/Agents"));
const Recruiting = lazy(() => import("../pages/Recruiting"));
const Retention = lazy(() => import("../pages/Retention"));
const CarrierManagement = lazy(() => import("../pages/CarrierManagement"));
const Compliance = lazy(() => import("../pages/Compliance"));
const HR = lazy(() => import("../pages/HR"));
const Finance = lazy(() => import("../pages/Finance"));
const Reports = lazy(() => import("../pages/Reports"));
const Marketing = lazy(() => import("../pages/Marketing"));
const Communications = lazy(() => import("../pages/Communications"));
const Tasks = lazy(() => import("../pages/Tasks"));
const Support = lazy(() => import("../pages/Support"));
const Documents = lazy(() => import("../pages/Documents"));
const Settings = lazy(() => import("../pages/Settings"));

const LoadingFallback = () => (
  <div className="flex items-center justify-center h-full">
    <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="leads" element={<Leads />} />
          <Route path="clients" element={<Clients />} />
          <Route path="sales" element={<Sales />} />
          <Route path="agents" element={<Agents />} />
          <Route path="recruiting" element={<Recruiting />} />
          <Route path="retention" element={<Retention />} />
          <Route path="carrier-management" element={<CarrierManagement />} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="hr" element={<HR />} />
          <Route path="finance" element={<Finance />} />
          <Route path="reports" element={<Reports />} />
          <Route path="marketing" element={<Marketing />} />
          <Route path="communications" element={<Communications />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="support" element={<Support />} />
          <Route path="documents" element={<Documents />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
