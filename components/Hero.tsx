"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#F5F0EA] flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full py-24 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1C1917] text-balance leading-[1.08] tracking-tight">
              The gym app that doesn&apos;t take itself too seriously.
            </h1>

            <p className="mt-6 text-lg text-[#9B9590] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Simple workout plans. Zero judgement. A few bucks a month. Ready
              when you are.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#D4845A] text-white font-semibold rounded-full px-8 py-4 text-base transition-colors duration-200 hover:bg-[#c0764e]"
              >
                Download Free
              </motion.a>

              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="border-2 border-[#1C1917] text-[#1C1917] font-semibold rounded-full px-8 py-4 text-base transition-colors duration-200 hover:bg-[#1C1917] hover:text-white"
              >
                See how it works
              </motion.a>
            </div>
          </motion.div>

          {/* Right Side - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="flex-shrink-0"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              className="relative"
            >
              {/* Phone Frame */}
              <div className="w-[260px] sm:w-[300px] aspect-[9/19] bg-white rounded-[40px] shadow-2xl p-3 relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-white rounded-b-2xl z-10" />

                {/* Screen Area */}
                <div className="w-full h-full bg-[#E8EDE5] rounded-[32px] overflow-hidden flex items-center justify-center">
                  <div className="text-center px-6">
                    <div className="w-12 h-12 bg-[#A8B5A0] rounded-xl mx-auto mb-3" />
                    <div className="h-3 bg-[#A8B5A0] rounded-full w-24 mx-auto mb-2 opacity-60" />
                    <div className="h-3 bg-[#A8B5A0] rounded-full w-16 mx-auto opacity-40" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
