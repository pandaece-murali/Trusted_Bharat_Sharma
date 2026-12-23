"use client";

import { useState, type ReactNode } from "react";

interface FaqItem {
  question: string;
  answer: ReactNode;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {items.map(({ question, answer }, index) => {
        const isOpen = openIndex === index || hoverIndex === index;

        return (
          <article
            key={question}
            className={`group rounded-xl border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-within:border-emerald-400 focus-within:shadow-lg ${isOpen ? "border-emerald-400 bg-emerald-50/50 shadow-md" : "border-slate-200 bg-white hover:border-emerald-400"}`}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="flex w-full items-center justify-between gap-4 text-left font-bold text-slate-900"
            >
              <span>{question}</span>
              <svg
                className={`h-5 w-5 shrink-0 text-emerald-700 transition-transform duration-200 group-hover:rotate-180 ${isOpen ? "rotate-180" : ""}`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d="M5.22 7.22a.75.75 0 0 1 1.06 0L10 10.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
              </svg>
            </button>
            <p className={`mt-2 text-sm leading-relaxed text-slate-600 ${isOpen ? "block" : "hidden"}`}>
              {answer}
            </p>
          </article>
        );
      })}
    </div>
  );
}
