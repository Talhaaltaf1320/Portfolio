import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "../common/ThemeToggle";

const navLinks = ["home", "about", "skills", "projects", "certifications", "resume", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/90 bg-slate-950/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="section-container flex h-16 items-center justify-between">
        <a href="#home" className="text-lg font-bold">
          Talha Altaf
        </a>
        <div className="hidden items-center gap-5 md:flex">
          {navLinks.map((item) => (
            <a key={item} href={`#${item}`} className="text-sm capitalize text-slate-200 transition hover:text-cyan-300">
              {item}
            </a>
          ))}
          <a
            href="/admin/login"
            className="rounded-md border border-brand-500/40 px-3 py-1.5 text-sm font-medium text-brand-500 transition hover:bg-brand-500 hover:text-white"
          >
            Admin Panel
          </a>
          <ThemeToggle />
        </div>
        <button className="md:hidden" onClick={() => setOpen((prev) => !prev)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass section-container py-4 md:hidden">
          {navLinks.map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setOpen(false)} className="block py-2 capitalize">
              {item}
            </a>
          ))}
          <a href="/admin/login" onClick={() => setOpen(false)} className="mt-2 block py-2 text-brand-500">
            Admin Panel
          </a>
          <ThemeToggle />
        </motion.div>
      )}
    </header>
  );
}
