import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import CustomerDashboard from "@/pages/customer/CustomerDashboard";
import LandingPage from "@/pages/LandingPage";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import LoanProductsPage from "@/pages/admin/LoanProductsPage";
import ApplicationsPage from "@/pages/admin/ApplicationsPage";
import MyApplicationsPage from "@/pages/customer/MyApplicationsPage";
import RepaymentsPage from "@/pages/admin/RepaymentsPage";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/register" element={<RegisterPage />} />

      <Route path="/customer/dashboard" element={<CustomerDashboard />} />

      <Route path="/admin/applications" element={<ApplicationsPage />} />

      <Route path="/customer/applications" element={<MyApplicationsPage />} />

      <Route path="/admin/repayments" element={<RepaymentsPage />} />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/loan-products"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <LoanProductsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRouter;
