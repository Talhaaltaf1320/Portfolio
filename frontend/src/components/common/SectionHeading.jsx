import { motion } from "framer-motion";

export default function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-10 text-center"
    >
      <h2 className="bg-gradient-to-r from-white via-cyan-200 to-brand-400 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-slate-200/90 dark:text-slate-200">{subtitle}</p>
    </motion.div>
  );
}
