"use client";

import { Track } from "./TrackCard";
import TrackCard from "./TrackCard";

interface TrackListProps {
  readonly tracks: Track[];
  readonly isPlaying: boolean;
  readonly currentTrack: Track | null;
  readonly onPlay: (track: Track) => void;
  readonly onPause: () => void;
  readonly onAdd: (track: Track) => void;
}

export default function TrackList({
  tracks,
  isPlaying,
  currentTrack,
  onPlay,
  onPause,
  onAdd,
}: TrackListProps) {
  if (tracks.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-2xl space-y-2">
      {tracks.map((track) => (
        <TrackCard
          key={track.id}
          track={track}
          isPlaying={isPlaying}
          isCurrentTrack={currentTrack?.id === track.id}
          onPlay={onPlay}
          onPause={onPause}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}