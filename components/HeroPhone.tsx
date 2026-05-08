"use client";

import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/app/[lang]/i18n-config";
import { screenSrc } from "@/lib/screens-locale";

const HERO_FILES = ["hero-portfolio-1.jpeg", "hero-cert-1.jpeg", "hero-step-1.jpeg"];

export default function HeroPhone({ alt, lang }: { alt: string; lang: Locale }) {
  const SCREENS = useMemo(
    () => HERO_FILES.map((f) => screenSrc(lang, f)),
    [lang]
  );
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % SCREENS.length), 3200);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-[220px] md:w-[260px] aspect-[472/1024]"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full h-full rounded-[44px] bg-black p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]"
      >
        <div className="relative w-full h-full rounded-[36px] overflow-hidden bg-[#efefef]">
          <AnimatePresence mode="sync">
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={SCREENS[i]}
                alt={alt}
                fill
                priority={i === 0}
                sizes="(max-width: 768px) 260px, 320px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
