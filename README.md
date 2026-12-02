# NOODHEWBIE — Official Artist Website

> *Just Making Music.*

Personal landing page and demo showcase for **NOODHEWBIE**, built with Next.js (App Router), Tailwind CSS v4, Framer Motion, GSAP, Lenis, and Howler.js.

## Features

- **Interactive Hero Section**: Canvas particle background, glitch typography, and animated call-to-action.
- **Music Demos & Audio Player**: Curated track list with a persistent bottom audio player (play/pause, next/previous, seek bar, volume/mute control, and animated visualizer).
- **Moments Gallery**: Image carousel with thumbnail navigation and full-screen lightbox view.
- **Smooth Scrolling & Animations**: Lenis smooth scrolling paired with GSAP ScrollTrigger and Framer Motion transitions.
- **Social Links**: Direct links to YouTube, Instagram, and Facebook.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, React 19, TypeScript)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Radix UI primitives
- **Audio**: [Howler.js](https://howlerjs.com/) + [Zustand](https://zustand-demo.pmnd.rs/)
- **Motion & Scroll**: [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/), [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/Dabeztt/noodhewbie-website.git
cd noodhewbie-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |

## Project Structure

```text
├── public/
│   ├── audio/          # Demo audio tracks (.mp3)
│   └── gallery/        # Gallery images (.webp)
└── src/
    ├── app/            # Next.js App Router layout, page, and global styles
    ├── components/     # Hero, TrackList, AudioPlayer, Gallery, Particles, SocialLinks
    └── lib/            # Zustand audio store and utilities
```

## Customization

- **Tracks**: Update `demoTracks` in `src/lib/audio-store.ts` and place corresponding audio files in `public/audio/`.
- **Gallery**: Update `galleryImages` in `src/components/gallery.tsx` and place images in `public/gallery/`.
- **Social Links**: Update `socials` in `src/components/social-links.tsx`.
- **Site URL / Metadata**: Update `metadataBase` in `src/app/layout.tsx` (or configure `NEXT_PUBLIC_SITE_URL`) before deploying to your domain.
