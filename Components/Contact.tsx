"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 sm:px-12 w-full max-w-3xl mx-auto text-center">
      <motion.h2 
        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight"
      >
        Let's Connect.
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
        className="text-zinc-400 max-w-md mx-auto mb-12 font-light"
      >
        Whether you have a question about GenAI, want to discuss agentic workflows, or just want to say hi, my inbox is always open.
      </motion.p>

      {/* Minimalist Contact Form */}
      {/* Working Contact Form via Formspree */}
      <motion.form 
        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
        className="max-w-md mx-auto flex flex-col gap-4 text-left"
        action="https://formspree.io/f/xojygypd" 
        method="POST"
      >
        <input 
          type="text" 
          name="name" 
          required 
          placeholder="Name" 
          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 focus:bg-zinc-900 transition-all" 
        />
        <input 
          type="email" 
          name="email" 
          required 
          placeholder="Email" 
          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 focus:bg-zinc-900 transition-all" 
        />
        <textarea 
          name="message" 
          required 
          rows={4} 
          placeholder="Message" 
          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 focus:bg-zinc-900 transition-all"
        ></textarea>
        <button 
          type="submit" 
          className="w-full bg-white text-black font-medium py-3 rounded-md hover:bg-zinc-200 transition-colors mt-2 text-sm"
        >
          Send Message
        </button>
      </motion.form>

      {/* Social Links */}
      <motion.div 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
        className="flex justify-center gap-8 mt-16 text-sm font-medium"
      >
        <a href="https://github.com/Abhiinnovates" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">GitHub</a>
        <a href="https://www.linkedin.com/in/Abhiinovates" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">LinkedIn</a>
        <a href="mailto:abhishekrathore1204@gmail.com" className="text-zinc-500 hover:text-white transition-colors">Email</a>
      </motion.div>
    </section>
  );
}