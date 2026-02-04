"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { Hero } from "@/components/hero";
import { TrackList } from "@/components/track-list";
import { AudioPlayer } from "@/components/audio-player";
import { SocialLinks } from "@/components/social-links";
import { useAudioStore } from "@/lib/audio-store";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const { currentTrack } = useAudioStore();
  const mainRef = useRef<HTMLDivElement>(null);
  const musicSectionRef = useRef<HTMLElement>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // GSAP animations
  useEffect(() => {
    if (!hasEntered || !musicSectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".section-title", {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: ".section-title",
          start: "top 80%",
        },
      });
    }, musicSectionRef);

    return () => ctx.revert();
  }, [hasEntered]);

  const handleEnter = () => {
    setHasEntered(true);
    setTimeout(() => {
      musicSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div ref={mainRef} className="relative">
      {/* Hero Section */}
      <Hero onEnter={handleEnter} />

      {/* Music Section */}
      <motion.section
        ref={musicSectionRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: hasEntered ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className={`min-h-screen py-20 px-4 sm:px-8 ${!hasEntered ? 'pointer-events-none' : ''}`}
        id="music"
      >
        <div className="max-w-3xl mx-auto">
          {/* Section Title */}
          <div className="section-title mb-12 text-center">
            <h2 className="text-display text-3xl sm:text-4xl mb-4">
              D E M O S
            </h2>
            <div className="w-24 h-px bg-accent mx-auto" />
          </div>

          {/* Track List */}
          <TrackList />

          {/* Divider */}
          <div className="my-20 flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-muted-foreground text-sm tracking-widest">
              CONNECT
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Social Links */}
          <div className="flex justify-center">
            <SocialLinks />
          </div>

          {/* Footer */}
          <footer className="mt-20 text-center">
            <p className="text-muted-foreground text-sm">
              © 2026 NOOBHEWBIE. Underground since day one.
            </p>
          </footer>
        </div>
      </motion.section>

      {/* Audio Player (fixed bottom) */}
      {currentTrack && <AudioPlayer />}

      {/* Padding for audio player */}
      {currentTrack && <div className="h-24" />}
    </div>
  );
}
