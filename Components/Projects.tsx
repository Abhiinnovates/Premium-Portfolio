"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react"; 

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:text-white transition-colors cursor-pointer">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projects = [
  {
    title: "AI Agent Systems",
    description: "Built multiple AI agents using CrewAI and LangChain. Implemented task-based collaboration and designed workflow orchestration.",
    tech: ["CrewAI", "LangChain", "Python", "LLMs"],
  },
  {
    title: "AI Escrow Platform",
    description: "Designed an AI-powered transaction system and SaaS business model handling dispute resolution and transaction monitoring.",
    tech: ["System Design", "Agentic AI", "Architecture"],
  },
  {
    title: "Scalable Multi-Query AI",
    description: "Built an architecture supporting deep contextual memory, optimizing performance and scalability for high-volume queries.",
    tech: ["RAG", "Pinecone", "AWS", "Python"],
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 sm:px-12 w-full max-w-5xl mx-auto">
      <motion.h3 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-2xl font-bold tracking-tight text-white mb-12"
      >
        Projects
      </motion.h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group flex flex-col justify-between p-6 rounded-xl bg-black border border-white/5 hover:border-white/20 transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-center mb-6 text-zinc-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>
                <div className="flex gap-4">
                  <GithubIcon />
                  <ExternalLink className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>
              <h4 className="text-lg font-semibold mb-2 text-zinc-100 group-hover:text-white transition-colors">{project.title}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">{project.description}</p>
            </div>
            <ul className="flex flex-wrap gap-3 text-xs text-zinc-500 font-mono">
              {project.tech.map((tech, j) => <li key={j}>{tech}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}