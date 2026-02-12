import { motion } from "framer-motion"
import { sectionReveal } from "../utils/animations"


const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
}

export default function CoreFocus() {
  return (
    <section
      id="focus"
      className="min-h-screen flex items-center px-6 md:px-20 py-28 bg-white"

    >
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-16 tracking-tight">
            Core Focus
        </h2>
        <div className="w-16 h-0.5 bg-[var(--primary-color)] mb-12"></div>


        <div className="grid md:grid-cols-3 gap-12">

          <motion.div variants={item}>
            <h3 className="text-xl font-medium mb-4">
              LLM Systems
            </h3>
            <p className="text-[var(--secondary-text)] leading-relaxed">
              Designing retrieval-augmented and structured LLM orchestration 
              pipelines for reliable, production-grade AI applications.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h3 className="text-xl font-medium mb-4">
              Graph-Based Retrieval
            </h3>
            <p className="text-[var(--secondary-text)] leading-relaxed">
              Architecting Neo4j-powered Graph-RAG systems with role-based 
              access control and grounded contextual responses.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h3 className="text-xl font-medium mb-4">
              Secure AI Deployment
            </h3>
            <p className="text-[var(--secondary-text)] leading-relaxed">
              Building scalable AI infrastructure with backend orchestration, 
              access isolation, and deployment-ready system design.
            </p>
          </motion.div>

        </div>
      </motion.div>
    </section>
  )
}
