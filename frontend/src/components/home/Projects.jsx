import { motion } from "framer-motion";
import SectionHeading from "../common/SectionHeading";
import TiltCard from "../common/TiltCard";

export default function Projects({ projects, title, subtitle }) {
  return (
    <section id="projects" className="section-container py-20">
      <SectionHeading
        title={title || "Projects"}
        subtitle={subtitle || "Recruiter-friendly project highlights with demo and source code access."}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <motion.article
            key={project._id}
            whileHover={{ y: -10 }}
            className="group transition"
          >
            <TiltCard className="glass rounded-2xl p-6 transition">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
              <p className="mt-3 text-xs text-brand-500">{project.stack}</p>
              <div className="mt-5 flex gap-3">
                <a href={project.liveUrl} className="rounded-md bg-brand-600 px-3 py-2 text-sm text-white">
                  Live Demo
                </a>
                <a href={project.githubUrl} className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700">
                  GitHub
                </a>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
