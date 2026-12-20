import { motion, useReducedMotion } from 'framer-motion';
import { EASINGS } from '../../lib/motion';

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.5,
  fade = true,
  once = true,
  amount,
  className = '',
  style,
  ...motionProps
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      data-reveal=""
      // fade={false} keeps content visible before it scrolls into view (print,
      // full-page captures, crawlers that never scroll): slide only.
      initial={shouldReduceMotion ? false : { opacity: fade ? 0 : 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, ...(amount !== undefined && { amount }) }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASINGS.smooth,
      }}
      style={{
        ...style,
        willChange: shouldReduceMotion ? 'auto' : 'transform, opacity',
      }}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
