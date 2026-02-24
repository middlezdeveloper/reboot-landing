"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "I actually enjoy going to the gym now? What is happening?",
    name: "Sarah M.",
    location: "Melbourne",
  },
  {
    quote:
      "Finally an app that doesn't make me feel like I need to already be fit to use it.",
    name: "James K.",
    location: "Sydney",
  },
  {
    quote:
      "My partner and I started together. Three months in and we haven't quit. That's a record.",
    name: "Priya T.",
    location: "Brisbane",
  },
  {
    quote:
      "The free version alone is better than the $25/month app I was using.",
    name: "Tom R.",
    location: "Perth",
  },
  {
    quote:
      "I went from 'I'll start Monday' to actually starting. Reboot just makes it easy.",
    name: "Amy L.",
    location: "Adelaide",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-cream py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal text-center mb-16">
            Don&apos;t take our word for it.
          </h2>

          <div
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 -mx-6 px-6"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="snap-center flex-shrink-0 w-[340px] bg-white rounded-3xl p-8 border-t-4 border-sage"
              >
                <p className="text-charcoal italic mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sage flex-shrink-0" />
                  <div>
                    <p className="font-bold text-charcoal">
                      {testimonial.name}
                    </p>
                    <p className="text-warm-grey text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
