import React, { useEffect, useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import VideoPlayer from "../../components/fraternite/VideoPlayer";
import { ScheduleWidget } from "../../components/fraternite/Widgets";
import { api } from "../../lib/api";
import { Tv, Clock } from "lucide-react";

const TVPage = () => {
  const [streams, setStreams] = useState(null);
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    (async () => {
      const [s, p] = await Promise.all([
        api.get("/streams"),
        api.get("/programs?type=tv"),
      ]);
      setStreams(s.data);
      setPrograms(p.data);
    })();
  }, []);

  const liveProgram = programs.find((p) => p.is_live) || programs[0];

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="tv-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Tv className="w-8 h-8 text-emerald-500" />
              <h1 className="text-4xl font-bold text-white">Fraternité TV</h1>
            </div>
            <p className="text-white/60 text-lg">
              L'image au service de l'information panafricaine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {streams && (
                <VideoPlayer
                  src={streams.tv.url}
                  title={liveProgram?.title || streams.tv.current_show}
                  isLive
                  poster={liveProgram?.image}
                />
              )}
              <div className="mt-4 p-5 bg-white/5 rounded-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    EN DIRECT
                  </span>
                  <span className="text-emerald-500 text-xs uppercase tracking-wide">
                    {liveProgram?.type || "TV"}
                  </span>
                </div>
                <h2 className="text-white text-xl font-bold">
                  {liveProgram?.title || streams?.tv.current_show}
                </h2>
                <p className="text-white/60 text-sm mt-1">
                  {liveProgram?.description}
                </p>
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
                  Programmes TV
                </h2>
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  data-testid="tv-programs-list"
                >
                  {programs.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white/5 hover:bg-white/10 rounded-2xl overflow-hidden transition-colors"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full aspect-video object-cover"
                      />
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-white font-bold">{p.title}</h3>
                          {p.is_live && (
                            <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-bold flex-shrink-0">
                              DIRECT
                            </span>
                          )}
                        </div>
                        <p className="text-white/60 text-sm mt-1 line-clamp-2">
                          {p.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-white/50 text-xs">
                          <Clock className="w-3 h-3" />
                          {p.time_start} - {p.time_end}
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

export default TVPage;
