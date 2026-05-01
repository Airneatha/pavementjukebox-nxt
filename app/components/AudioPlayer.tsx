"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Track } from "./TrackCard";
import { SkipBack, SkipForward, Play, Pause, Volume2 } from "lucide-react";

interface AudioPlayerProps {
  readonly currentTrack: Track | null;
  readonly isPlaying: boolean;
  readonly onPlay: () => void;
  readonly onPause: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function AudioPlayer({
  currentTrack,
  isPlaying,
  onPlay,
  onPause,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number.parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setProgress(time);
    }
  };

  if (!currentTrack) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
        <div className="max-w-2xl mx-auto flex items-center justify-center h-12 text-zinc-500">
          Select a track to play
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-50">
      <div className="max-w-2xl mx-auto">
        {/* Hidden audio element */}
        <audio
          ref={audioRef}
          src={currentTrack.preview}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => onPause()}
          autoPlay={isPlaying}
        >
          <track kind="captions" />
        </audio>

        {/* Player UI */}
        <div className="flex items-center gap-4">
          {/* Track Info */}
          <div className="flex items-center gap-3 w-1/3">
            <div className="w-12 h-12 relative flex-shrink-0">
              <Image
                src={currentTrack.albumCover || "/placeholder-album.png"}
                alt={currentTrack.album}
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-medium text-foreground truncate">
                {currentTrack.title}
              </h4>
              <p className="text-xs text-zinc-400 truncate">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <div className="flex items-center gap-4">
              <button className="text-zinc-400 hover:text-foreground transition-colors">
                <SkipBack size={20} />
              </button>
              <button
                onClick={isPlaying ? onPause : onPlay}
                className="w-10 h-10 bg-accent rounded-full flex items-center justify-center hover:bg-accent-dim transition-colors"
              >
                {isPlaying ? (
                  <Pause className="text-black" size={20} />
                ) : (
                  <Play className="text-black ml-0.5" size={20} />
                )}
              </button>
              <button className="text-zinc-400 hover:text-foreground transition-colors">
                <SkipForward size={20} />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full flex items-center gap-2">
              <span className="text-xs text-zinc-500 font-mono w-10">
                {formatDuration(Math.floor(progress))}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 0}
                value={progress}
                onChange={handleSeek}
                className="flex-1 h-1 bg-zinc-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:rounded-full"
              />
              <span className="text-xs text-zinc-500 font-mono w-10">
                {formatDuration(Math.floor(duration))}
              </span>
            </div>
          </div>

          {/* Volume */}
          <div className="w-1/3 flex items-center justify-end gap-2">
            <Volume2 size={18} className="text-zinc-400" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              value={volume}
              onChange={(e) => setVolume(Number.parseFloat(e.target.value))}
              className="w-20 h-1 bg-zinc-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}