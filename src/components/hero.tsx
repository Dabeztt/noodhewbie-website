"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
          className="text-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl mb-12 glitch whitespace-nowrap"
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
          className="text-muted-foreground text-lg sm:text-xl tracking-[0.5em] uppercase my-8"
        >
          Just Making Music
        </motion.p>

        {/* Enter button - Pulse Wave design */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, type: "spring", stiffness: 100 }}
          onClick={onEnter}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="group relative"
        >
          {/* Sound wave rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute inset-0 rounded-full border-2 border-accent/40"
              initial={{ scale: 1, opacity: 0 }}
              animate={isHovering ? {
                scale: [1, 1.5 + ring * 0.3],
                opacity: [0.6, 0],
              } : { scale: 1, opacity: 0 }}
              transition={{
                duration: 1.2,
                delay: ring * 0.2,
                repeat: isHovering ? Infinity : 0,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Main button */}
          <motion.div
            className="relative px-6 py-4 sm:px-10 sm:py-5 rounded-full border-2 border-accent/60 bg-background/80 backdrop-blur-sm"
            whileHover={{ scale: 1.05, borderColor: "rgba(255, 45, 45, 1)" }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {/* Inner glow */}
            <motion.div
              className="absolute inset-0 rounded-full bg-accent/10"
              animate={{ opacity: isHovering ? 0.3 : 0.1 }}
            />
            
            {/* Button content */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-4">
              <motion.div
                animate={{ scale: isHovering ? [1, 1.2, 1.1] : 1 }}
                transition={{ duration: 0.5, repeat: isHovering ? Infinity : 0 }}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent flex items-center justify-center"
              >
                <Play className="h-4 w-4 sm:h-5 sm:w-5 text-white ml-0.5" fill="white" />
              </motion.div>
              <span className="text-base sm:text-lg font-bold tracking-wider uppercase text-foreground">
                Listen Now
              </span>
            </div>
          </motion.div>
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
