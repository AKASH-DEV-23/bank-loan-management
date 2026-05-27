import { motion } from "framer-motion";

function StatsCard({ title, value, icon: Icon, color, subtitle }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="rounded-3xl border border-white/10 bg-linear-to-br from-slate-900 to-black p-6 shadow-xl"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm">{title}</p>

          <h2 className="text-4xl font-black mt-3 text-white">{value}</h2>

          <p className="text-sm text-slate-500 mt-2">{subtitle}</p>
        </div>

        <div
          className={`

            h-14
            w-14
            rounded-2xl
            flex
            items-center
            justify-center

            ${color}

          `}
        >
          <Icon className="h-7 w-7 text-white" />
        </div>
      </div>
    </motion.div>
  );
}

export default StatsCard;
