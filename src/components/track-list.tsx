"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useAudioStore, Track } from "@/lib/audio-store";

interface TrackListProps {
  onTrackSelect?: () => void;
}

export function TrackList({ onTrackSelect }: TrackListProps) {
  const { tracks, currentTrack, setCurrentTrack, setIsPlaying } = useAudioStore();

  const handleTrackClick = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    onTrackSelect?.();
  };

  return (
    <div className="space-y-4">
      {tracks.map((track, index) => (
        <motion.button
          key={track.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => handleTrackClick(track)}
          className={`track-item w-full flex items-center gap-4 p-4 rounded-lg text-left group ${
            currentTrack?.id === track.id ? "active" : ""
          }`}
        >
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-accent transition-colors">
            {currentTrack?.id === track.id ? (
              <div className="flex gap-0.5">
                <span className="w-0.5 h-3 bg-white animate-pulse" />
                <span className="w-0.5 h-4 bg-white animate-pulse delay-75" />
                <span className="w-0.5 h-2 bg-white animate-pulse delay-150" />
              </div>
            ) : (
              <Play className="h-4 w-4 ml-0.5" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{track.title}</p>
            <p className="text-sm text-muted-foreground">NOODHEWBIE</p>
          </div>

          <span className="text-sm text-muted-foreground">{track.duration}</span>
        </motion.button>
      ))}
    </div>
  );
}
