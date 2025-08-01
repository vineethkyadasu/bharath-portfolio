"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen px-6 py-20 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100">
      <div className="max-w-7xl mx-auto text-center space-y-8">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight"
        >
          Elevating Stories Through <br className="hidden sm:inline" />
          <span className="text-indigo-600">Faceless Video Edits</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto"
        >
          I'm <strong>Bharath</strong> — a creative video editor crafting visually
          compelling, faceless short-form content using <em>CapCut</em> and <em>Alight Motion</em>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-4"
        >
          <Button asChild className="text-base px-6 py-3">
            <Link href="/projects">View Projects</Link>
          </Button>
          <Button asChild variant="outline" className="text-base px-6 py-3">
            <Link href="/contact">Contact Me</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-16"
        >
          <Image
            src="/hero-preview.jpg" // Replace this with an actual project image
            alt="Bharath video editing preview"
            width={1000}
            height={600}
            className="rounded-2xl shadow-xl border border-zinc-800"
          />
        </motion.div>
      </div>
    </div>
  );
}