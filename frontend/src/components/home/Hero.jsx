import { motion } from "framer-motion";
import TypingText from "../common/TypingText";
import SocialLinks from "../common/SocialLinks";
import TiltCard from "../common/TiltCard";

export default function Hero({ heroTagline, badgeText, roleTitle, typingWords }) {
  return (
    <section id="home" className="relative overflow-hidden py-24">
      <div className="gradient-bg absolute inset-0 opacity-20 blur-3xl animate-gradient" />
      <div className="section-container relative z-10 grid items-center gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="mb-3 inline-block rounded-full border border-brand-500/40 px-3 py-1 text-xs uppercase tracking-wide">
            {badgeText || "Full Stack Developer"}
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            {roleTitle || "Talha Altaf"} <br />
            <TypingText words={typingWords || ["Builds modern web apps", "Creates recruiter-ready products", "Turns ideas into code"]} />
          </h1>
          <p className="mt-5 max-w-xl text-slate-600 dark:text-slate-300">
            {heroTagline ||
              "Computer Science graduate from The University of Lahore with professional full-stack training from NexSkill."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-lg bg-brand-600 px-5 py-3 text-white transition hover:bg-brand-700">
              View Projects
            </a>
            <a href="#contact" className="rounded-lg border border-slate-300 px-5 py-3 dark:border-slate-700">
              Hire Me
            </a>
          </div>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="animate-float"
        >
          <TiltCard className="glass rounded-2xl p-8">
            <p className="text-sm text-slate-500">Career Goal</p>
            <h3 className="mt-2 text-2xl font-semibold">Software Engineering Opportunities</h3>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              Focused on building scalable, accessible and visually compelling products with modern JavaScript technologies.
            </p>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
