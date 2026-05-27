import { useEffect } from "react";

import DashboardLayout from "@/components/dashboard/DashboardLayout";

import { useApplicationStore } from "@/store/applicationStore";

function MyApplicationsPage() {
  const { applications, fetchMyApplications } = useApplicationStore();

  useEffect(() => {
    fetchMyApplications();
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
            My Applications
          </h1>

          <p
            className="

            mt-3
            text-slate-400

          "
          >
            Track all your loan applications.
          </p>
        </div>

        {/* GRID */}

        <div
          className="

          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3

          gap-6

        "
        >
          {applications.map((app) => (
            <div
              key={app.applicationId}
              className="

                  rounded-3xl

                  border
                  border-white/10

                  bg-gradient-to-br
                  from-slate-900
                  to-black

                  p-6

                "
            >
              {/* TOP */}

              <div
                className="

                  flex
                  items-start
                  justify-between

                "
              >
                <div>
                  <h2
                    className="

                      text-2xl
                      font-bold
                      text-white

                    "
                  >
                    {app.loanProductName}
                  </h2>

                  <p
                    className="

                      mt-2
                      text-slate-400

                    "
                  >
                    Applied on {app.applicationDate}
                  </p>
                </div>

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
              </div>

              {/* BODY */}

              <div className="mt-8">
                <p className="text-slate-400">Loan Amount</p>

                <h2
                  className="

                    mt-3

                    text-4xl
                    font-black
                    text-white

                  "
                >
                  ₹{app.loanAmount}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default MyApplicationsPage;
