import { motion } from "framer-motion";
import TypingText from "../common/TypingText";
import SocialLinks from "../common/SocialLinks";

export default function Hero({ heroTagline, badgeText, roleTitle, typingWords }) {
  return (
    <section id="home" className="relative overflow-hidden py-24">
      <div className="gradient-bg absolute inset-0 opacity-20 blur-3xl animate-gradient" />
      <div className="section-container relative z-10 flex min-h-[70vh] flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="mb-4 inline-block rounded-full border border-brand-500/40 px-4 py-1 text-xs uppercase tracking-widest text-brand-500">
            {badgeText || "Full Stack Developer"}
          </p>

          <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {roleTitle || "Talha Altaf"}
          </h1>

          <div className="mt-3 text-2xl font-semibold sm:text-3xl">
            <TypingText
              words={
                typingWords || [
                  "Builds modern web apps",
                  "Creates recruiter-ready products",
                  "Turns ideas into code",
                ]
              }
            />
          </div>

          <p className="mt-6 mx-auto max-w-xl text-base text-slate-400 dark:text-slate-300 leading-relaxed">
            {heroTagline ||
              "Computer Science graduate from The University of Lahore with professional full-stack training from NexSkill."}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-brand-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-700"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-slate-600 px-6 py-3 text-sm font-medium transition hover:border-brand-500 hover:text-brand-400"
            >
              Hire Me
            </a>
          </div>

          <div className="mt-8 flex justify-center">
            <SocialLinks />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
