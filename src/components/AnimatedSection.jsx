import { motion } from "framer-motion";

/**
 * AnimatedSection — wraps children with a scroll-triggered reveal.
 * direction: "up" | "down" | "left" | "right"
 */
export default function AnimatedSection({
  children,
  direction = "up",
  delay = 0,
  duration = 0.65,
  className = "",
  style = {},
  once = true,
}) {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 48 : direction === "down" ? -48 : 0,
      x: direction === "left" ? 48 : direction === "right" ? -48 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px" }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
