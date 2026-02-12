import { motion } from "framer-motion"
import { sectionReveal } from "../utils/animations"


const slideUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="min-h-screen flex items-center px-6 md:px-20 py-28 bg-white"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionReveal}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
          Leadership & Impact
        </h2>

        <div className="w-16 h-0.5 bg-[var(--primary-color)] mb-12"></div>

        <p className="text-lg leading-relaxed text-[var(--secondary-text)] mb-6">
          Mentoring and guiding over 140 undergraduate students in AI/ML system development,
          emphasizing production-ready architecture and applied machine learning workflows.
        </p>

        <p className="text-lg leading-relaxed text-[var(--secondary-text)] mb-6">
          Leading two focused AI/ML research groups exploring Graph-RAG systems,
          computer vision pipelines, and scalable LLM-based applications.
        </p>

        <p className="text-lg leading-relaxed text-[var(--secondary-text)]">
          Bridging research and engineering by building structured AI systems
          that extend beyond experimental notebooks into deployment-oriented infrastructure.
        </p>
      </motion.div>
    </section>
  )
}
