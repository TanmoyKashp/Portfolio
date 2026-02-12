import { motion } from "framer-motion"
import ProjectCard from "./ProjectCard"
import { sectionReveal } from "../utils/animations"


const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center px-6 md:px-20 py-28 bg-slate-50">     <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        
        className="max-w-6xl mx-auto ws-full"
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-16 tracking-tight">
          Selected Projects
        </h2>
        <div className="w-16 h-0.5 bg-[var(--primary-color)] mb-12"></div>


        <div className="grid md:grid-cols-2 gap-10">

          <ProjectCard
            title="OrgAgent – Graph-RAG AI Infrastructure"
            stack="Python · FastAPI · Neo4j · LLM APIs · Docker"
            description="Institutional AI assistant built with graph-based retrieval, role-based access control, and structured LLM orchestration."
            link="https://github.com/TanmoyKashp"
          />

          <ProjectCard
            title="LLM Research Assistant"
            stack="Python · RAG · Prompt Engineering"
            description="AI-driven research workflow assistant implementing retrieval grounding and structured output pipelines."
            link="https://github.com/TanmoyKashp"
          />

          <ProjectCard
            title="False Smut Detection (YOLO + Eigen-CAM)"
            stack="PyTorch · Computer Vision · Explainable AI"
            description="Lightweight object detection framework with interpretability for agricultural disease detection."
            link="https://github.com/TanmoyKashp"
          />

          <ProjectCard
            title="Academic Workflow Chrome Extension"
            stack="JavaScript · Chrome APIs · DOM Automation"
            description="Browser-based automation tool to streamline repetitive academic form-filling tasks."
            link="https://github.com/TanmoyKashp"
          />

        </div>
      </motion.div>
    </section>
  )
}
