"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/70 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-12 py-5 flex justify-between items-center">
        <a href="#about" className="text-xl font-bold tracking-tighter text-white">
          A<span className="text-zinc-500">.</span>R<span className="text-zinc-500">.</span>
        </a>
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="text-xs font-medium text-zinc-400 hover:text-white transition-colors tracking-wide"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="ml-4 px-4 py-2 text-xs font-medium border border-zinc-800 text-zinc-300 rounded hover:bg-white hover:text-black hover:border-white transition-all"
          >
            Contact
          </a>
        </div>
      </div>
    </motion.nav>
  );
}