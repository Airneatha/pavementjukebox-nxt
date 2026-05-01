"use client";

import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import TrackList from "./components/TrackList";
import AudioPlayer from "./components/AudioPlayer";
import { Track } from "./components/TrackCard";
import { Disc3 } from "lucide-react";

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [collection, setCollection] = useState<Track[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      if (data.tracks) {
        setTracks(data.tracks);
      }
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlay = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleAddToCollection = (track: Track) => {
    const isInCollection = collection.some((t) => t.id === track.id);
    if (!isInCollection) {
      setCollection([...collection, track]);
    }
  };

  // Determine which view to show
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center py-16">
          <Disc3 className="text-accent animate-spin" size={48} />
          <p className="mt-4 text-zinc-500 font-mono">Searching the archives...</p>
        </div>
      );
    }

    if (hasSearched && tracks.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Disc3 className="text-zinc-700" size={48} />
          <p className="mt-4 text-zinc-500">No tracks found. Try a different search.</p>
        </div>
      );
    }

    if (!hasSearched) {
      return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-20 h-20 bg-card border border-border rounded-full flex items-center justify-center mb-6">
            <Disc3 className="text-accent" size={40} />
          </div>
          <h2 className="text-xl font-medium text-foreground mb-2">
            Welcome to PavementJukebox
          </h2>
          <p className="text-zinc-500 max-w-md">
            Search for your favorite tracks, artists, or albums. Your music, after hours.
          </p>
        </div>
      );
    }

    return (
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-medium text-foreground">Search Results</h2>
          <span className="text-xs text-zinc-500 font-mono">({tracks.length})</span>
        </div>
        <TrackList
          tracks={tracks}
          isPlaying={isPlaying}
          currentTrack={currentTrack}
          onPlay={handlePlay}
          onPause={handlePause}
          onAdd={handleAddToCollection}
        />
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Search Section */}
        <section className="mb-12">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </section>

        {/* Results or Empty State */}
        {renderContent()}
      </main>

      {/* Audio Player */}
      <AudioPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onPause={handlePause}
      />
    </div>
  );
}