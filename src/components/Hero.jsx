import { motion } from "framer-motion"


const nameText = "Tanmoy Kashyap"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-20 py-32">
      <div className="max-w-3xl text-left">

        <div className="w-12 h-0.5 bg-[var(--accent)] mb-8"></div>

        <motion.h1
          className="text-5xl md:text-7xl font-semibold tracking-tight mb-8 overflow-hidden whitespace-nowrap"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {nameText}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-xl md:text-2xl text-[var(--text-muted)] mb-6"
        >
          AI Infrastructure Builder
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="text-lg md:text-xl text-[var(--text-muted)] leading-relaxed"
        >
          Researcher in AI/ML · Assistant Professor · LLM Systems Architect
          <br />
          Designing secure, deployment-ready AI systems beyond notebooks.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="text-sm uppercase tracking-widest text-[var(--accent)] mt-12"
        >
          Building systems, not experiments
        </motion.p>

      </div>
    </section>
  )
}