import { motion, useMotionValue, useSpring } from "framer-motion";
import SectionHeading from "../common/SectionHeading";
import { defaultSkills } from "../../data/portfolioData";
import TiltCard from "../common/TiltCard";
import { useState } from "react";

export default function Skills({ skills = defaultSkills, title, subtitle }) {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const glowX = useSpring(cursorX, { stiffness: 120, damping: 22 });
  const glowY = useSpring(cursorY, { stiffness: 120, damping: 22 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left - 80);
    cursorY.set(e.clientY - rect.top - 80);
  };

  return (
    <section id="skills" className="section-container py-20">
      <SectionHeading
        title={title || "Skills"}
        subtitle={subtitle || "Core technologies for production-grade full stack development."}
      />
      <div
        className="relative overflow-hidden rounded-2xl p-2"
        onMouseMove={handleMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <motion.div
          style={{ x: glowX, y: glowY }}
          animate={{ opacity: isHovering ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute h-40 w-40 rounded-full bg-brand-500/25 blur-3xl"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
          >
            <TiltCard className="glass rounded-xl p-5 text-center font-medium transition">
              {skill}
            </TiltCard>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
}
