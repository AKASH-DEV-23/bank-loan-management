import { useState } from "react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";

import ApplyLoanModal from "@/components/customer/ApplyLoanModal";

function CustomerDashboard() {
  const [openApplyModal, setOpenApplyModal] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* HEADER */}

        <div
          className="

          flex
          items-center
          justify-between

        "
        >
          <div>
            <h1
              className="

              text-5xl
              font-black
              text-white

            "
            >
              Customer Dashboard
            </h1>

            <p
              className="

              mt-3
              text-slate-400

            "
            >
              Manage your loans and repayments.
            </p>
          </div>

          <button
            onClick={() => setOpenApplyModal(true)}
            className="

              h-14
              px-8

              rounded-2xl

              bg-blue-600
              hover:bg-blue-700

              transition

              font-semibold

            "
          >
            Apply Loan
          </button>
        </div>

        {/* ANALYTICS */}

        <div
          className="

          grid
          grid-cols-1
          md:grid-cols-3

          gap-6

        "
        >
          <div
            className="

            rounded-3xl

            border
            border-white/10

            bg-linear-to-br
            from-slate-900
            to-black

            p-6

          "
          >
            <p className="text-slate-400">Active Loans</p>

            <h2
              className="

              mt-4

              text-5xl
              font-black

            "
            >
              3
            </h2>
          </div>

          <div
            className="

            rounded-3xl

            border
            border-white/10

            bg-linear-to-br
            from-slate-900
            to-black

            p-6

          "
          >
            <p className="text-slate-400">Pending Applications</p>

            <h2
              className="

              mt-4

              text-5xl
              font-black

            "
            >
              2
            </h2>
          </div>

          <div
            className="

            rounded-3xl

            border
            border-white/10

            bg-linear-to-br
            from-slate-900
            to-black

            p-6

          "
          >
            <p className="text-slate-400">Total Due</p>

            <h2
              className="

              mt-4

              text-5xl
              font-black

            "
            >
              ₹24K
            </h2>
          </div>
        </div>
      </div>

      <ApplyLoanModal open={openApplyModal} setOpen={setOpenApplyModal} />
    </DashboardLayout>
  );
}

export default CustomerDashboard;
