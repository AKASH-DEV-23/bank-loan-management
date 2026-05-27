import { ArrowRight } from "lucide-react";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

function CtaSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#2563eb,transparent_40%)] opacity-20" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{
            once: true,
          }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-linear-to-br from-blue-950 via-black to-slate-950 p-12 md:p-20 text-center shadow-2xl"
        >
          {/* GLOW */}

          <div className="absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-blue-400 text-sm">
              Get Started Today
            </div>

            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Start Managing Loans
              <span className="block text-blue-500">Smarter & Faster</span>
            </h2>

            <p className="text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto">
              Join thousands of customers and businesses using FINOVA LOAN to
              manage applications, repayments, approvals, and analytics
              effortlessly.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center pt-4">
              <Button className="h-14 px-10 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-semibold">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                className="h-14 px-10 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 text-lg"
              >
                Explore Features
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CtaSection;
