"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Faceless Reels for Influencer",
    description:
      "High-engagement faceless reels crafted using CapCut for a fitness influencer's Instagram growth.",
    thumbnail: "/projects/fitness-reel.jpg", // Make sure this image exists in `public/projects/`
  },
  {
    title: "Travel Aesthetic Motion Edit",
    description:
      "Smooth transitions, text overlays, and music-synced edits for a travel content creator.",
    thumbnail: "/projects/travel-edit.jpg",
  },
  {
    title: "Branded Reel for a Startup",
    description:
      "A professional reel promoting a new product, edited in Alight Motion with logo animations.",
    thumbnail: "/projects/brand-reel.jpg",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen px-4 py-16 sm:px-6 lg:px-8 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-bold text-center mb-12"
      >
        Recent Projects
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Image
              src={project.thumbnail}
              alt={project.title}
              width={600}
              height={400}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-indigo-600 mb-2">{project.title}</h3>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">{project.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}