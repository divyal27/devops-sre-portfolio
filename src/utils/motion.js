/**
 * Shared Motion Tokens — Swiss Engineering Blueprint
 * Follows Emil Kowalski / animate skill curves:
 * - Strong ease-out for entrances and UI responses
 * - Interruptible springs for gestures, tabs, and 3D pointer tilt
 * - Strictly GPU-composited properties (transform, opacity)
 */

export const EASE_OUT = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];
export const EASE_DRAWER = [0.32, 0.72, 0, 1];

export const SPRING_MECHANICAL = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const SPRING_TILT = {
  stiffness: 260,
  damping: 24,
  mass: 0.6,
};

export const SPRING_ACCORDION = {
  duration: 0.26,
  ease: EASE_OUT,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
};

export const blueprintLineVariants = {
  hidden: { scaleX: 0, opacity: 0.4 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export const slideDownReveal = {
  hidden: { opacity: 0, y: -14 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, delay, ease: EASE_OUT },
  }),
};

export const cardStaggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const cardStaggerItem = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.36, ease: EASE_OUT },
  },
};
