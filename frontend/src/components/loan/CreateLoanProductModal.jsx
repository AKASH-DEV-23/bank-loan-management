import { useState } from "react";
import { Plus } from "lucide-react";
import { useLoanStore } from "@/store/loanStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function CreateLoanProductModal() {
  const { createLoanProduct, fetchLoanProducts } = useLoanStore();

  // 1. Move your state initialization to the very top level of the component
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    productName: "",
    interestRate: "",
    minAmount: "",
    maxAmount: "",
    tenure: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createLoanProduct(formData);
    await fetchLoanProducts();

    // 2. Clear out the form inputs AFTER successful creation
    setFormData({
      productName: "",
      interestRate: "",
      minAmount: "",
      maxAmount: "",
      tenure: "",
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="h-12 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 transition flex items-center gap-2 font-semibold text-white">
          <Plus className="h-5 w-5" />
          Create Loan
        </button>
      </DialogTrigger>

      <DialogContent className="border border-white/10 bg-[#020817] text-white rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Create Loan Product
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-6">
          <div>
            <label className="text-sm text-slate-400">Loan Name</label>
            <input
              type="text"
              placeholder="Personal Loan"
              value={formData.productName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  productName: e.target.value,
                })
              }
              className="mt-2 w-full h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-400">Interest %</label>
              <input
                type="number"
                placeholder="12"
                value={formData.interestRate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    interestRate: e.target.value,
                  })
                }
                className="mt-2 w-full h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-slate-400">Duration</label>
              <input
                type="number"
                placeholder="12"
                value={formData.tenure}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tenure: e.target.value,
                  })
                }
                className="mt-2 w-full h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-400">Minimum Amount</label>
              <input
                type="number"
                placeholder="50000"
                value={formData.minAmount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    minAmount: e.target.value,
                  })
                }
                className="mt-2 w-full h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-slate-400">Maximum Amount</label>
              <input
                type="number"
                placeholder="500000"
                value={formData.maxAmount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    maxAmount: e.target.value,
                  })
                }
                className="mt-2 w-full h-12 rounded-2xl border border-white/10 bg-black/40 px-4 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-2xl bg-blue-600 hover:bg-blue-700 transition font-semibold"
          >
            Create Product
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CreateLoanProductModal;
