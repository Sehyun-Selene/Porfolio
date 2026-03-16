import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { TimelineItem } from "./TimelineItem";
import type { JourneyItem } from "../lib/schemas";

interface JourneyProps {
  items: JourneyItem[];
}

export function Journey({ items }: JourneyProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('[data-timeline-item]');
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      elements.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const elementPosition = rect.top + window.scrollY;
        
        if (scrollPosition >= elementPosition && scrollPosition < elementPosition + rect.height) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="journey-section"
      ref={ref}
      className="py-24 px-6 bg-gradient-to-b from-amber-50 to-stone-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-stone-200 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="px-6 py-3 bg-gradient-to-r from-amber-900 to-stone-800 text-white rounded-full text-sm">
              ✨ Selene's Journey
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl mb-4">여정</h2>
          <p className="text-neutral-600 text-lg">지나온 길, 그리고 나아갈 길</p>
        </motion.div>

        {/* Vertical timeline line */}
        <div className="absolute left-1/2 top-40 bottom-0 w-0.5 bg-gradient-to-b from-amber-300 via-stone-300 to-transparent hidden md:block -translate-x-1/2"></div>

        {/* Mobile timeline line */}
        <div className="absolute left-0 top-40 bottom-0 w-0.5 bg-gradient-to-b from-amber-300 via-stone-300 to-transparent md:hidden ml-1.5"></div>

        <div className="relative pt-12 pl-8 md:pl-0">
          {items.map((item, index) => (
            <div key={index} data-timeline-item>
              <TimelineItem
                item={item}
                index={index}
                isInView={isInView}
                isActive={activeIndex === index}
              />
            </div>
          ))}
        </div>

        {/* End marker */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: items.length * 0.15 }}
          className="flex justify-center mt-12"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-16 h-16 rounded-full border-4 border-dashed border-amber-300"
            ></motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
