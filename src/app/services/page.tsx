"use client";

import { motion } from "framer-motion";
import { Video, Sparkles, Wand2 } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Video className="w-8 h-8 text-indigo-600" />,
      title: "Faceless Reels Editing",
      description:
        "Crafting viral-style faceless reels using CapCut and Alight Motion, optimized for engagement and reach.",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-indigo-600" />,
      title: "Motion Graphics",
      description:
        "Custom animation and visual effects to add energy and storytelling to your videos.",
    },
    {
      icon: <Wand2 className="w-8 h-8 text-indigo-600" />,
      title: "Instagram Video Branding",
      description:
        "Consistent, branded edits for Instagram — enhancing your visual identity and content strategy.",
    },
  ];

  return (
    <div className="min-h-screen px-6 py-16 bg-white dark:bg-black text-zinc-800 dark:text-zinc-100">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl sm:text-5xl font-bold text-center mb-12"
      >
        What I Offer
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-white dark:bg-zinc-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              {service.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}