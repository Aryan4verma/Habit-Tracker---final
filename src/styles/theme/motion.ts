import type { TargetAndTransition, Transition, Variants } from "framer-motion";

export const motionTokens = {
  durations: {
    fast: 0.15,
    normal: 0.3,
    slow: 0.5,
    slowest: 0.8,
  } as const,
  easings: {
    easeOut: [0.16, 1, 0.3, 1] as [number, number, number, number],
    easeInOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
    spring: { type: "spring" as const, stiffness: 300, damping: 30 },
    springGentle: { type: "spring" as const, stiffness: 200, damping: 25 },
    springBouncy: { type: "spring" as const, stiffness: 400, damping: 20 },
  },
} as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: motionTokens.durations.normal } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: motionTokens.durations.normal, ease: motionTokens.easings.easeOut } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: motionTokens.durations.fast, ease: motionTokens.easings.easeOut } },
};

export const slideUp: Variants = {
  hidden: { y: "100%" },
  visible: { y: 0, transition: { duration: motionTokens.durations.slow, ease: motionTokens.easings.easeInOut } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

export const cardHover: TargetAndTransition = {
  y: -2,
  boxShadow: "0px 10px 40px rgba(27, 48, 34, 0.08)",
  transition: { duration: motionTokens.durations.fast, ease: motionTokens.easings.easeOut },
};

export const cardTap: TargetAndTransition = {
  scale: 0.98,
  transition: { duration: motionTokens.durations.fast },
};

export const treeGrowthTransition: Transition = {
  duration: motionTokens.durations.slowest,
  ease: motionTokens.easings.easeOut,
};

export const shimmerVariants: Variants = {
  animate: {
    backgroundPosition: ["-200% 0", "200% 0"],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "linear",
    },
  },
};
