
export const easeOut = [0.22, 1, 0.36, 1];

export const introExit = {
  opacity: 0,
  transition: { duration: 0.9, ease: [0.45, 0, 0.2, 1] },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: easeOut } },
};

export const lineGrow = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.2, ease: easeOut } },
};

export const revealContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export const revealUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOut } },
};

export const revealFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: easeOut } },
};

export const revealLine = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: easeOut } },
};

const canObserve = typeof window !== "undefined" && "IntersectionObserver" in window;
export const scrollReveal = canObserve
  ? { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } }
  : {};

export const polaroidDrop = {
  hidden: { opacity: 0, y: 48, rotate: 9 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 4.5,
    transition: { duration: 1.1, ease: easeOut },
  },
};

export const starPop = {
  hidden: { opacity: 0, scale: 0, rotate: -90 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, ease: easeOut, delay: 0.6 },
  },
};
