"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-b from-gray-900 via-black to-gray-800 text-white">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.2),transparent)] blur-3xl" />

      {/* Main cinematic poster */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10"
      >
        <Image
          src="/images/hero/main-poster.jpg"
          alt="Cinematic Hero"
          width={600}
          height={800}
          className="rounded-2xl shadow-glow-red"
        />
      </motion.div>

      {/* Floating smaller images */}
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-20 left-10 z-20"
      >
        <Image
          src="/images/hero/side-1.jpg"
          alt="Film still"
          width={200}
          height={300}
          className="rounded-lg shadow-glow-white"
        />
      </motion.div>

      <motion.div
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="absolute bottom-20 right-10 z-20"
      >
        <Image
          src="/images/hero/side-2.jpg"
          alt="Film still"
          width={220}
          height={320}
          className="rounded-lg shadow-glow-red"
        />
      </motion.div>

      {/* Text Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-30 px-6">
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-5xl md:text-7xl font-extrabold drop-shadow-lg"
        >
          Wavelox Studios
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-4 max-w-2xl text-gray-300 text-lg md:text-xl"
        >
          Crafting cinematic experiences that captivate, inspire, and transcend
          the screen.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 flex gap-4"
        >
          <button className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full shadow-glow-red font-semibold transition">
            Watch Showreel
          </button>
          <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 backdrop-blur-sm font-semibold">
            Explore Portfolio
          </button>
        </motion.div>
      </div>
    </section>
  );
}

