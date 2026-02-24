"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="bg-charcoal py-24 px-6">
      <motion.div
        className="max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-cream mb-6">
          Your gym journey starts with one tap.
        </h2>
        <p className="text-lg text-warm-grey mb-10">
          Free to download. No commitment. No judgement. Just you, getting a
          tiny bit better.
        </p>

        <a
          href="#"
          className="inline-block bg-terracotta text-white rounded-full px-12 py-5 text-lg font-semibold hover:scale-105 transition-transform"
        >
          Download Free
        </a>

        <div className="flex flex-row justify-center gap-4 mt-8">
          <a
            href="#"
            className="bg-white/10 text-cream border border-white/20 rounded-xl px-6 py-3 text-sm"
          >
            App Store
          </a>
          <a
            href="#"
            className="bg-white/10 text-cream border border-white/20 rounded-xl px-6 py-3 text-sm"
          >
            Google Play
          </a>
        </div>
      </motion.div>
    </section>
  );
}
