import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Radio } from 'lucide-react';

const AudioPlayer = ({ streamUrl, title, host, image, isLive = true }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleWaiting = () => setIsLoading(true);
    const handlePlaying = () => setIsLoading(false);
    const handleCanPlay = () => setIsLoading(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        setIsLoading(true);
        await audio.play();
      }
      setIsPlaying(!isPlaying);
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsLoading(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const value = parseFloat(e.target.value);
    setVolume(value);
    if (audioRef.current) {
      audioRef.current.volume = value;
      setIsMuted(value === 0);
    }
  };

  // Visualizer bars animation
  const VisualizerBars = () => (
    <div className="flex items-end gap-0.5 h-8">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className={`w-1 bg-gradient-to-t from-emerald-500 to-orange-400 rounded-full transition-all duration-150 ${
            isPlaying ? 'animate-pulse' : ''
          }`}
          style={{
            height: isPlaying ? `${Math.random() * 100}%` : '20%',
            animationDelay: `${i * 50}ms`,
            animationDuration: `${300 + Math.random() * 200}ms`
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl overflow-hidden">
      <audio ref={audioRef} src={streamUrl} preload="none" />
      
      {/* Header with live indicator */}
      <div className="relative">
        <div className="aspect-[3/1] md:aspect-[4/1] relative overflow-hidden">
          <img 
            src={image || "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=300&fit=crop"}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/60 to-transparent" />
        </div>
        
        {isLive && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            EN DIRECT
          </div>
        )}

        {/* Title overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3">
            <Radio className="w-6 h-6 text-emerald-500" />
            <div>
              <h3 className="text-white font-bold text-lg">{title}</h3>
              {host && <p className="text-white/60 text-sm">Animé par {host}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Player controls */}
      <div className="p-6">
        {/* Visualizer */}
        <div className="flex justify-center mb-6">
          <VisualizerBars />
        </div>

        {/* Main controls */}
        <div className="flex items-center justify-center gap-6 mb-6">
          {!isLive && (
            <button className="text-white/60 hover:text-white transition-colors">
              <SkipBack className="w-6 h-6" />
            </button>
          )}
          
          <button
            onClick={togglePlay}
            disabled={isLoading}
            className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-amber-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-emerald-500/30 transition-all transform hover:scale-105 disabled:opacity-70"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-7 h-7 text-white" />
            ) : (
              <Play className="w-7 h-7 text-white ml-1" />
            )}
          </button>

          {!isLive && (
            <button className="text-white/60 hover:text-white transition-colors">
              <SkipForward className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Volume control */}
        <div className="flex items-center justify-center gap-4">
          <button onClick={toggleMute} className="text-white/60 hover:text-white transition-colors">
            {isMuted || volume === 0 ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="w-32 accent-emerald-500"
          />
          <span className="text-white/40 text-sm w-10">{Math.round(volume * 100)}%</span>
        </div>

        {/* Status */}
        {isPlaying && (
          <p className="text-center text-emerald-500 text-sm mt-4 animate-pulse">
            ♪ Diffusion en cours...
          </p>
        )}
      </div>
    </div>
  );
};

export default AudioPlayer;