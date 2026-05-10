import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollSlidePanel({ children, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [36, -24]);

  return (
    <section ref={ref} className={`snap-start min-h-screen ${className}`}>
      <motion.div
        style={{ y }}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="flex min-h-screen items-center will-change-transform"
      >
        <div className="w-full">{children}</div>
      </motion.div>
    </section>
  );
}
