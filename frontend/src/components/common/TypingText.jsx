import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function TypingText({ words }) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span className="inline-flex min-h-[1.2em] items-center text-brand-500 dark:text-brand-500">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[wordIndex]}
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.45 }}
          className="bg-gradient-to-r from-brand-500 via-cyan-400 to-brand-500 bg-clip-text text-transparent"
        >
          {words[wordIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
