'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '@/types';

interface AccordionProps {
  items: FaqItem[];
  className?: string;
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  className = '',
  allowMultiple = false,
}) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]);

  const toggleIndex = (index: number) => {
    if (allowMultiple) {
      if (openIndexes.includes(index)) {
        setOpenIndexes(openIndexes.filter((i) => i !== index));
      } else {
        setOpenIndexes([...openIndexes, index]);
      }
    } else {
      setOpenIndexes(openIndexes.includes(index) ? [] : [index]);
    }
  };

  return (
    <div className={`space-y-3.5 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);
        const headingId = `faq-heading-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div
            key={index}
            className="rounded-xl border border-soft-border bg-white overflow-hidden transition-all duration-200 shadow-xs hover:border-gateway-sky/50"
          >
            <h3>
              <button
                type="button"
                id={headingId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(index)}
                className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-deep-navy hover:text-gateway-navy focus:outline-none focus-visible:bg-pale-blue/60"
              >
                <span>{item.question}</span>
                <span
                  className={`w-7 h-7 rounded-full bg-pale-blue flex items-center justify-center flex-shrink-0 text-gateway-navy transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-gateway-navy text-white' : ''
                  }`}
                  aria-hidden="true"
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headingId}
              hidden={!isOpen}
              className={`px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-muted-text leading-relaxed border-t border-soft-border/50 bg-off-white/30 ${
                isOpen ? 'block' : 'hidden'
              }`}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};
