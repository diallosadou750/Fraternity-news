import React, { useEffect, useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { api } from "../../lib/api";
import { Radio, MapPin, Users, Target, Heart } from "lucide-react";

const EquipePage = () => {
  const [team, setTeam] = useState([]);
  const [station, setStation] = useState(null);

  useEffect(() => {
    (async () => {
      const [t, s] = await Promise.all([api.get("/team"), api.get("/station")]);
      setTeam(t.data);
      setStation(s.data);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="equipe-page">
      <Header />
      <div className="h-[104px]" />

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-transparent to-amber-600/10" />
        <div className="max-w-5xl mx-auto px-4 relative">
          <div className="flex items-center gap-3 text-emerald-500 mb-4">
            <Radio className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">
              À propos
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Fraternité Médias
          </h1>
          <p className="text-emerald-500 text-xl md:text-2xl font-semibold mt-3">
            94.9 MHz · Radio communautaire guinéenne
          </p>
          <p className="text-white/70 text-lg mt-6 max-w-3xl leading-relaxed">
            {station?.about ||
              "Radio communautaire émettant sur 94.9 MHz depuis Mamou en Guinée."}
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <Target className="w-8 h-8 text-emerald-500 mb-3" />
              <h3 className="text-white font-bold text-lg mb-2">Notre mission</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Informer, éduquer et divertir nos auditeurs dans le respect des
                valeurs de fraternité et de cohésion sociale.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <Users className="w-8 h-8 text-emerald-500 mb-3" />
              <h3 className="text-white font-bold text-lg mb-2">Communauté</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Une radio proche de ses auditeurs, ancrée dans le quotidien des
                habitants de Mamou et de la Moyenne-Guinée.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <Heart className="w-8 h-8 text-emerald-500 mb-3" />
              <h3 className="text-white font-bold text-lg mb-2">Engagement</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Promouvoir la paix, la culture guinéenne et le développement
                local à travers nos programmes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3">
              <span className="w-2 h-10 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
              L'équipe
            </h2>
            <p className="text-white/60 mt-2 text-lg">
              Les femmes et les hommes qui font Fraternité Médias.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            data-testid="team-grid"
          >
            {team.map((m) => (
              <div
                key={m.id}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/30 rounded-2xl overflow-hidden transition-all"
                data-testid={`team-card-${m.id}`}
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-emerald-500/20 to-amber-600/10">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-white font-bold text-lg">{m.name}</h3>
                  <p className="text-emerald-500 text-sm font-semibold mt-1">
                    {m.role}
                  </p>
                  <p className="text-white/60 text-sm mt-3 leading-relaxed">
                    {m.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infos station */}
      {station && (
        <section className="py-16 bg-white/[0.02]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-1.5 h-8 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
              Informations de la station
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Radio className="w-5 h-5 text-emerald-500" />
                  <h3 className="text-white font-bold">Fréquence & diffusion</h3>
                </div>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>
                    <span className="text-white/50">FM :</span> 94.9 MHz
                  </li>
                  <li>
                    <span className="text-white/50">Type :</span>{" "}
                    {station.type}
                  </li>
                  <li>
                    <span className="text-white/50">Streaming :</span> Zeno.fm
                    (24h/24)
                  </li>
                </ul>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  <h3 className="text-white font-bold">Localisation</h3>
                </div>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>
                    <span className="text-white/50">Ville :</span>{" "}
                    {station.city}
                  </li>
                  <li>
                    <span className="text-white/50">Pays :</span>{" "}
                    {station.country}
                  </li>
                  <li>
                    <span className="text-white/50">Adresse :</span>{" "}
                    {station.address}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default EquipePage;
