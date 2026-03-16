import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Globe, Wrench } from "lucide-react";
import type { Skill } from "../lib/schemas";

interface SkillsProps {
  skills: Skill[];
}

const levelConfig = {
  native: { label: "Native", width: "100%", color: "bg-amber-600" },
  fluent: { label: "Fluent", width: "90%", color: "bg-amber-500" },
  intermediate: { label: "Intermediate", width: "70%", color: "bg-amber-400" },
  beginner: { label: "Beginner", width: "40%", color: "bg-amber-300" },
};

export function Skills({ skills }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const languages = skills.filter((s) => s.category === "language");
  const tools = skills.filter((s) => s.category === "tool");

  return (
    <section ref={ref} className="py-24 px-6 bg-gradient-to-b from-stone-50 to-amber-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Skills</h2>
          <p className="text-neutral-600 text-lg">나의 도구들</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-amber-100"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-amber-100 rounded-xl">
                <Globe className="w-6 h-6 text-amber-900" />
              </div>
              <h3 className="text-2xl text-amber-900">Languages</h3>
            </div>

            <div className="space-y-6">
              {languages.map((lang, index) => {
                const config = lang.level ? levelConfig[lang.level] : null;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-neutral-800">{lang.name}</span>
                      {config && (
                        <span className="text-sm text-neutral-500">
                          {config.label}
                        </span>
                      )}
                    </div>
                    {config && (
                      <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: config.width } : {}}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          className={`h-full ${config.color} rounded-full`}
                        ></motion.div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-amber-100"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-amber-100 rounded-xl">
                <Wrench className="w-6 h-6 text-amber-900" />
              </div>
              <h3 className="text-2xl text-amber-900">Tools</h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {tools.map((tool, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-5 py-3 bg-gradient-to-br from-amber-50 to-stone-50 rounded-full border border-amber-200 text-amber-900 hover:shadow-md transition-all duration-300"
                >
                  {tool.name}
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="mt-8 text-sm text-neutral-500 italic"
            >
              Learning & Growing...
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
