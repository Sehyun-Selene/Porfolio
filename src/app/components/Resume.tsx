import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Download, Sparkles } from "lucide-react";
import type { Resume } from "../lib/schemas";

interface ResumeProps {
  resume: Resume;
}

export function Resume({ resume }: ResumeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-6 bg-gradient-to-b from-stone-50 to-amber-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-amber-300 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-stone-300 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4">Resume</h2>
          <p className="text-neutral-600 text-lg">요약과 다음 걸음</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-10 md:p-12 rounded-3xl shadow-2xl border border-amber-200 relative overflow-hidden"
        >
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-100 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>

          <div className="relative">
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="p-3 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl text-amber-900">
                나를 소개합니다
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg text-neutral-700 leading-relaxed mb-10"
            >
              {resume.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-900 to-stone-800 text-white rounded-2xl hover:shadow-lg transition-all duration-300"
                onClick={() => {
                  if (resume.pdfUrl && resume.pdfUrl !== '#') {
                    window.open(resume.pdfUrl, '_blank');
                  } else {
                    alert('이력서 PDF 준비 중입니다 🌟');
                  }
                }}
              >
                <Download className="w-5 h-5" />
                <span className="text-lg">이력서 다운로드</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-white border-2 border-amber-900 text-amber-900 rounded-2xl hover:bg-amber-50 transition-all duration-300"
                onClick={() => {
                  alert("이메일: su9pta1r@snu.ac.kr\n인스타그램: @12imsehyun");
                }}
              >
                <span className="text-lg">연락하기</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-10 pt-8 border-t border-amber-100"
            >
              <p className="text-center text-neutral-500 text-sm">
                함께 성장하고 싶은 곳이 있다면 언제든 연락주세요 ✨
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
