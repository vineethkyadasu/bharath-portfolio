"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen px-4 py-16 sm:px-6 lg:px-8 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-bold text-center mb-10"
      >
        Meet Bharath
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-4xl mx-auto text-center text-lg leading-7"
      >
        <p className="mb-6">
          I&apos;m <strong>Bharath</strong>, a video editor who specializes in
          <span className="text-indigo-600"> faceless content, reels, and motion design</span>.
          I help creators, influencers, and brands enhance their social media presence with captivating edits that keep audiences engaged.
        </p>

        <p className="mb-6">
          My workflow includes <strong>CapCut</strong>, <strong>Alight Motion</strong>, and other powerful mobile tools to create professional-grade visuals — all optimized for Instagram and short-form platforms.
        </p>

        <p>
          I focus on speed, story, and visual rhythm. Whether you&apos;re just starting out or already growing online, I can help your content stand out with consistency and style.
        </p>
      </motion.div>
    </div>
  );
}