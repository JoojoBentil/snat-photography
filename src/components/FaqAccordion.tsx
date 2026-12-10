"use client";

import { useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqCategory } from "@/data/faq";

interface FaqAccordionProps {
  categories: FaqCategory[];
}

export function FaqAccordion({ categories }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const allItemIds = categories.flatMap((category) => category.items.map((item) => item.id));

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, itemId: string) => {
    const currentIndex = allItemIds.indexOf(itemId);
    if (currentIndex === -1) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % allItemIds.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + allItemIds.length) % allItemIds.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = allItemIds.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetId = allItemIds[nextIndex];
      buttonRefs.current.get(targetId)?.focus();
    }
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      {categories.map((category) => (
        <section key={category.id} aria-labelledby={`faq-category-${category.id}`} className="space-y-5">
          <div className="flex items-baseline gap-3 border-b border-hairline pb-4">
            <span className="text-[11px] uppercase tracking-[0.26em] text-bronze font-medium tabular-nums">
              {category.number}
            </span>
            <h2
              id={`faq-category-${category.id}`}
              className="font-serif text-2xl sm:text-3xl text-obsidian"
            >
              {category.title}
            </h2>
          </div>

          <div className="divide-y divide-hairline border-b border-hairline">
            {category.items.map((item) => {
              const isOpen = openId === item.id;
              const buttonId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div key={item.id} className="group">
                  <h3>
                    <button
                      ref={(node) => {
                        if (node) {
                          buttonRefs.current.set(item.id, node);
                        } else {
                          buttonRefs.current.delete(item.id);
                        }
                      }}
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      onKeyDown={(event) => handleKeyDown(event, item.id)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
                    >
                      <span
                        className={`font-serif text-xl sm:text-2xl leading-snug transition-colors duration-200 ${
                          isOpen ? "text-bronze" : "text-obsidian group-hover:text-bronze"
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 inline-flex items-center justify-center w-9 h-9 border transition-all duration-300 ${
                          isOpen
                            ? "border-obsidian bg-obsidian text-ivory"
                            : "border-hairline text-obsidian/80 group-hover:border-obsidian group-hover:text-obsidian"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" strokeWidth={1.75} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-2 sm:pr-12 text-sm sm:text-base text-muted leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
