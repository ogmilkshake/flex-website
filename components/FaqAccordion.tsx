"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export type FaqItem = { q: string; a: string };
export type FaqGroup = { category: string; items: FaqItem[] };

export default function FaqAccordion({ groups }: { groups: FaqGroup[] }) {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="space-y-16">
      {groups.map((group) => (
        <section key={group.category}>
          <h2 className="text-xs uppercase tracking-[0.18em] text-[#afafaf] mb-6">
            {group.category}
          </h2>
          <div className="border-t border-black/10">
            {group.items.map((item, i) => {
              const key = `${group.category}-${i}`;
              const isOpen = openKey === key;
              return (
                <div key={key} className="border-b border-black/10">
                  <button
                    onClick={() => setOpenKey(isOpen ? null : key)}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg md:text-xl font-semibold leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full bg-[#efefef] flex items-center justify-center transition-transform ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="pb-6 pr-12 text-[#4b4b4b] text-base md:text-lg leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: item.a }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
