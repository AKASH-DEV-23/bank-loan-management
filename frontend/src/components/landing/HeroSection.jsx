import { ArrowRight, BadgeCheck, BarChart3, Wallet } from "lucide-react";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { Card } from "@/components/ui/card";

function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2563eb,transparent_35%)] opacity-20" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-blue-400">
            <BadgeCheck className="h-4 w-4" />
            Trusted by thousands of customers
          </div>

          <div className="space-y-6">
            <h1 className="text-6xl lg:text-7xl font-black leading-tight text-white">
              Smart Financing
              <span className="block text-blue-500">For Your Future</span>
            </h1>

            <p className="text-xl leading-relaxed text-slate-400 max-w-2xl">
              Modern banking and loan management system for customers,
              employees, and administrators with smart repayment tracking and
              analytics.
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            <Link to="/register">
              <Button
                size="lg"
                className="h-14 px-8 text-lg bg-blue-600 hover:bg-blue-700"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg border-white/20 bg-white/5 text-white hover:bg-white/10"
            >
              Explore Loans
            </Button>
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full" />

          <Card className="relative border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[32px] p-8 text-white shadow-2xl shadow-blue-900/20">
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400">Total Loans Processed</p>

                  <h2 className="text-5xl font-black mt-3">₹24.5M</h2>
                </div>

                <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center">
                  <Wallet className="h-8 w-8" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p className="text-slate-400">Active Users</p>

                  <h3 className="text-4xl font-bold mt-3">12K+</h3>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p className="text-slate-400">Success Rate</p>

                  <h3 className="text-4xl font-bold mt-3">98%</h3>
                </div>
              </div>

              <div className="rounded-3xl bg-linear-to-r from-blue-600 to-blue-500 p-8">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <BarChart3 className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold">Smart EMI Tracking</h3>

                    <p className="text-blue-100 mt-1">
                      Real-time repayment monitoring and analytics.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
