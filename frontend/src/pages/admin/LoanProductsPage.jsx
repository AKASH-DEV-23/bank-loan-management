import { useEffect } from "react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";

import LoanProductTable from "@/components/loan/LoanProductTable";

import { useLoanStore } from "@/store/loanStore";

import CreateLoanProductModal from "@/components/loan/CreateLoanProductModal";

function LoanProductsPage() {
  const { fetchLoanProducts } = useLoanStore();

  useEffect(() => {
    fetchLoanProducts();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-black text-white">Loan Products</h1>

          <p className="text-slate-400 mt-2">
            Create and manage loan products.
          </p>
        </div>

        <div className="flex justify-end">
          <CreateLoanProductModal />
        </div>

        <LoanProductTable />
      </div>
    </DashboardLayout>
  );
}

export default LoanProductsPage;
