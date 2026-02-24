"use client";

import { motion } from "framer-motion";

export default function AppPreview() {
  return (
    <section className="bg-sage-light py-20 px-6">
      <div className="max-w-4xl mx-auto relative">
        {/* Left callout */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="absolute left-0 top-1/3 hidden md:flex items-center gap-3"
        >
          <div className="bg-white rounded-2xl px-4 py-2 shadow-md text-sm text-charcoal">
            Smart workout plans
          </div>
          <div className="w-12 h-px bg-warm-grey" />
        </motion.div>

        {/* Right callout */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="absolute right-0 top-1/4 hidden md:flex items-center gap-3"
        >
          <div className="w-12 h-px bg-warm-grey" />
          <div className="bg-white rounded-2xl px-4 py-2 shadow-md text-sm text-charcoal">
            Progress tracking
          </div>
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          viewport={{ once: true }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2"
        >
          <div className="bg-white rounded-2xl px-4 py-2 shadow-md text-sm text-charcoal">
            Built for beginners
          </div>
        </motion.div>

        {/* Phone mockup */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mx-auto max-w-[320px]"
        >
          <div className="bg-white rounded-[40px] p-3 shadow-2xl">
            <div className="bg-cream rounded-[32px] aspect-[9/19] flex items-center justify-center">
              <span className="text-warm-grey text-lg font-medium">
                App Preview
              </span>
            </div>
          </div>
        </motion.div>

        {/* Mobile callouts (visible on small screens) */}
        <div className="flex md:hidden justify-center gap-3 mt-8 flex-wrap">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl px-4 py-2 shadow-md text-sm text-charcoal"
          >
            Smart workout plans
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl px-4 py-2 shadow-md text-sm text-charcoal"
          >
            Progress tracking
          </motion.div>
        </div>
      </div>
    </section>
  );
}
