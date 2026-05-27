import {
  ShieldCheck,
  BadgeCheck,
  BarChart3,
  Clock3,
  Wallet,
  BellRing,
} from "lucide-react";

import { motion } from "framer-motion";

import { Card } from "@/components/ui/card";

function FeaturesSection() {
  const features = [
    {
      title: "Secure Platform",

      icon: ShieldCheck,

      description:
        "Enterprise-level JWT authentication and secure banking infrastructure.",

      gradient: "from-blue-600/20 to-cyan-500/10",
    },

    {
      title: "Fast Approval",

      icon: BadgeCheck,

      description:
        "Loan approval workflow designed for quick processing and transparency.",

      gradient: "from-indigo-600/20 to-blue-500/10",
    },

    {
      title: "Analytics Dashboard",

      icon: BarChart3,

      description:
        "Track applications, repayments, and performance in real time.",

      gradient: "from-sky-600/20 to-blue-500/10",
    },

    {
      title: "Real-Time Tracking",

      icon: Clock3,

      description:
        "Monitor repayment schedules and application progress instantly.",

      gradient: "from-blue-700/20 to-indigo-500/10",
    },

    {
      title: "Smart Repayments",

      icon: Wallet,

      description:
        "Flexible EMI repayment management with automated status tracking.",

      gradient: "from-cyan-600/20 to-blue-500/10",
    },

    {
      title: "Instant Notifications",

      icon: BellRing,

      description:
        "Stay updated with real-time alerts for approvals and repayments.",

      gradient: "from-blue-600/20 to-slate-500/10",
    },
  ];

  return (
    <section id="features" className="relative py-28 overflow-hidden">
      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#2563eb,transparent_40%)] opacity-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* HEADER */}

        <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
          <div className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-blue-400 text-sm">
            Powerful Banking Features
          </div>

          <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight">
            Built For Modern
            <span className="block text-blue-500">Loan Management</span>
          </h2>

          <p className="text-xl text-slate-400 leading-relaxed">
            Powerful tools and secure infrastructure designed for customers,
            employees, and administrators.
          </p>
        </div>

        {/* FEATURE GRID */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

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
                  y: -8,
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
                    ${feature.gradient}
                    backdrop-blur-2xl
                    rounded-[30px]
                    p-8
                    h-full
                    text-white
                    shadow-xl
                    transition-all
                    duration-300
                    hover:border-blue-500/30
                    hover:shadow-blue-500/10

                  `}
                >
                  {/* GLOW */}

                  <div className="absolute top-0 right-0 h-32 w-32 bg-blue-500/10 blur-3xl rounded-full" />

                  <div className="relative z-10 space-y-6">
                    {/* ICON */}

                    <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    {/* TITLE */}

                    <h3 className="text-2xl font-bold leading-snug">
                      {feature.title}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="text-slate-300 leading-relaxed text-base">
                      {feature.description}
                    </p>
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

export default FeaturesSection;
