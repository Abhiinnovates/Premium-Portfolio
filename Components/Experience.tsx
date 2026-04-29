"use client";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 sm:px-12 w-full max-w-5xl mx-auto">
      <motion.h3 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-2xl font-bold tracking-tight text-white mb-12"
      >
        Experience
      </motion.h3>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative border-l border-zinc-800 pl-8 py-2 ml-2"
      >
        <span className="absolute -left-[5px] top-3 w-2.5 h-2.5 rounded-full bg-zinc-800 ring-4 ring-black"></span>
        
        <h4 className="text-lg font-semibold text-zinc-100">
          Head Intern <span className="text-zinc-500 font-normal">at Patanjali Foods Limited</span>
        </h4>
        <p className="text-sm text-zinc-500 mt-1 mb-4 font-mono">June 2024 – August 2024</p>
        
        <ul className="space-y-3 text-zinc-400 text-sm font-light">
          <li className="flex gap-3">
            <span className="text-zinc-600">―</span>
            Led a team of interns and significantly improved overall workflow efficiency.
          </li>
          <li className="flex gap-3">
            <span className="text-zinc-600">―</span>
            Coordinated complex tasks and optimized execution speed across deliverables.
          </li>
          <li className="flex gap-3">
            <span className="text-zinc-600">―</span>
            Developed strong leadership, communication, and problem-solving skills in a fast-paced environment.
          </li>
        </ul>
      </motion.div>
    </section>
  );
}