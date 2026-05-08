import React, { createContext, useContext, useRef, useState, useEffect } from "react";

const AudioPlayerContext = createContext(null);

export const AudioPlayerProvider = ({ children }) => {
  const audioRef = useRef(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const play = async (track) => {
    if (!audioRef.current) return;
    if (currentTrack?.url !== track.url) {
      audioRef.current.src = track.url;
      setCurrentTrack(track);
    }
    try {
      setLoading(true);
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const pause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const toggle = () => (isPlaying ? pause() : currentTrack && play(currentTrack));

  const stop = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
    setCurrentTrack(null);
  };

  return (
    <AudioPlayerContext.Provider
      value={{ audioRef, currentTrack, isPlaying, volume, loading, setVolume, play, pause, toggle, stop }}
    >
      {children}
      <audio ref={audioRef} onPlaying={() => { setIsPlaying(true); setLoading(false); }} onPause={() => setIsPlaying(false)} onWaiting={() => setLoading(true)} onCanPlay={() => setLoading(false)} />
    </AudioPlayerContext.Provider>
  );
};

export const useAudioPlayer = () => useContext(AudioPlayerContext);
