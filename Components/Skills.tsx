"use client";
import { motion } from "framer-motion";

const skillCategories = [
  { title: "AI / GenAI", skills: ["OpenAI", "Claude", "Gemini", "LangChain", "CrewAI", "LangGraph", "RAG Systems", "Prompt Engineering"] },
  { title: "Cloud & Platforms", skills: ["AWS", "Azure AI", "Google Cloud"] },
  { title: "Data & Systems", skills: ["Pinecone", "FAISS", "SQL", "NoSQL", "Data Pipelines"] },
  { title: "Languages & Tools", skills: ["Python", "TypeScript", "Docker", "CI/CD", "Git"] }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 sm:px-12 w-full max-w-5xl mx-auto">
      <motion.h3 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-2xl font-bold tracking-tight text-white mb-12"
      >
        Expertise
      </motion.h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col gap-4"
          >
            <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">{category.title}</h4>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, j) => (
                <span key={j} className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 font-medium hover:border-zinc-600 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}