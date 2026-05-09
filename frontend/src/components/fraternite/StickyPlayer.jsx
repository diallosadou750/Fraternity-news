import React from "react";
import { useAudioPlayer } from "../../contexts/AudioPlayerContext";
import { Play, Pause, X, Volume2, Radio } from "lucide-react";

const StickyPlayer = () => {
  const { currentTrack, isPlaying, loading, volume, setVolume, toggle, stop } = useAudioPlayer();
  if (!currentTrack) return null;

  return (
    <div
      data-testid="sticky-player"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#0d0d14]/95 backdrop-blur-xl border-t border-emerald-500/30 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 py-3">
          <button
            onClick={toggle}
            data-testid="sticky-toggle"
            className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-emerald-500 to-amber-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-emerald-500/30 transition-all"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-white ml-0.5" />
            )}
          </button>

          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="hidden sm:flex items-center gap-2 px-2 py-1 bg-red-600/20 border border-red-500/30 rounded-full flex-shrink-0">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              <span className="text-red-400 text-[10px] font-bold uppercase tracking-wide">Direct</span>
            </div>
            <Radio className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-white text-sm font-semibold truncate">{currentTrack.title}</p>
              {currentTrack.subtitle && (
                <p className="text-white/60 text-xs truncate">{currentTrack.subtitle}</p>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <Volume2 className="w-4 h-4 text-white/60" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-24 accent-emerald-500"
            />
          </div>

          <button
            onClick={stop}
            data-testid="sticky-close"
            className="flex-shrink-0 p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StickyPlayer;
