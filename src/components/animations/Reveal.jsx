import { motion, useReducedMotion } from 'framer-motion';
import { EASINGS } from '../../lib/motion';

export default function Reveal({
  children,
  delay = 0,
  y = 12,
  duration = 0.35,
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
      initial={shouldReduceMotion ? false : { opacity: fade ? 0 : 1, y: Math.min(y, 12) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, ...(amount !== undefined && { amount }) }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        // One short entrance per block; long staggers made pages feel slow.
        delay: shouldReduceMotion ? 0 : Math.min(delay, 0.1),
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
