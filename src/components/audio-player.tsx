"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Howl } from "howler";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { useAudioStore } from "@/lib/audio-store";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

export function AudioPlayer() {
  const {
    currentTrack,
    isPlaying,
    progress,
    volume,
    setIsPlaying,
    setProgress,
    setVolume,
    playNext,
    playPrev,
  } = useAudioStore();

  const howlRef = useRef<Howl | null>(null);
  const animationRef = useRef<number>(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [visualizerData, setVisualizerData] = useState<number[]>(new Array(32).fill(5));

  // Update progress function - defined first
  const updateProgress = useCallback(() => {
    if (howlRef.current && howlRef.current.playing()) {
      const seek = howlRef.current.seek() || 0;
      setProgress((seek / (howlRef.current.duration() || 1)) * 100);
      animationRef.current = requestAnimationFrame(updateProgress);
    }
  }, [setProgress]);

  // Simulate visualizer data when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setVisualizerData(
          new Array(32).fill(0).map(() => Math.random() * 100)
        );
      }, 100);
    } else {
      setVisualizerData(new Array(32).fill(5));
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Initialize/Update Howl when track changes
  useEffect(() => {
    if (!currentTrack) return;

    // Cleanup previous
    if (howlRef.current) {
      howlRef.current.unload();
    }

    howlRef.current = new Howl({
      src: [currentTrack.src],
      html5: true,
      volume: volume,
      onload: () => {
        setDuration(howlRef.current?.duration() || 0);
      },
      onend: () => {
        playNext();
      },
      onloaderror: () => {
        // Fallback for demo - just simulate
        setDuration(210); // 3:30
      },
    });

    if (isPlaying) {
      howlRef.current.play();
      updateProgress();
    }

    return () => {
      if (howlRef.current) {
        howlRef.current.unload();
      }
      cancelAnimationFrame(animationRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack]);

  // Handle play state
  useEffect(() => {
    if (!howlRef.current) return;
    
    if (isPlaying) {
      howlRef.current.play();
      updateProgress();
    } else {
      howlRef.current.pause();
      cancelAnimationFrame(animationRef.current);
    }
  }, [isPlaying, updateProgress]);

  // Handle volume
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.volume(isMuted ? 0 : volume);
    }
  }, [volume, isMuted]);

  const handleSeek = (value: number[]) => {
    if (howlRef.current) {
      const seekTo = (value[0] / 100) * (howlRef.current.duration() || duration);
      howlRef.current.seek(seekTo);
      setProgress(value[0]);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const currentTime = (progress / 100) * duration;

  if (!currentTrack) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-border z-50"
    >
      {/* Visualizer */}
      <div className="absolute -top-8 left-0 right-0 h-8 flex items-end justify-center gap-[2px] px-4 overflow-hidden">
        {visualizerData.map((height, i) => (
          <motion.div
            key={i}
            className="visualizer-bar w-1 rounded-t"
            style={{ height: `${Math.max(2, height * 0.3)}px` }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Track Info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentTrack.title}</p>
            <p className="text-xs text-muted-foreground">NOODHEWBIE</p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={playPrev}
            >
              <SkipBack className="h-4 w-4" />
            </Button>

            <Button
              variant="default"
              size="icon"
              className="h-10 w-10 rounded-full bg-accent hover:bg-accent/90"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 text-white" />
              ) : (
                <Play className="h-5 w-5 text-white ml-0.5" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={playNext}
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          {/* Progress */}
          <div className="hidden sm:flex items-center gap-2 flex-1 max-w-md">
            <span className="text-xs text-muted-foreground w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <Slider
              value={[progress]}
              onValueChange={handleSeek}
              max={100}
              step={0.1}
              className="flex-1"
            />
            <span className="text-xs text-muted-foreground w-10">
              {formatTime(duration)}
            </span>
          </div>

          {/* Volume */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume * 100]}
              onValueChange={(v) => setVolume(v[0] / 100)}
              max={100}
              className="w-24"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
