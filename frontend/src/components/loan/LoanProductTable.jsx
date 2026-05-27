import { Trash2 } from "lucide-react";
import EditLoanProductModal from "./EditLoanProductModal";
import { useLoanStore } from "@/store/loanStore";
import { useState } from "react";

function LoanProductTable() {
  const { loanProducts, deleteLoanProduct } = useLoanStore();
  const [search, setSearch] = useState("");

  const filteredProducts = loanProducts.filter((loan) =>
    loan.productName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="rounded-3xl border border-white/10 bg-linear-to-br from-slate-900 to-black p-6 shadow-xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Loan Products</h2>
          <p className="text-slate-400 mt-1">
            Manage all available loan products.
          </p>
        </div>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search loan products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none text-white"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 text-sm">
              <th className="text-left py-4">Name</th>
              <th className="text-left py-4">Interest</th>
              <th className="text-left py-4">Min Amount</th>
              <th className="text-left py-4">Max Amount</th>
              <th className="text-left py-4">Duration</th>
              <th className="text-left py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((loan) => (
              <tr
                key={loan.loanProductId}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td className="py-5 text-white">{loan.productName}</td>
                <td className="py-5 text-slate-300">{loan.interestRate}%</td>
                <td className="py-5 text-slate-300">₹{loan.minAmount}</td>
                <td className="py-5 text-slate-300">₹{loan.maxAmount}</td>
                <td className="py-5 text-slate-300">{loan.tenure} Months</td>

                {/* JUST ONE CLEAN ACTIONS COLUMN */}
                <td className="py-5">
                  <div className="flex gap-3">
                    <EditLoanProductModal loan={loan} />
                    <button
                      onClick={() => deleteLoanProduct(loan.loanProductId)}
                      className="h-10 w-10 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition flex items-center justify-center"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LoanProductTable;
