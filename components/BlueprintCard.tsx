"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  n: string;
  title: string;
  body: string;
  delay?: number;
};

export default function BlueprintCard({ n, title, body, delay = 0 }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="h-full bg-white rounded-3xl p-8 border border-black/10">
        <div className="text-sm font-semibold text-[#afafaf] mb-6">{n}</div>
        <h3 className="text-xl md:text-2xl font-bold leading-tight">{title}</h3>
        <p className="mt-4 text-[#4b4b4b] leading-relaxed">{body}</p>
      </div>
    );
  }

  const drawDuration = 0.6;
  const contentStart = delay + drawDuration - 0.05;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="relative h-full bg-white rounded-3xl p-8"
    >
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      >
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="24"
          ry="24"
          fill="none"
          stroke="rgba(0,0,0,0.22)"
          strokeWidth="1"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: { pathLength: 1, opacity: 1 },
          }}
          transition={{
            pathLength: { duration: drawDuration, delay, ease: [0.65, 0, 0.35, 1] },
            opacity: { duration: 0.15, delay },
          }}
        />
      </svg>

      <motion.div
        variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.4, delay: contentStart, ease: [0.22, 1, 0.36, 1] }}
        className="text-sm font-semibold text-[#afafaf] mb-6"
      >
        {n}
      </motion.div>
      <motion.h3
        variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.5, delay: contentStart + 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="text-xl md:text-2xl font-bold leading-tight"
      >
        {title}
      </motion.h3>
      <motion.p
        variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.5, delay: contentStart + 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 text-[#4b4b4b] leading-relaxed"
      >
        {body}
      </motion.p>
    </motion.div>
  );
}
