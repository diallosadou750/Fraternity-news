import React, { useEffect, useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { api } from "../../lib/api";
import { Calendar, Radio, Tv, Clock } from "lucide-react";

const ProgrammesPage = () => {
  const [programs, setPrograms] = useState([]);
  const [type, setType] = useState("all");

  useEffect(() => {
    (async () => {
      const { data } = await api.get("/programs");
      setPrograms(data);
    })();
  }, []);

  const filtered = type === "all" ? programs : programs.filter((p) => p.type === type);

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="programmes-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-8 h-8 text-emerald-500" />
              <h1 className="text-4xl font-bold text-white">Grille des programmes</h1>
            </div>
            <p className="text-white/60 text-lg">
              Découvrez tous nos programmes radio et télé.
            </p>
          </div>

          <div className="flex gap-2 mb-8">
            {[
              { v: "all", label: "Tous" },
              { v: "radio", label: "Radio", icon: Radio },
              { v: "tv", label: "TV", icon: Tv },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.v}
                  onClick={() => setType(t.v)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    type === t.v
                      ? "bg-emerald-500 text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3" data-testid="programs-list">
            {filtered.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-2xl p-4 transition-colors"
              >
                <div className="text-emerald-500 font-mono text-lg w-32 flex-shrink-0 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {p.time_start}
                </div>
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0 hidden sm:block"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-white font-bold">{p.title}</h3>
                    {p.type === "radio" ? (
                      <Radio className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Tv className="w-4 h-4 text-emerald-500" />
                    )}
                    {p.is_live && (
                      <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-bold">
                        DIRECT
                      </span>
                    )}
                  </div>
                  <p className="text-white/60 text-sm line-clamp-1">
                    {p.description}
                  </p>
                  <p className="text-white/40 text-xs mt-1">
                    Animé par {p.host}
                  </p>
                </div>
                <div className="text-white/50 text-sm hidden md:block">
                  {p.time_start} - {p.time_end}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProgrammesPage;
