"use client";

import { motion } from "framer-motion";

const features = [
  "Unlimited workout plans",
  "Progress tracking & stats",
  "Beginner-friendly exercises",
  "New workouts added weekly",
  "Works offline at the gym",
  "No ads, ever",
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal text-center mb-4">
            Less than your morning coffee.
          </h2>
          <p className="text-warm-grey text-center mb-16 text-lg">
            Other apps charge $20-30/month. We think that&apos;s ridiculous.
          </p>

          <div className="max-w-md mx-auto bg-cream rounded-3xl p-10 shadow-lg">
            <p className="font-bold text-2xl text-charcoal mb-6">Reboot Pro</p>

            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-bold text-terracotta">$4.99</span>
              <span className="text-warm-grey text-lg">/month</span>
            </div>

            <ul className="space-y-4 mb-8">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="text-sage font-bold text-lg flex-shrink-0">
                    &#10003;
                  </span>
                  <span className="text-charcoal">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-light-grey pt-6 mb-6">
              <p className="text-warm-grey italic text-sm text-center">
                Free tier available — no credit card needed
              </p>
            </div>

            <button className="w-full bg-terracotta text-white rounded-full py-4 font-semibold text-lg transition-transform hover:scale-105 cursor-pointer">
              Start Free
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
