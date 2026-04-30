"use client";

import { Music, Disc3 } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full py-8 border-b border-border">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <Disc3 className="text-black" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground tracking-wide">
              PavementJukebox
            </h1>
            <p className="text-xs text-zinc-500 font-mono">Your music, after hours</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Music size={16} />
          <span className="font-mono">v1.0</span>
        </div>
      </div>
    </header>
  );
}