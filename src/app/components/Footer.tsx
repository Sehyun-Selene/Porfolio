import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-6 bg-gradient-to-b from-amber-100 to-stone-100">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-neutral-600">Made with</span>
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span className="text-neutral-600">by Selene</span>
          </div>
          
          <p className="text-sm text-neutral-500">
            © 2026 Sehyun Kim. All rights reserved.
          </p>
          
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6"
          >
            <p className="text-xs text-neutral-400 italic">
              "Every journey begins with a single step."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
