import { useEffect, useState } from "react";

import { X } from "lucide-react";

import { useLoanStore } from "@/store/loanStore";

import { useApplicationStore } from "@/store/applicationStore";

function ApplyLoanModal({ open, setOpen }) {
  const { loanProducts, fetchLoanProducts } = useLoanStore();

  const { applyLoan } = useApplicationStore();

  const [formData, setFormData] = useState({
    loanProductId: "",
    loanAmount: "",
    tenure: "",
  });

  useEffect(() => {
    fetchLoanProducts();
  }, []);

  const selectedLoan = loanProducts.find(
    (loan) => loan.loanProductId === Number(formData.loanProductId),
  );

  const calculateEMI = () => {
    if (!selectedLoan || !formData.loanAmount || !formData.tenure) {
      return 0;
    }

    const P = Number(formData.loanAmount);

    const R = selectedLoan.interestRate / 12 / 100;

    const N = Number(formData.tenure);

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

    return emi.toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await applyLoan(formData);

    setOpen(false);

    setFormData({
      loanProductId: "",
      loanAmount: "",
      tenure: "",
    });
  };

  if (!open) return null;

  return (
    <div
      className="

      fixed
      inset-0
      z-50

      bg-black/70
      backdrop-blur-sm

      flex
      items-center
      justify-center

      p-4

    "
    >
      <div
        className="

        w-full
        max-w-2xl

        rounded-3xl

        border
        border-white/10

        bg-[#020817]

        p-8

      "
      >
        {/* HEADER */}

        <div
          className="

          flex
          items-center
          justify-between

          mb-8

        "
        >
          <div>
            <h2
              className="

              text-3xl
              font-black
              text-white

            "
            >
              Apply Loan
            </h2>

            <p className="text-slate-400 mt-2">Apply for a loan instantly.</p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="

              h-10
              w-10

              rounded-xl

              bg-white/5

              flex
              items-center
              justify-center

            "
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* LOAN PRODUCT */}

          <div>
            <label
              className="

              text-sm
              text-slate-400

            "
            >
              Loan Product
            </label>

            <select
              value={formData.loanProductId}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  loanProductId: e.target.value,
                })
              }
              className="

                mt-2

                h-14
                w-full

                rounded-2xl

                border
                border-white/10

                bg-black/40

                px-4

                outline-none

              "
            >
              <option value="">Select Loan</option>

              {loanProducts.map((loan) => (
                <option key={loan.loanProductId} value={loan.loanProductId}>
                  {loan.productName}
                </option>
              ))}
            </select>
          </div>

          {/* AMOUNT */}

          <div>
            <label
              className="

              text-sm
              text-slate-400

            "
            >
              Loan Amount
            </label>

            <input
              type="number"
              value={formData.loanAmount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  loanAmount: e.target.value,
                })
              }
              className="

                mt-2

                h-14
                w-full

                rounded-2xl

                border
                border-white/10

                bg-black/40

                px-4

                outline-none

              "
            />
          </div>

          {/* TENURE */}

          <div>
            <label
              className="

              text-sm
              text-slate-400

            "
            >
              Tenure (Months)
            </label>

            <input
              type="number"
              value={formData.tenure}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  tenure: e.target.value,
                })
              }
              className="

                mt-2

                h-14
                w-full

                rounded-2xl

                border
                border-white/10

                bg-black/40

                px-4

                outline-none

              "
            />
          </div>

          {/* EMI CARD */}

          {selectedLoan && formData.loanAmount && formData.tenure && (
            <div
              className="

                rounded-3xl

                border
                border-blue-500/20

                bg-blue-500/10

                p-6

              "
            >
              <p className="text-slate-400">Estimated EMI</p>

              <h2
                className="

                  mt-3

                  text-4xl
                  font-black

                  text-white

                "
              >
                ₹{calculateEMI()}
              </h2>

              <p
                className="

                  mt-2
                  text-sm
                  text-slate-400

                "
              >
                Monthly repayment estimate
              </p>
            </div>
          )}

          {/* BUTTON */}

          <button
            type="submit"
            className="

              h-14
              w-full

              rounded-2xl

              bg-blue-600
              hover:bg-blue-700

              transition

              font-semibold

            "
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default ApplyLoanModal;
