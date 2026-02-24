"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const painPoints = [
  {
    title: "Too complicated",
    description: "47 settings before your first rep? No thanks.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="24" cy="24" r="10" stroke="#A8B5A0" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="4" fill="#A8B5A0" />
        <path d="M24 2v6" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M24 40v6" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M2 24h6" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M40 24h6" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8.57 8.57l4.24 4.24" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M35.19 35.19l4.24 4.24" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8.57 39.43l4.24-4.24" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M35.19 12.81l4.24-4.24" stroke="#A8B5A0" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Too expensive",
    description: "$30/month for an app that makes you feel bad? Pass.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="24" cy="24" r="20" stroke="#A8B5A0" strokeWidth="2.5" />
        <path
          d="M24 12v24"
          stroke="#A8B5A0"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M18 19c0-2.76 2.69-5 6-5s6 2.24 6 5-2.69 5-6 5-6 2.24-6 5 2.69 5 6 5 6-2.24 6-5"
          stroke="#A8B5A0"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Too intense",
    description:
      "Not everyone wants to look like Thor. Some of us just want to feel good.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M28 4L14 26h10L18 44l20-26H26L32 4h-4z"
          stroke="#A8B5A0"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function PainPoints() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pain-points" className="bg-white py-20 px-6">
      <h2 className="text-4xl md:text-5xl font-bold text-charcoal text-center mb-16">
        Gym apps weren&apos;t built for normal people.
      </h2>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        {painPoints.map((point) => (
          <motion.div
            key={point.title}
            variants={cardVariants}
            className="bg-cream rounded-3xl p-8"
          >
            <div className="mb-6">{point.icon}</div>
            <h3 className="font-bold text-xl text-charcoal mb-3">
              {point.title}
            </h3>
            <p className="text-warm-grey">{point.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
