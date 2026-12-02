"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

// Your gallery images
const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/gallery/img1.webp",
    alt: "Moment 1",
    caption: "Studio vibes 🎙️",
  },
  {
    id: "2",
    src: "/gallery/img2.webp",
    alt: "Moment 2",
    caption: "Making beats 🔥",
  },
  {
    id: "3",
    src: "/gallery/img3.webp",
    alt: "Moment 3",
    caption: "The journey 👊",
  },
  {
    id: "4",
    src: "/gallery/img4.webp",
    alt: "Moment 4",
    caption: "Recording session 🎤",
  },
  {
    id: "5",
    src: "/gallery/img5.webp",
    alt: "Moment 5",
    caption: "Behind the scenes 📸",
  },
  {
    id: "6",
    src: "/gallery/img6.webp",
    alt: "Moment 6",
    caption: "Just making music 🌙",
  },
];

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const slideNext = () => {
    setCurrentIndex((prev) => 
      prev + 1 >= galleryImages.length ? 0 : prev + 1
    );
  };

  const slidePrev = () => {
    setCurrentIndex((prev) => 
      prev - 1 < 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentImage = galleryImages[currentIndex];

  return (
    <>
      <div className="relative">
        {/* Main Carousel - Simpler single image display */}
        <div 
          className="relative overflow-hidden rounded-xl cursor-pointer border border-border"
          onClick={() => setSelectedImage(currentImage)}
        >
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="aspect-[16/9] relative bg-black rounded-xl overflow-hidden group"
          >
            {/* Actual image */}
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-contain"
              priority={currentIndex === 0}
            />

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full" style={{
                backgroundImage: `repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 10px,
                  rgba(255,255,255,0.05) 10px,
                  rgba(255,255,255,0.05) 20px
                )`,
              }} />
            </div>

            {/* Counter badge */}
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 rounded-full text-sm">
              {currentIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={(e) => { e.stopPropagation(); slidePrev(); }}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent transition-colors z-10"
          aria-label="Previous"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); slideNext(); }}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent transition-colors z-10"
          aria-label="Next"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? "w-8 bg-accent" 
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Thumbnail Preview - hidden on mobile */}
        <div className="hidden sm:flex gap-2 mt-6 justify-center flex-wrap">
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => goToSlide(index)}
              className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all flex items-center justify-center bg-muted ${
                index === currentIndex 
                  ? "border-accent" 
                  : "border-transparent opacity-50 hover:opacity-100"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              <div className="relative aspect-video bg-muted rounded-xl overflow-hidden flex items-center justify-center">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />
                <p className="absolute bottom-4 left-0 right-0 text-center text-xl font-medium text-white">
                  {selectedImage.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
