import { useEffect } from "react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";

import { useApplicationStore } from "@/store/applicationStore";

function ApplicationsPage() {
  const { applications, fetchAllApplications, updateApplicationStatus } =
    useApplicationStore();

  useEffect(() => {
    fetchAllApplications();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* PAGE HEADER */}

        <div>
          <h1
            className="

            text-5xl
            font-black
            text-white

          "
          >
            Loan Applications
          </h1>

          <p
            className="

            mt-3
            text-slate-400

          "
          >
            Review and manage customer applications.
          </p>
        </div>

        {/* TABLE CARD */}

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
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr
                  className="

                  border-b
                  border-white/10

                  text-left
                  text-slate-400

                "
                >
                  <th className="py-4">Customer</th>

                  <th>Loan Product</th>

                  <th>Amount</th>

                  <th>Status</th>

                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((app) => (
                  <tr
                    key={app.applicationId}
                    className="

                        border-b
                        border-white/5

                      "
                  >
                    <td className="py-5">{app.customerName}</td>

                    <td>{app.loanProductName}</td>

                    <td>₹{app.loanAmount}</td>

                    <td>{app.tenure} Months</td>

                    <td>
                      <span
                        className={`

                          px-4
                          py-2

                          rounded-full

                          text-sm
                          font-medium

                          ${
                            app.approvalStatus === "APPROVED"
                              ? "bg-green-500/20 text-green-400"
                              : app.approvalStatus === "REJECTED"
                                ? "bg-red-500/20 text-red-400"
                                : "bg-yellow-500/20 text-yellow-400"
                          }

                        `}
                      >
                        {app.approvalStatus}
                      </span>
                    </td>

                    <td>
                      <div className="flex gap-3">
                        <button
                          onClick={() =>
                            updateApplicationStatus(
                              app.applicationId,
                              "APPROVED",
                            )
                          }
                          className="

                              rounded-xl

                              bg-green-500/20

                              px-4
                              py-2

                              text-sm
                              text-green-400

                              hover:bg-green-500
                              hover:text-white

                              transition

                            "
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateApplicationStatus(
                              app.applicationId,
                              "REJECTED",
                            )
                          }
                          className="

                              rounded-xl

                              bg-red-500/20

                              px-4
                              py-2

                              text-sm
                              text-red-400

                              hover:bg-red-500
                              hover:text-white

                              transition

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
      </div>
    </DashboardLayout>
  );
}

export default ApplicationsPage;
