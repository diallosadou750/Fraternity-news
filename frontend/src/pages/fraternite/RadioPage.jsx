import React, { useEffect, useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { ScheduleWidget } from "../../components/fraternite/Widgets";
import { useAudioPlayer } from "../../contexts/AudioPlayerContext";
import { api } from "../../lib/api";
import { Radio, Clock, Play, Pause } from "lucide-react";

const RadioPage = () => {
  const [streams, setStreams] = useState(null);
  const [programs, setPrograms] = useState([]);
  const { play, pause, isPlaying, currentTrack, loading } = useAudioPlayer();

  useEffect(() => {
    (async () => {
      const [s, p] = await Promise.all([
        api.get("/streams"),
        api.get("/programs?type=radio"),
      ]);
      setStreams(s.data);
      setPrograms(p.data);
    })();
  }, []);

  const liveProgram = programs.find((p) => p.is_live) || programs[0];
  const isLive = currentTrack?.url === streams?.radio.url && isPlaying;

  const togglePlay = () => {
    if (!streams) return;
    if (isLive) {
      pause();
    } else {
      play({
        url: streams.radio.url,
        title: liveProgram?.title || streams.radio.current_show || "Fraternité Médias",
        subtitle: liveProgram?.host
          ? `Animé par ${liveProgram.host} · 94.9 MHz`
          : "94.9 MHz",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="radio-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8 pb-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Radio className="w-8 h-8 text-emerald-500" />
              <h1 className="text-4xl font-bold text-white">Fraternité Médias 94.9</h1>
            </div>
            <p className="text-white/60 text-lg">
              La voix de Mamou et de la Moyenne-Guinée, 24h/24 en direct.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl overflow-hidden">
                <div className="relative aspect-[3/1] md:aspect-[4/1]">
                  <img
                    src={
                      liveProgram?.image ||
                      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&h=400&fit=crop"
                    }
                    alt={liveProgram?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/60 to-transparent" />
                  <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    EN DIRECT · 94.9 FM
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-3">
                      <Radio className="w-6 h-6 text-emerald-500" />
                      <div>
                        <h3 className="text-white font-bold text-xl">
                          {liveProgram?.title || streams?.radio.current_show}
                        </h3>
                        {liveProgram?.host && (
                          <p className="text-white/60 text-sm">
                            Animé par {liveProgram.host}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-8 text-center">
                  <button
                    onClick={togglePlay}
                    data-testid="radio-play-btn"
                    className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-amber-600 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-emerald-500/30 transition-all transform hover:scale-105 mx-auto"
                  >
                    {loading && currentTrack?.url === streams?.radio.url ? (
                      <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : isLive ? (
                      <Pause className="w-8 h-8 text-white" />
                    ) : (
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    )}
                  </button>
                  <p className="text-white/70 text-sm mt-4">
                    {isLive
                      ? "♪ Diffusion en cours — continuez à naviguer, l'antenne reste avec vous"
                      : "Cliquez pour écouter en direct"}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
                  Programmes radio
                </h2>
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  data-testid="radio-programs-list"
                >
                  {programs.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white/5 hover:bg-white/10 rounded-2xl p-5 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-white font-bold">{p.title}</h3>
                            {p.is_live && (
                              <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-bold flex-shrink-0 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                DIRECT
                              </span>
                            )}
                          </div>
                          <p className="text-white/60 text-sm mt-1 line-clamp-2">
                            {p.description}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-white/50 text-xs">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {p.time_start} - {p.time_end}
                            </span>
                            {p.host && <span>· {p.host}</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <ScheduleWidget limit={12} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RadioPage;
