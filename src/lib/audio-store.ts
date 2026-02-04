"use client";

import { create } from "zustand";

export interface Track {
  id: string;
  title: string;
  duration: string;
  src: string;
}

interface AudioState {
  tracks: Track[];
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  volume: number;
  setCurrentTrack: (track: Track) => void;
  setIsPlaying: (playing: boolean) => void;
  setProgress: (progress: number) => void;
  setVolume: (volume: number) => void;
  playNext: () => void;
  playPrev: () => void;
}

// Demo tracks - replace with your actual tracks
const demoTracks: Track[] = [
  { id: "1", title: "Demo Track 01", duration: "3:24", src: "/tracks/track1.mp3" },
  { id: "2", title: "Demo Track 02", duration: "2:58", src: "/tracks/track2.mp3" },
  { id: "3", title: "Demo Track 03", duration: "3:41", src: "/tracks/track3.mp3" },
  { id: "4", title: "Demo Track 04", duration: "3:12", src: "/tracks/track4.mp3" },
];

export const useAudioStore = create<AudioState>((set, get) => ({
  tracks: demoTracks,
  currentTrack: null,
  isPlaying: false,
  progress: 0,
  volume: 0.7,
  
  setCurrentTrack: (track) => set({ currentTrack: track }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setProgress: (progress) => set({ progress }),
  setVolume: (volume) => set({ volume }),
  
  playNext: () => {
    const { tracks, currentTrack } = get();
    if (!currentTrack) return;
    const currentIndex = tracks.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % tracks.length;
    set({ currentTrack: tracks[nextIndex] });
  },
  
  playPrev: () => {
    const { tracks, currentTrack } = get();
    if (!currentTrack) return;
    const currentIndex = tracks.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1;
    set({ currentTrack: tracks[prevIndex] });
  },
}));
