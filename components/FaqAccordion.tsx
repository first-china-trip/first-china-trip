"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-ink/10 rounded-[1.5rem] border border-ink/10 bg-white">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span className="font-bold text-ink">{item.question}</span>
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-cream text-lg font-bold">
                {isOpen ? "-" : "+"}
              </span>
            </button>
            {isOpen ? (
              <p className="px-5 pb-5 text-sm leading-7 text-ink/70">{item.answer}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
