import { motion } from "framer-motion"
import { sectionReveal } from "../utils/animations"


const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } }
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center px-6 md:px-20 py-28 bg-slate-50"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionReveal}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
          Let’s Build Intelligent Infrastructure
        </h2>

        <div className="w-16 h-0.5 bg-[var(--primary-color)] mx-auto mb-12"></div>

        <p className="text-lg text-[var(--secondary-text)] mb-10 leading-relaxed">
          Open to collaborations, research discussions, and AI system architecture projects.
          If you're building serious AI infrastructure — let's connect.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6 text-lg">

        <a
        href="mailto:Tanmoykashyap331@gmail.com"
        className="px-8 py-3 border border-slate-300 rounded-xl 
           hover:border-[var(--primary-color)] 
           hover:text-[var(--primary-color)]
           hover:shadow-md
           transition-all duration-300"

        >
        Email Me
        </a>


        <a
        href="mailto:Tanmoykashyap331@gmail.com"
        className="px-8 py-3 border border-slate-300 rounded-xl 
           hover:border-[var(--primary-color)] 
           hover:text-[var(--primary-color)]
           hover:shadow-md
           transition-all duration-300"

        >
            GitHub
          </a>

        </div>
      </motion.div>
    </section>
  )
}
