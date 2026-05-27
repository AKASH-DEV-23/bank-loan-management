const applications = [
  {
    name: "Rahul Sharma",
    loan: "Personal",
    amount: "₹2,50,000",
    status: "Approved",
  },

  {
    name: "Akash Kumar",
    loan: "Business",
    amount: "₹8,00,000",
    status: "Pending",
  },

  {
    name: "Priya Verma",
    loan: "Home",
    amount: "₹18,00,000",
    status: "Rejected",
  },
];

function RecentApplications() {
  return (
    <div className="rounded-3xl border border-white/10 bg-linear-to-br from-slate-900 to-black p-6 shadow-xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Recent Applications</h2>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="min-w-175 w-full">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 text-sm">
              <th className="text-left py-4">Customer</th>

              <th className="text-left py-4">Loan Type</th>

              <th className="text-left py-4">Amount</th>

              <th className="text-left py-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((item, index) => (
              <tr
                key={index}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td className="py-5 text-white">{item.name}</td>

                <td className="py-5 text-slate-300">{item.loan}</td>

                <td className="py-5 text-slate-300">{item.amount}</td>

                <td className="py-5">
                  <span
                    className={`

                      px-4
                      py-2
                      rounded-full
                      text-xs
                      font-semibold

                      ${
                        item.status === "Approved"
                          ? "bg-green-500/20 text-green-400"
                          : item.status === "Pending"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                      }

                    `}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentApplications;
