"use client";

import { motion } from "framer-motion";

const blogPosts = [
  {
    category: "Beginner Guide",
    title: "The Complete Beginner Gym Workout Plan",
    excerpt:
      "Everything you need to know to start your gym journey, even if you've never touched a dumbbell.",
  },
  {
    category: "Mental Health",
    title: "Gym Anxiety Is Real — Here's How to Deal",
    excerpt:
      "You're not alone. Here's how to walk into any gym with confidence.",
  },
  {
    category: "Getting Started",
    title: "How to Start Working Out (When You Have No Idea)",
    excerpt:
      "A no-nonsense guide to building a workout habit that actually sticks.",
  },
];

export default function BlogTeaser() {
  return (
    <section id="blog" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-charcoal text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          New to the gym? We&apos;ve got you.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.a
              key={index}
              href="#"
              className="bg-cream rounded-3xl overflow-hidden group cursor-pointer block"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              {/* Image placeholder */}
              <div className="bg-sage-light h-48 w-full" />

              {/* Content */}
              <div className="p-6">
                <p className="text-xs uppercase tracking-wider text-terracotta font-semibold mb-2">
                  {post.category}
                </p>
                <h3 className="font-bold text-lg text-charcoal group-hover:text-terracotta transition-colors">
                  {post.title}
                </h3>
                <p className="text-warm-grey text-sm mt-2">{post.excerpt}</p>
                <span className="text-terracotta text-sm mt-4 inline-block">
                  Read more &rarr;
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
