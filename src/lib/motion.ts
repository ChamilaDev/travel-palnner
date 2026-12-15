// Motion presets for motion/react. Copy to src/lib/motion.ts.
// Wrap the app in <MotionConfig reducedMotion="user">. Animate transform/opacity (and SVG pathLength / stroke-dashoffset).
export const ease = [0.2, 0.8, 0.2, 1] as const;

export const rise = { hidden: { opacity: 0, y: 16 }, show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.75, ease, delay: d } }) };
export const reveal = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };
export const inView = { once: true, margin: "0px 0px -12% 0px" } as const;
export const stagger = (step = 0.06) => ({ hidden: {}, show: { transition: { staggerChildren: step } } });
export const pop = { hidden: { opacity: 0, y: 8, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease } }, exit: { opacity: 0, scale: 0.97, transition: { duration: 0.15 } } };

/** Postcards being dealt onto the table (hero, My trips). Pass the resting rotation in degrees. */
export const deal = (rotate: number, delay = 0) => ({
  initial: { opacity: 0, y: 40, rotate, scale: 0.96 }, animate: { opacity: 1, y: 0, rotate, scale: 1 }, transition: { duration: 0.9, ease, delay },
});
/** Gentle float loop for postcards */
export const float = (rotate: number, duration = 7, delay = 0) => ({ animate: { y: [0, -10, 0], rotate: [rotate, rotate + 0.5, rotate] }, transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const } });
/** Card hover: lift with a tiny tilt */
export const lift = { whileHover: { y: -4, rotate: -0.4 }, transition: { duration: 0.35, ease } };

/** Postmark stamping in: big and rotated → settles at -10° */
export const stampIn = (delay = 0) => ({ initial: { opacity: 0, scale: 1.6, rotate: -18 }, animate: { opacity: 0.8, scale: 1, rotate: -10 }, transition: { duration: 0.6, ease, delay } });
/** SVG line drawing (flight path, success check) */
export const draw = (delay = 0.6, duration = 2.4) => ({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration, ease, delay } });
/** Postcard flip: animate rotateY 0 ↔ 180 on a preserve-3d wrapper */
export const flip = (flipped: boolean) => ({ animate: { rotateY: flipped ? 180 : 0 }, transition: { duration: 0.9, ease } });
