"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { Hero } from "@/components/hero";
import { TrackList } from "@/components/track-list";
import { AudioPlayer } from "@/components/audio-player";
import { SocialLinks } from "@/components/social-links";
import { Gallery } from "@/components/gallery";
import { useAudioStore } from "@/lib/audio-store";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { currentTrack } = useAudioStore();
  const mainRef = useRef<HTMLDivElement>(null);
  const musicSectionRef = useRef<HTMLDivElement>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // GSAP animations
  useEffect(() => {
    if (!musicSectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".section-title", {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".section-title",
          start: "top 80%",
        },
      });
    }, musicSectionRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    musicSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={mainRef} className="relative min-h-screen flex flex-col">
      {/* Hero Section */}
      <Hero onEnter={handleEnter} />

      {/* Main Content - Always visible */}
      <div ref={musicSectionRef} className="flex-1 w-full">
        {/* Demos Section */}
        <section className="py-16 sm:py-24 md:py-32 w-full flex justify-center" id="music">
          <div className="w-full max-w-7xl px-4">
            {/* Section Title */}
            <div className="section-title mb-12 text-center">
              <h2 className="text-display text-3xl sm:text-4xl md:text-5xl mb-4">
                D E M O S
              </h2>
              <div className="w-24 h-px bg-accent mx-auto" />
            </div>

            {/* Track List */}
            <TrackList />
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 sm:py-24 md:py-32 w-full flex justify-center" id="gallery">
          <div className="w-full max-w-7xl px-4">
            {/* Section Title */}
            <div className="section-title mb-12 text-center">
              <h2 className="text-display text-3xl sm:text-4xl md:text-5xl mb-4">
                M O M E N T S
              </h2>
              <div className="w-24 h-px bg-accent mx-auto" />
            </div>

            {/* Gallery */}
            <Gallery />
          </div>
        </section>
      </div>

      {/* Footer with Social Links */}
      <footer className="py-12 px-4 border-t border-border mt-auto">
        <div className="text-center">
          {/* Social Links */}
          <div className="mb-8">
            <p className="text-muted-foreground text-sm tracking-widest mb-6">
              CONNECT
            </p>
            <SocialLinks />
          </div>
          
          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            © 2026 NOODHEWBIE. Underground since day one.
          </p>
        </div>
      </footer>

      {/* Spacer for audio player */}
      <div className={currentTrack ? "h-24" : "h-0"} />

      {/* Audio Player (fixed bottom) */}
      {currentTrack && <AudioPlayer />}
    </div>
  );
}
