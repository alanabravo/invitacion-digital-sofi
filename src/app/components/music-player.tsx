"use client";

import YouTube from "react-youtube";
import { useState, useRef } from "react";
import { Music, VolumeX, Volume2 } from "lucide-react";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const playerRef = useRef<any>(null);
  
  const onReady = (event: any) => {
    playerRef.current = event.target;
  };

  const startMusic = () => {
    if (playerRef.current) {
      playerRef.current.playVideo();
      setPlaying(true);
      setStarted(true);
    }
  };

  const toggle = () => {
    if (!playerRef.current) return;

    if (playing) {
      playerRef.current.pauseVideo();
      setPlaying(false);
    } else {
      playerRef.current.playVideo();
      setPlaying(true);
    }
  };

  return (
    <>
      <div className="hidden">
        <YouTube
          videoId="HRK_-LNDpcQ"
          opts={{
            playerVars: {
              autoplay: 0,
              loop: 1,
              playlist: "HRK_-LNDpcQ",
            },
          }}
          onReady={onReady}
        />
      </div>

      {!started ? (
        <button
          onClick={startMusic}
          className="fixed top-4 right-4 z-50 bg-white/10 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/20 transition-colors animate-pulse"
        >
          <Volume2 size={18} />
          <span className="text-sm">Activar música</span>
        </button>
      ) : (
        <button
          onClick={toggle}
          className="fixed top-4 right-4 z-50 bg-black/50 backdrop-blur px-3 py-2 rounded-full hover:bg-black/70 transition-colors"
        >
          {playing ? <Music size={18} /> : <VolumeX size={18} />}
        </button>
      )}
    </>
  );
}
