import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
// Accept both shapes for backwards compatibility:
//   { question, answer }  (legacy)
//   { title, content }    (new design system)
interface AccordionItem {
  question?: string;
  answer?: string;
  title?: string;
  content?: string;
}
interface AccordionProps {
  items: AccordionItem[];
  light?: boolean;
}
export function Accordion({ items, light = false }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const titleColor = light ? 'text-offwhite' : 'text-slate';
  const bodyColor = light ? 'text-offwhite/70' : 'text-slate/70';
  const borderColor = light ? 'border-offwhite/15' : 'border-slate/10';
  const accentColor = light ? 'text-sage-light' : 'text-sage';
  return (
    <div className="w-full">
      {items.map((item, index) => {
        const q = item.title ?? item.question ?? '';
        const a = item.content ?? item.answer ?? '';
        const isOpen = openIndex === index;
        return (
          <div key={index} className={`border-b ${borderColor}`}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex justify-between items-center gap-6 py-6 md:py-8 text-left focus:outline-none group"
              aria-expanded={isOpen}>
              
              <span
                className={`text-lg md:text-xl font-medium ${titleColor} group-hover:${accentColor.replace('text-', 'text-')} transition-colors leading-snug`}>
                
                {q}
              </span>
              <motion.div
                animate={{
                  rotate: isOpen ? 45 : 0
                }}
                transition={{
                  duration: 0.3,
                  ease: 'easeOut'
                }}
                className={`shrink-0 w-10 h-10 rounded-full border ${borderColor} flex items-center justify-center ${isOpen ? accentColor : titleColor}`}>
                
                <PlusIcon size={18} strokeWidth={1.5} />
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {isOpen &&
              <motion.div
                initial={{
                  height: 0,
                  opacity: 0
                }}
                animate={{
                  height: 'auto',
                  opacity: 1
                }}
                exit={{
                  height: 0,
                  opacity: 0
                }}
                transition={{
                  duration: 0.4,
                  ease: 'easeOut'
                }}
                className="overflow-hidden">
                
                  <p
                  className={`pb-6 md:pb-8 pr-12 ${bodyColor} font-light leading-relaxed text-base md:text-lg`}>
                  
                    {a}
                  </p>
                </motion.div>
              }
            </AnimatePresence>
          </div>);

      })}
    </div>);

}