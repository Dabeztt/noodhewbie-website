"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";
import { Particles } from "./particles";
import { SocialLinks } from "./social-links";

interface HeroProps {
  onEnter: () => void;
}

export function Hero({ onEnter }: HeroProps) {
  const [isHovering, setIsHovering] = useState(false);

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  const title = "NOODHEWBIE";

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <Particles />

      {/* Grid lines background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Team name with glitch effect */}
        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="text-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-8 glitch"
          data-text={title}
        >
          {title.split("").map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="text-muted-foreground text-lg sm:text-xl tracking-[0.5em] uppercase mb-16"
        >
          Underground Rap
        </motion.p>

        {/* Enter button - Premium design */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, type: "spring" }}
          onClick={onEnter}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="group relative px-10 py-5 overflow-hidden"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-accent/20 blur-xl rounded-full"
            animate={{
              scale: isHovering ? 1.5 : 1,
              opacity: isHovering ? 0.8 : 0.4,
            }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Border gradient */}
          <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-accent via-red-400 to-accent">
            <div className="w-full h-full rounded-full bg-background" />
          </div>
          
          {/* Button content */}
          <div className="relative z-10 flex items-center gap-3">
            <motion.div
              animate={{ scale: isHovering ? 1.2 : 1 }}
              transition={{ duration: 0.2 }}
              className="w-10 h-10 rounded-full bg-accent flex items-center justify-center"
            >
              <Play className="h-5 w-5 text-white ml-0.5" />
            </motion.div>
            <span className="text-lg font-bold tracking-wider uppercase text-foreground">
              Nghe Nhạc
            </span>
          </div>

          {/* Hover fill effect */}
          <AnimatePresence>
            {isHovering && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute inset-0 rounded-full bg-accent/10"
              />
            )}
          </AnimatePresence>
        </motion.button>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16"
        >
          <SocialLinks />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
