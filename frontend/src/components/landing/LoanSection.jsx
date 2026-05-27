import {
  Wallet,
  Building2,
  BriefcaseBusiness,
  Car,
  GraduationCap,
  Home,
} from "lucide-react";

import { motion } from "framer-motion";

import { Card } from "@/components/ui/card";

function LoanSection() {
  const loans = [
    {
      title: "Personal Loan",

      icon: Wallet,

      description:
        "Quick approval loans for personal expenses with flexible repayment options.",

      rate: "10.5% Interest",

      gradient: "from-blue-600/20 to-cyan-500/10",
    },

    {
      title: "Business Loan",

      icon: BriefcaseBusiness,

      description:
        "Expand and scale your business with secure financing solutions.",

      rate: "9.2% Interest",

      gradient: "from-indigo-600/20 to-blue-500/10",
    },

    {
      title: "Home Loan",

      icon: Home,

      description:
        "Affordable home loans with long-term EMI support and low rates.",

      rate: "8.7% Interest",

      gradient: "from-sky-600/20 to-indigo-500/10",
    },

    {
      title: "Car Loan",

      icon: Car,

      description:
        "Drive your dream vehicle with easy approval and smart EMI plans.",

      rate: "9.5% Interest",

      gradient: "from-cyan-600/20 to-blue-500/10",
    },

    {
      title: "Education Loan",

      icon: GraduationCap,

      description:
        "Invest in your future with student-friendly repayment structures.",

      rate: "7.9% Interest",

      gradient: "from-blue-700/20 to-indigo-500/10",
    },

    {
      title: "Property Loan",

      icon: Building2,

      description:
        "Secure funding for commercial and residential property investments.",

      rate: "8.9% Interest",

      gradient: "from-blue-600/20 to-slate-500/10",
    },
  ];

  return (
    <section id="loans" className="relative py-28 overflow-hidden">
      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#2563eb,transparent_35%)] opacity-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER */}

        <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
          <div className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-blue-400 text-sm">
            Flexible Loan Solutions
          </div>

          <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight">
            Loans Designed
            <span className="block text-blue-500">For Every Need</span>
          </h2>

          <p className="text-xl text-slate-400 leading-relaxed">
            Choose from a wide range of smart financing solutions tailored for
            individuals and businesses.
          </p>
        </div>

        {/* LOAN GRID */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loans.map((loan, index) => {
            const Icon = loan.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
              >
                <Card
                  className={`
                    bg-transparent
                    relative
                    overflow-hidden
                    border
                    border-white/10
                    bg-linear-to-br
                    ${loan.gradient}
                    backdrop-blur-2xl
                    rounded-[30px]
                    p-8
                    h-full
                    text-white
                    transition-all
                    duration-300
                    hover:border-blue-500/30
                    hover:shadow-2xl
                    hover:shadow-blue-500/10

                  `}
                >
                  {/* GLOW */}

                  <div className="absolute top-0 right-0 h-40 w-40 bg-blue-500/10 blur-3xl rounded-full" />

                  <div className="relative z-10 space-y-6">
                    {/* ICON */}

                    <div className="flex items-center justify-between">
                      <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
                        <Icon className="h-8 w-8 text-white" />
                      </div>

                      <span className="rounded-full bg-blue-500/10 border border-blue-500/20 px-4 py-1 text-sm text-blue-400">
                        {loan.rate}
                      </span>
                    </div>

                    {/* TITLE */}

                    <div className="space-y-3">
                      <h3 className="text-3xl font-bold">{loan.title}</h3>

                      <p className="text-slate-300 leading-relaxed">
                        {loan.description}
                      </p>
                    </div>

                    {/* BUTTON */}

                    <button className="mt-4 w-full rounded-2xl bg-white/10 border border-white/10 py-3 text-sm font-medium hover:bg-blue-600 transition-all duration-300">
                      Apply Now
                    </button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default LoanSection;
