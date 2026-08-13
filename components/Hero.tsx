"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function BotanicalFlower() {
  return (
    <motion.div
      animate={{
        y: [0, -8, 0],
        rotate: [-0.5, 0.5, -0.5],
      }}
      transition={{
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{
        scale: 1.02,
        rotateY: 4,
        rotateX: -2,
      }}
      style={{
        perspective: 1500,
        transformStyle: "preserve-3d",
      }}
      className="relative h-105 w-90 sm:h-113.75 sm:w-97.5"
    >
      <svg
        viewBox="0 0 420 540"
        className="h-full w-full overflow-visible"
        role="img"
        aria-label="3D Bubble Petal Flower Illustration"
      >
        <defs>
          {/* ATMOSPHERIC GLOW */}
          <radialGradient id="bubbleAura" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#f7d9ee" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#e5bada" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#e5bada" stopOpacity="0" />
          </radialGradient>

          {/* 3D SPHERICAL PETAL GRADIENTS */}
          <radialGradient id="bubblePetal1" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#f7d9ee" />
            <stop offset="65%" stopColor="#c88ebc" />
            <stop offset="100%" stopColor="#733f67" />
          </radialGradient>

          <radialGradient id="bubblePetal2" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#faedf7" />
            <stop offset="30%" stopColor="#e5b8dc" />
            <stop offset="70%" stopColor="#aa6a9d" />
            <stop offset="100%" stopColor="#572d4e" />
          </radialGradient>

          {/* GLOWING CENTER SPHERE */}
          <radialGradient id="centerSphere" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="20%" stopColor="#fae1f5" />
            <stop offset="50%" stopColor="#e39cd3" />
            <stop offset="85%" stopColor="#964b85" />
            <stop offset="100%" stopColor="#4a1c40" />
          </radialGradient>

          {/* STEM & LEAF GRADIENTS */}
          <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2b3d33" />
            <stop offset="50%" stopColor="#5d7568" />
            <stop offset="100%" stopColor="#24332a" />
          </linearGradient>

          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#829b8c" />
            <stop offset="45%" stopColor="#50695b" />
            <stop offset="100%" stopColor="#22332a" />
          </linearGradient>

          {/* SOFT SHADOW */}
          <filter id="bubbleShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#3d263b" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* BACKGROUND GLOW */}
        <circle cx="210" cy="205" r="170" fill="url(#bubbleAura)" />

        {/* STEM */}
        <path
          d="M210 265 C212 335 204 430 196 515"
          fill="none"
          stroke="url(#stemGrad)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* LEFT LEAF */}
        <path
          d="M202 355 C168 335 125 342 98 375 C128 396 168 388 202 355 Z"
          fill="url(#leafGrad)"
          filter="url(#bubbleShadow)"
        />
        <path
          d="M106 371 C135 375 168 368 196 357"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* RIGHT LEAF */}
        <path
          d="M205 410 C240 388 278 398 300 430 C268 445 230 435 205 410 Z"
          fill="url(#leafGrad)"
          filter="url(#bubbleShadow)"
        />
        <path
          d="M212 411 C242 418 270 424 294 429"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* FLOWER HEAD WITH COMPLETE BUBBLE PETALS */}
        <g transform="translate(210, 195)" filter="url(#bubbleShadow)">
          
          {/* BACK BUBBLE PETALS */}
          <circle cx="-62" cy="15" r="48" fill="url(#bubblePetal2)" />
          <circle cx="62" cy="15" r="48" fill="url(#bubblePetal2)" />
          <circle cx="0" cy="62" r="45" fill="url(#bubblePetal2)" />
          <circle cx="-45" cy="52" r="45" fill="url(#bubblePetal2)" />
          <circle cx="45" cy="52" r="45" fill="url(#bubblePetal2)" />

          {/* FRONT BUBBLE PETALS (Complete circle layout matching user reference) */}
          <circle cx="-52" cy="-18" r="50" fill="url(#bubblePetal1)" />
          <circle cx="52" cy="-18" r="50" fill="url(#bubblePetal1)" />
          <circle cx="0" cy="-62" r="48" fill="url(#bubblePetal1)" />

          {/* CENTRAL GLOWING SPHERE */}
          <circle cx="0" cy="5" r="32" fill="url(#centerSphere)" />

          {/* SPHERE HIGHLIGHT SPECK */}
          <circle cx="-9" cy="-5" r="5" fill="#ffffff" opacity="0.6" filter="blur(1px)" />
        </g>

        {/* AMBIENT PARTICLES */}
        <circle cx="90" cy="160" r="2" fill="#ffffff" opacity="0.8" />
        <circle cx="330" cy="140" r="1.5" fill="#ffffff" opacity="0.7" />
        <circle cx="340" cy="260" r="2.2" fill="#f2c4ea" opacity="0.75" />
      </svg>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-18px)] overflow-hidden bg-[#eee5ec]">
      {/* BACKGROUND LIGHT */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-32 top-20 h-105 w-105 rounded-full bg-[#c5a1c2]/35 blur-[120px]" />
        <div className="absolute -right-24 top-[12%] h-125 w-125 rounded-full bg-[#e7cadf]/65 blur-[120px]" />
        <div className="absolute -bottom-55 left-[35%] h-125 w-125 rounded-full bg-[#b99bb8]/25 blur-[130px]" />
      </div>

      {/* DECORATIVE ORB */}
      <motion.div
        className="absolute left-[9%] top-[38%] hidden h-2.5 w-2.5 rounded-full bg-[#a577a3] shadow-[0_0_25px_rgba(165,119,163,0.5)] lg:block"
        animate={{
          y: [0, -18, 0],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-18px)] max-w-7xl items-center px-6 pb-12 pt-28 sm:px-8 lg:px-12 lg:pt-32">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* LABEL */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#765477]/15 bg-white/35 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#735574] backdrop-blur-md">
              <Sparkles size={13} />
              Botanical Discovery
            </div>

            {/* TITLE */}
            <h1 className="max-w-3xl text-[3.45rem] font-medium leading-[0.93] tracking-[-0.055em] text-[#241c2b] sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.65rem]">
              Discover the <br />
              <span className="bg-linear-to-r from-[#936a92] via-[#c18abe] to-[#a879a6] bg-clip-text italic text-transparent">
                language
              </span>{" "}
              <br />
              of flowers.
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#4d4350]/75 sm:text-base sm:leading-8">
              Explore the beauty, symbolism, origins and stories hidden within nature&apos;s most captivating flowers. Discover something beautiful in every bloom.
            </p>

            {/* BUTTONS */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/explore"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[#765477] px-7 py-3.5 text-sm font-medium text-white shadow-[0_14px_35px_rgba(103,74,104,0.22)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#654565] hover:shadow-[0_20px_45px_rgba(103,74,104,0.3)]"
              >
                <span className="absolute inset-y-0 -left-20 w-16 rotate-18 bg-white/25 blur-md transition-all duration-700 group-hover:left-[120%]" />
                <span className="relative">Explore Flowers</span>
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight size={15} />
                </span>
              </Link>

              <Link
                href="#discover"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#765477]/15 bg-white/35 px-7 py-3.5 text-sm font-medium text-[#3a2d3d] backdrop-blur-xl transition-all duration-400 hover:-translate-y-1 hover:bg-white/60 hover:shadow-[0_12px_30px_rgba(80,58,82,0.1)]"
              >
                Discover More
                <span className="text-[#896489] transition-transform duration-300 group-hover:translate-y-1">
                  ↓
                </span>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-135"
          >
            {/* OUTER GLOW */}
            <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4a9d0]/25 blur-[100px]" />

            {/* FRAME */}
            <div className="relative flex aspect-[4/4.7] items-center justify-center overflow-visible rounded-[40px] border border-white/55 bg-linear-to-r from-white/40 via-[#ead3e4]/35 to-[#c5adc6]/25 shadow-[0_30px_90px_rgba(75,52,77,0.15)] backdrop-blur-xl">
              
              {/* TOP ORBIT */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full border border-[#765477]/10"
              />

              {/* BOTTOM ORBIT */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-[#765477]/10"
              />

              {/* FLOWER */}
              <div className="relative -mt-4">
                <BotanicalFlower />
              </div>

              {/* NATURE CARD */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-5 top-[22%] z-20 rounded-2xl border border-white/60 bg-white/60 px-4 py-3 shadow-[0_15px_40px_rgba(75,52,77,0.1)] backdrop-blur-2xl sm:-left-5"
              >
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#756677]/60">Nature</p>
                <p className="mt-1 text-sm font-medium text-[#795679]">In Bloom</p>
              </motion.div>

              {/* DISCOVER CARD */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                className="absolute bottom-[23%] right-5 z-20 rounded-2xl border border-white/15 bg-[#352839]/80 px-4 py-3 text-white shadow-[0_15px_40px_rgba(45,30,48,0.15)] backdrop-blur-2xl sm:-right-3"
              >
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/45">Discover</p>
                <p className="mt-1 text-sm font-medium">10+ Blooms</p>
              </motion.div>

              {/* BOTTOM CARD */}
              <div className="absolute bottom-4 left-4 right-4 z-20 rounded-[22px] border border-white/30 bg-[#33263a]/72 p-3.5 text-white shadow-[0_20px_45px_rgba(44,30,47,0.17)] backdrop-blur-2xl sm:bottom-5 sm:left-5 sm:right-5 sm:p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.18em] text-[#e8c4e5]/65">Featured Bloom</p>
                    <h2 className="mt-1 text-base font-medium sm:text-lg">Botanical Stories</h2>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#f0c9e9]">
                    <Sparkles size={16} />
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#625664]/45 sm:flex"
      >
        Scroll to explore
        <ArrowDown size={12} strokeWidth={1.5} />
      </motion.div>
    </section>
  );
}