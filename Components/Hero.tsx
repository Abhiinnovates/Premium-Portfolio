"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 px-6 sm:px-12 w-full max-w-5xl mx-auto">
      <div className="flex flex-col items-start gap-6 w-full">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-zinc-400 tracking-widest text-xs font-semibold uppercase"
        >
          Abhishek Rathore
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white"
        >
          AI Engineer.
        </motion.h1>
        
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-500"
        >
          GenAI & Agentic Systems.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base sm:text-lg text-zinc-400 leading-relaxed mt-4 max-w-2xl font-light"
        >
          I am a software engineer specializing in building end-to-end intelligent solutions from problem framing to scalable deployment. Passionate about transforming workflows using modern AI architectures.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex gap-4 text-sm font-medium"
        >
          <a href="#projects" className="px-6 py-3 rounded-md bg-white text-black hover:bg-zinc-200 transition-colors">
            View Projects
          </a>
          <a href="#contact" className="px-6 py-3 rounded-md border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white transition-all">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}