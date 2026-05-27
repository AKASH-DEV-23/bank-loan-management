import DashboardLayout from "@/components/dashboard/DashboardLayout";

import StatsCard from "@/components/dashboard/StatsCard";

import DashboardChart from "@/components/dashboard/DashboardChart";

import RecentApplications from "@/components/dashboard/RecentApplications";

import { Wallet, FileText, CheckCircle, XCircle } from "lucide-react";

function AdminDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* HEADER */}

        <div>
          <h1 className="text-4xl font-black text-white">Dashboard Overview</h1>

          <p className="text-slate-400 mt-2">
            Monitor loans, applications, repayments, and analytics.
          </p>
        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatsCard
            title="Total Loans"
            value="₹24.5M"
            subtitle="Total loans issued"
            icon={Wallet}
            color="bg-blue-600"
          />

          <StatsCard
            title="Applications"
            value="128"
            subtitle="Loan applications"
            icon={FileText}
            color="bg-yellow-500"
          />

          <StatsCard
            title="Approved"
            value="94"
            subtitle="Approved applications"
            icon={CheckCircle}
            color="bg-green-600"
          />

          <StatsCard
            title="Rejected"
            value="32"
            subtitle="Rejected applications"
            icon={XCircle}
            color="bg-red-600"
          />
        </div>

        {/* CHART + TABLE */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <DashboardChart />
          </div>

          <div>
            <RecentApplications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;
