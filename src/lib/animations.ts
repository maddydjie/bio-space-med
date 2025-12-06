import type { Variants } from "framer-motion";

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
  }
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

// Hover micro-interactions
export const cardHover = {
  scale: 1.02,
  y: -4,
  transition: { duration: 0.3, ease: "easeOut" as const }
};

export const cardTap = {
  scale: 0.98,
  transition: { duration: 0.1 }
};

export const buttonHover = {
  scale: 1.05,
  transition: { duration: 0.2, ease: "easeOut" as const }
};

export const buttonTap = {
  scale: 0.95,
  transition: { duration: 0.1 }
};

export const iconHover = {
  scale: 1.15,
  rotate: 5,
  transition: { duration: 0.3, ease: "easeOut" as const }
};

export const glowHover = {
  boxShadow: "0 0 30px hsla(215, 85%, 55%, 0.4), 0 0 60px hsla(215, 85%, 55%, 0.2)",
  transition: { duration: 0.3 }
};
