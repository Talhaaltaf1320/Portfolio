import { useMotionValue, useSpring, motion, useTransform } from "framer-motion";

export default function TiltCard({ children, className = "" }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const smoothY = useSpring(rotateY, { stiffness: 180, damping: 18 });
  const shadowY = useTransform(smoothX, [-10, 10], [26, 36]);
  const dynamicShadow = useTransform(shadowY, (v) => `0 ${v}px 50px -24px rgba(15, 23, 42, 0.35)`);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    rotateY.set(((x - midX) / midX) * 8);
    rotateX.set(-((y - midY) / midY) * 8);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        rotateX: smoothX,
        rotateY: smoothY,
        boxShadow: dynamicShadow,
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className={`parallax-card ${className}`}
    >
      <div className="parallax-card-inner">{children}</div>
    </motion.div>
  );
}
