import { useEffect } from "react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";

import { useRepaymentStore } from "@/store/repaymentStore";

function RepaymentsPage() {
  const { repayments, fetchRepayments, updateRepaymentStatus } =
    useRepaymentStore();

  useEffect(() => {
    fetchRepayments();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* HEADER */}

        <div>
          <h1
            className="

            text-5xl
            font-black
            text-white

          "
          >
            Repayments
          </h1>

          <p
            className="

            mt-3
            text-slate-400

          "
          >
            Manage customer repayments.
          </p>
        </div>

        {/* TABLE */}

        <div
          className="

          rounded-3xl
          border
          border-white/10

          bg-gradient-to-br
          from-slate-900
          to-black

          p-6

          overflow-x-auto

        "
        >
          <table className="w-full min-w-[900px]">
            <thead>
              <tr
                className="

                border-b
                border-white/10

                text-left

              "
              >
                <th className="py-4 text-slate-400">Customer</th>

                <th className="py-4 text-slate-400">Amount</th>

                <th className="py-4 text-slate-400">Method</th>

                <th className="py-4 text-slate-400">Date</th>

                <th className="py-4 text-slate-400">Status</th>

                <th className="py-4 text-slate-400">Actions</th>
              </tr>
            </thead>

            <tbody>
              {repayments.map((repayment) => (
                <tr
                  key={repayment.repaymentId}
                  className="

                      border-b
                      border-white/5

                    "
                >
                  <td className="py-5 text-white">{repayment.customerName}</td>

                  <td className="py-5 text-white">₹{repayment.amountPaid}</td>

                  <td className="py-5 text-white">{repayment.paymentMethod}</td>

                  <td className="py-5 text-slate-300">
                    {repayment.paymentDate}
                  </td>

                  <td className="py-5">
                    <span
                      className={`

                        px-4
                        py-2

                        rounded-full

                        text-sm
                        font-medium

                        ${
                          repayment.paymentStatus === "PAID"
                            ? "bg-green-500/20 text-green-400"
                            : repayment.paymentStatus === "FAILED"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-yellow-500/20 text-yellow-400"
                        }

                      `}
                    >
                      {repayment.paymentStatus}
                    </span>
                  </td>

                  <td className="py-5">
                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          updateRepaymentStatus(repayment.repaymentId, "PAID")
                        }
                        className="

                            px-4
                            py-2

                            rounded-xl

                            bg-green-500/20
                            text-green-400

                            hover:bg-green-500
                            hover:text-white

                            transition-all

                          "
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateRepaymentStatus(repayment.repaymentId, "FAILED")
                        }
                        className="

                            px-4
                            py-2

                            rounded-xl

                            bg-red-500/20
                            text-red-400

                            hover:bg-red-500
                            hover:text-white

                            transition-all

                          "
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default RepaymentsPage;
