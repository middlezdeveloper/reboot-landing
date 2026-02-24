"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function SocialProofBar() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="bg-white py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center"
      >
        {/* Headline */}
        <p className="text-[#1C1917] font-medium text-base md:text-lg">
          Trusted by 2,000+ Australians who&apos;d rather be anywhere but the
          gym
        </p>

        {/* Star Rating */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#D4845A] text-xl leading-none">
                &#9733;
              </span>
            ))}
          </div>
          <span className="text-[#9B9590] text-sm font-medium">
            4.8 on the App Store
          </span>
        </div>

        {/* App Store Badges */}
        <div className="mt-5 flex flex-col sm:flex-row items-center gap-3">
          <div className="bg-[#1C1917] text-white text-sm font-medium rounded-lg px-5 py-3 flex items-center gap-2">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            App Store
          </div>
          <div className="bg-[#1C1917] text-white text-sm font-medium rounded-lg px-5 py-3 flex items-center gap-2">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3.18 23.73c.44.58 1.15.6 1.72.28l17.28-9.93c.64-.36.64-1.06 0-1.43L4.9.72C4.33.4 3.62.42 3.18 1c-.27.36-.18.85-.18 1.36v20c0 .51-.09 1.01.18 1.37z" />
            </svg>
            Google Play
          </div>
        </div>
      </motion.div>
    </section>
  );
}
