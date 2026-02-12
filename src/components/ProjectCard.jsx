import { motion } from "framer-motion"

export default function ProjectCard({ title, stack, description, link }) {
  return (
    
    <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 180 }}
        className="block bg-white p-8 rounded-2xl 
           border border-slate-200
           shadow-sm
           hover:shadow-lg hover:shadow-[var(--accent)]/10
          hover:border-[var(--accent)]

           transition-all duration-300"


>

      <h3 className="text-xl font-medium mb-3">{title}</h3>

      <p className="text-sm text-[var(--secondary-text)] mb-4">
        {stack}
      </p>

      <p className="text-[var(--secondary-text)] leading-relaxed">
        {description}
      </p>
    </motion.a>
  )
}
