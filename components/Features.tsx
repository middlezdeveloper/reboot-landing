"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    title: "Pick a workout, press go",
    description:
      "No PhD in exercise science required. Just tap and start.",
  },
  {
    title: "Plans that grow with you",
    description:
      "Started with 5-min stretches? Now you're doing full sessions. Look at you.",
  },
  {
    title: "Track without obsessing",
    description:
      "See your progress without a spreadsheet. We keep it light.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="bg-cream py-20 px-6">
      <h2 className="text-4xl md:text-5xl font-bold text-charcoal text-center mb-16">
        Reboot keeps it stupid simple.
      </h2>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            variants={cardVariants}
            className="bg-white rounded-3xl p-8 border-l-4 border-terracotta"
          >
            <div className="bg-sage-light aspect-video rounded-2xl mb-6" />
            <h3 className="font-bold text-xl text-charcoal mb-3">
              {feature.title}
            </h3>
            <p className="text-warm-grey">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
