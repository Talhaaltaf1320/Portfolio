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
      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <motion.article
            key={project._id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="group transition"
          >
            <TiltCard className="glass rounded-2xl p-6 md:p-8 transition">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                    {project.description}
                  </p>
                  <p className="mt-3 text-xs text-brand-500 font-medium">{project.stack}</p>
                </div>
                <div className="flex gap-3 md:flex-shrink-0 md:self-center">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md bg-brand-600 px-4 py-2 text-sm text-white transition hover:bg-brand-700"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-slate-300 px-4 py-2 text-sm dark:border-slate-700 transition hover:border-brand-500"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
