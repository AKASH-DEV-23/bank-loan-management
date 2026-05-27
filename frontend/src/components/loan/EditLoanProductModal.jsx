import { useState } from "react";

import { Pencil } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useLoanStore } from "@/store/loanStore";

function EditLoanProductModal({ loan }) {
  const { updateLoanProduct, fetchLoanProducts } = useLoanStore();

  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    productName: loan.productName,

    interestRate: loan.interestRate,

    minAmount: loan.minAmount,

    maxAmount: loan.maxAmount,

    tenure: loan.tenure,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateLoanProduct(loan.loanProductId, formData);

    await fetchLoanProducts();

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition flex items-center justify-center">
          <Pencil className="h-4 w-4" />
        </button>
      </DialogTrigger>

      <DialogContent className="border border-white/10 bg-[#020817] text-white rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Edit Loan Product
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-6">
          <input
            type="text"
            value={formData.productName}
            onChange={(e) =>
              setFormData({
                ...formData,
                productName: e.target.value,
              })
            }
            className="w-full h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              value={formData.interestRate}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  interestRate: e.target.value,
                })
              }
              className="h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none"
            />

            <input
              type="number"
              value={formData.tenure}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  tenure: e.target.value,
                })
              }
              className="h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              value={formData.minAmount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  minAmount: e.target.value,
                })
              }
              className="h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none"
            />

            <input
              type="number"
              value={formData.maxAmount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  maxAmount: e.target.value,
                })
              }
              className="h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-2xl bg-blue-600 hover:bg-blue-700 transition font-semibold"
          >
            Update Product
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default EditLoanProductModal;
