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

// Your tracks
const demoTracks: Track[] = [
  { id: "1", title: "Say U Will", duration: "4:30", src: "/audio/say_u_will.mp3" },
  { id: "2", title: "1 Bài Nhạc Love", duration: "3:30", src: "/audio/1_bai_nhac_love.mp3" },
  { id: "3", title: "Speak Out", duration: "4:10", src: "/audio/Speak_out.mp3" },
  { id: "4", title: "Chẳng Giống Giáng Sinh", duration: "3:50", src: "/audio/Chang_giong_giang_sinh.mp3" },
  { id: "5", title: "Aesthetic Girl", duration: "2:45", src: "/audio/Aesthetic_girl.mp3" },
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
