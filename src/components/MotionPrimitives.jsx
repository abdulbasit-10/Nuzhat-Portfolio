import { motion as Motion, useReducedMotion } from "framer-motion";

const easing = [0.22, 1, 0.36, 1];

export function Reveal({ children, className = "", as = "div", delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();
  const Component = Motion[as] ?? Motion.div;

  return (
    <Component
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -50px 0px" }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.62, delay, ease: easing }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

export function SlideReveal({ children, className = "", direction = "left", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  const x = direction === "left" ? -28 : 28;

  return (
    <Motion.div
      initial={reduceMotion ? false : { opacity: 0, x }}
      animate={reduceMotion ? { opacity: 1, x: 0 } : undefined}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.68, delay, ease: easing }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

export function MotionCard({ children, className = "", delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.48, delay, ease: easing }}
      className={className}
      {...props}
    >
      {children}
    </Motion.div>
  );
}
