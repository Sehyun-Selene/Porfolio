import { motion } from "motion/react";
import { GraduationCap, Users, Plane, Heart } from "lucide-react";
import type { JourneyItem } from "../lib/schemas";

interface TimelineItemProps {
  item: JourneyItem;
  index: number;
  isInView: boolean;
  isActive: boolean;
}

const typeIcons = {
  education: GraduationCap,
  activity: Users,
  exchange: Plane,
  volunteer: Heart,
};

const typeColors = {
  education: "from-blue-500 to-blue-600",
  activity: "from-purple-500 to-purple-600",
  exchange: "from-amber-500 to-amber-600",
  volunteer: "from-rose-500 to-rose-600",
};

const typeBgColors = {
  education: "bg-blue-50",
  activity: "bg-purple-50",
  exchange: "bg-amber-50",
  volunteer: "bg-rose-50",
};

export function TimelineItem({ item, index, isInView, isActive }: TimelineItemProps) {
  const Icon = typeIcons[item.type];
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative flex items-center mb-16 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
    >
      {/* Timeline dot and line */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
          className={`relative w-4 h-4 rounded-full bg-gradient-to-br ${typeColors[item.type]} z-10`}
        >
          {isActive && (
            <motion.div
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`absolute inset-0 rounded-full bg-gradient-to-br ${typeColors[item.type]} opacity-30`}
            ></motion.div>
          )}
        </motion.div>
      </div>

      {/* Content card */}
      <motion.div
        whileHover={{ scale: 1.03, y: -5 }}
        className={`w-full md:w-[calc(50%-3rem)] ${isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}
      >
        <div className={`bg-white p-6 rounded-2xl shadow-lg border-2 border-transparent hover:border-amber-200 transition-all duration-300 ${typeBgColors[item.type]}`}>
          <div className="flex items-start gap-4">
            <div className={`p-3 bg-gradient-to-br ${typeColors[item.type]} rounded-xl flex-shrink-0`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl text-neutral-800">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-neutral-500 mb-3">{item.period}</p>
              <p className="text-neutral-700 leading-relaxed">{item.description}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile timeline indicator */}
      <div className="absolute left-0 md:hidden flex items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
          className={`w-3 h-3 rounded-full bg-gradient-to-br ${typeColors[item.type]}`}
        ></motion.div>
      </div>
    </motion.div>
  );
}
