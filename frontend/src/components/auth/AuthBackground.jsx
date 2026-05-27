import { Landmark, ShieldCheck, Wallet } from "lucide-react";
import { motion } from "framer-motion";

function AuthBackground() {
  return (
    <div className="hidden lg:flex relative flex-1 overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-linear-to-br from-blue-950 via-black to-slate-950" />

      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,#2563eb,transparent_35%)]" />

      <div className="relative z-10 flex flex-col justify-center px-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-2xl shadow-blue-500/30">
              <Landmark className="h-8 w-8" />
            </div>

            <div>
              <h1 className="text-5xl font-black tracking-tight">
                FINOVA LOAN
              </h1>

              <p className="text-blue-400 text-lg mt-1">
                Smart Banking & Loan Management
              </p>
            </div>
          </div>

          <div className="space-y-4 max-w-xl">
            <h2 className="text-4xl font-bold leading-tight">
              Manage Loans.
              <br />
              Track EMIs.
              <br />
              Grow Financially.
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed">
              A modern digital banking platform for customers, employees, and
              administrators to manage loans, repayments, analytics, and
              approvals efficiently.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <ShieldCheck className="h-8 w-8 text-blue-400 mb-4" />
              <h3 className="font-semibold text-lg">Secure Access</h3>
              <p className="text-sm text-slate-400 mt-2">
                JWT authentication with secure sessions.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <Wallet className="h-8 w-8 text-blue-400 mb-4" />
              <h3 className="font-semibold text-lg">Smart Repayments</h3>
              <p className="text-sm text-slate-400 mt-2">
                Track EMIs and repayment schedules easily.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <Landmark className="h-8 w-8 text-blue-400 mb-4" />
              <h3 className="font-semibold text-lg">Loan Analytics</h3>
              <p className="text-sm text-slate-400 mt-2">
                Powerful dashboards for all roles.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AuthBackground;
