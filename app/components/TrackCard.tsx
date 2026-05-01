"use client";

import Image from "next/image";
import { Play, Pause, Plus } from "lucide-react";

export interface Track {
  id: number;
  title: string;
  artist: string;
  album: string;
  albumCover: string;
  preview: string;
  duration: number;
  explicit?: boolean;
}

interface TrackCardProps {
  readonly track: Track;
  readonly isPlaying: boolean;
  readonly isCurrentTrack: boolean;
  readonly onPlay: (track: Track) => void;
  readonly onPause: () => void;
  readonly onAdd: (track: Track) => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function TrackCard({
  track,
  isPlaying,
  isCurrentTrack,
  onPlay,
  onPause,
  onAdd,
}: TrackCardProps) {
  return (
    <div className="flex items-center gap-4 p-3 bg-card border border-border rounded-lg hover:bg-card-hover transition-colors group">
      {/* Album Cover */}
      <div className="relative w-14 h-14 flex-shrink-0">
        <div className="relative w-full h-full">
          <Image
            src={track.albumCover || "/placeholder-album.png"}
            alt={track.album}
            fill
            className="object-cover rounded-md"
          />
        </div>
        <button
          onClick={() => (isCurrentTrack && isPlaying ? onPause() : onPlay(track))}
          className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md"
        >
          {isCurrentTrack && isPlaying ? (
            <Pause className="text-white" size={20} />
          ) : (
            <Play className="text-white" size={20} />
          )}
        </button>
      </div>

      {/* Track Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-foreground truncate flex items-center gap-2">
          {track.title}
          {track.explicit && (
            <span className="text-xs bg-zinc-700 px-1.5 py-0.5 rounded">E</span>
          )}
        </h3>
        <p className="text-sm text-zinc-400 truncate">{track.artist}</p>
        <p className="text-xs text-zinc-500 truncate">{track.album}</p>
      </div>

      {/* Duration & Add */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-zinc-500 font-mono">
          {formatDuration(track.duration)}
        </span>
        <button
          onClick={() => onAdd(track)}
          className="p-2 text-zinc-400 hover:text-accent transition-colors"
          title="Add to collection"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}