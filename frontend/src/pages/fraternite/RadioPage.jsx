import React, { useEffect, useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import AudioPlayer from "../../components/fraternite/AudioPlayer";
import { ScheduleWidget } from "../../components/fraternite/Widgets";
import { api } from "../../lib/api";
import { Radio, Clock } from "lucide-react";

const RadioPage = () => {
  const [streams, setStreams] = useState(null);
  const [programs, setPrograms] = useState([]);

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

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="radio-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Radio className="w-8 h-8 text-amber-500" />
              <h1 className="text-4xl font-bold text-white">Fraternité Radio</h1>
            </div>
            <p className="text-white/60 text-lg">
              La voix de l'Afrique 24h/24, partout dans le monde.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {streams && (
                <AudioPlayer
                  streamUrl={streams.radio.url}
                  title={
                    liveProgram?.title || streams.radio.current_show
                  }
                  host={liveProgram?.host || streams.radio.host}
                  image={liveProgram?.image}
                  isLive
                />
              )}

              <div className="mt-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-gradient-to-b from-amber-500 to-orange-600 rounded-full" />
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
                            <span>· {p.host}</span>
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
