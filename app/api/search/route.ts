import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query) {
    return NextResponse.json({ error: "Query required" }, { status: 400 });
  }

  try {
    // Using Deezer API for search
    // Note: This uses the public API which has rate limits
    const response = await fetch(
      `https://api.deezer.com/search?q=${encodeURIComponent(query)}&limit=20`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch from Deezer");
    }

    const data = await response.json();

    // Transform the data to a cleaner format
    const tracks = data.data?.map((track: any) => ({
      id: track.id,
      title: track.title,
      artist: track.artist.name,
      album: track.album.title,
      albumCover: track.album.cover_medium || track.album.cover,
      preview: track.preview,
      duration: track.duration,
      explicit: track.explicit_lyrics,
    })) || [];

    return NextResponse.json({ tracks });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to search tracks" },
      { status: 500 }
    );
  }
}