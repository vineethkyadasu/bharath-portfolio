"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Instagram } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="min-h-screen px-4 py-16 sm:px-6 lg:px-8 bg-white dark:bg-black text-zinc-900 dark:text-zinc-100">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-5xl font-bold text-center mb-10"
      >
        Contact Bharath
      </motion.h1>

      <div className="max-w-3xl mx-auto space-y-8 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-zinc-600 dark:text-zinc-300"
        >
          Interested in working together? Reach out via your preferred platform —
          Bharath typically replies within a few hours.
        </motion.p>

        <div className="grid gap-6 sm:grid-cols-3 mt-8">
          <ContactCard
            icon={<Mail className="w-6 h-6 text-indigo-600" />}
            label="Email"
            value="sallapareddybharath@gmail.com"
            href="mailto:sallapareddybharath@gmail.com"
          />
          <ContactCard
            icon={<Phone className="w-6 h-6 text-indigo-600" />}
            label="Phone / WhatsApp"
            value="+91 99498 60155"
            href="https://wa.me/919949860155"
          />
          <ContactCard
            icon={<Instagram className="w-6 h-6 text-indigo-600" />}
            label="Instagram"
            value="@visual_creator7"
            href="https://www.instagram.com/visual_creator7?igsh=MXZibHpna216ZGd1ag=="
          />
        </div>
      </div>
    </div>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link href={href} target="_blank">
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="p-6 rounded-xl bg-white dark:bg-zinc-800 shadow hover:shadow-lg transition"
      >
        <div className="flex flex-col items-center gap-2">
          <div>{icon}</div>
          <h4 className="text-sm text-zinc-500">{label}</h4>
          <p className="font-medium text-indigo-600 text-center">{value}</p>
        </div>
      </motion.div>
    </Link>
  );
}