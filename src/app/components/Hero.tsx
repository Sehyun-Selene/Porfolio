import { motion } from "motion/react";
import type { Profile } from "../lib/schemas";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-stone-50 via-amber-50/30 to-neutral-50 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 right-1/3 w-[600px] h-[600px] bg-amber-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/3 w-[500px] h-[500px] bg-stone-200 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl w-full relative z-10">
        {/* Centered layout with image and text together */}
        <div className="flex flex-col items-center text-center space-y-12">
          
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Decorative ring */}
              <motion.div
                initial={{ rotate: 0, scale: 1 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 bg-gradient-to-tr from-amber-200 via-stone-200 to-amber-100 rounded-full opacity-50 blur-xl"
              ></motion.div>
              
              {/* Image container */}
              <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/profile.png"
                  alt={profile.englishName}
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>

              {/* Accent dots */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full shadow-lg"
              ></motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute -bottom-2 -left-2 w-8 h-8 bg-stone-400 rounded-full shadow-lg"
              ></motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8 max-w-3xl"
          >
            {/* Welcome badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-amber-200/60 shadow-sm"
            >
              <span className="text-xl">✨</span>
              <span className="text-sm tracking-wider text-neutral-600 uppercase">Welcome</span>
            </motion.div>

            {/* Main Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="space-y-4"
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl tracking-tight">
                <span className="block bg-gradient-to-br from-amber-800 via-stone-700 to-neutral-800 bg-clip-text text-transparent font-light">
                  Sehyun Kim
                </span>
              </h1>
              
              <p className="text-2xl md:text-3xl text-amber-600/90 tracking-wide">
                {profile.nickname}
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="space-y-6 pt-4"
            >
              <p className="text-xl md:text-2xl text-neutral-700 leading-relaxed font-light italic max-w-2xl mx-auto">
                "{profile.tagline}"
              </p>

              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
                <p className="text-sm md:text-base text-neutral-500">
                  {profile.affiliation}
                </p>
                <div className="w-8 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4 pt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-amber-900 to-amber-700 text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
                onClick={() => {
                  const el = document.getElementById("journey-section");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Explore My Journey
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/90 backdrop-blur-sm border-2 border-amber-900/20 text-amber-900 rounded-full hover:bg-amber-50 hover:border-amber-900/40 transition-all duration-300 shadow-sm"
                onClick={() => {
                  alert("이메일: su9pta1r@snu.ac.kr\n인스타그램: @12imsehyun");
                }}
              >
                Contact Me
              </motion.button>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-neutral-400 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-amber-400/50 to-transparent"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}