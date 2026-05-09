import React from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { Handshake, Check, MessageCircle, Award, Star, Crown } from "lucide-react";

const tiers = [
  {
    icon: Star,
    name: "Sponsor Bronze",
    price: "500 000",
    period: "GNF / mois",
    color: "from-emerald-700/30 to-amber-900/20",
    border: "border-emerald-600/30",
    features: [
      "3 spots publicitaires / jour",
      "Mention à l'antenne",
      "Logo sur le site web",
      "1 interview d'entreprise / trimestre",
    ],
  },
  {
    icon: Award,
    name: "Sponsor Argent",
    price: "1 500 000",
    period: "GNF / mois",
    color: "from-slate-400/20 to-slate-600/10",
    border: "border-slate-300/30",
    features: [
      "8 spots publicitaires / jour",
      "Parrainage d'une émission",
      "Logo premium sur le site",
      "2 interviews / mois",
      "Post Facebook sponsorisé hebdomadaire",
    ],
    highlight: true,
  },
  {
    icon: Crown,
    name: "Sponsor Or",
    price: "3 500 000",
    period: "GNF / mois",
    color: "from-emerald-500/30 to-amber-600/20",
    border: "border-emerald-500/50",
    features: [
      "Spots illimités",
      "Parrainage émission quotidienne",
      "Logo exclusif en home",
      "Reportage vidéo mensuel (YouTube)",
      "Campagne OneSignal dédiée",
      "Présence sur tous les supports",
    ],
  },
];

const SponsorsPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="sponsors-page">
      <Header />
      <div className="h-[104px]" />

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-500 text-sm font-medium mb-6">
            <Handshake className="w-4 h-4" />
            Sponsors & Partenaires
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Faites rayonner votre marque sur <span className="text-emerald-500">Fraternité Médias 94.9</span>
          </h1>
          <p className="text-white/70 text-lg mt-6 max-w-3xl mx-auto">
            Nos auditeurs écoutent Fraternité Médias chaque jour à
            travers la Moyenne-Guinée et en streaming. Devenez partenaire et
            associez votre image à une radio communautaire de confiance.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="sponsor-tiers">
            {tiers.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.name}
                  className={`relative bg-gradient-to-br ${t.color} border ${t.border} rounded-3xl p-8 ${
                    t.highlight ? "md:-mt-4 md:mb-4 shadow-2xl shadow-emerald-500/10" : ""
                  }`}
                >
                  {t.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-emerald-500 to-amber-600 text-white text-xs font-bold rounded-full uppercase tracking-wide">
                      Populaire
                    </div>
                  )}
                  <Icon className="w-10 h-10 text-emerald-500 mb-4" />
                  <h3 className="text-white text-2xl font-bold">{t.name}</h3>
                  <div className="mt-4 mb-6">
                    <span className="text-white text-4xl font-bold">{t.price}</span>
                    <span className="text-white/60 text-sm ml-2">{t.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {t.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-white/80 text-sm">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://wa.me/224629020259?text=Bonjour%20Fraternit%C3%A9%20FM%2C%20je%20souhaite%20devenir%20sponsor%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`sponsor-cta-${t.name.replace(/\s/g, "-").toLowerCase()}`}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Devenir sponsor
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-1.5 h-8 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
            Formules sur mesure
          </h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-4">
            <p className="text-white/80 leading-relaxed">
              Besoin d'une campagne ponctuelle (lancement produit, événement,
              sensibilisation) ou d'un package personnalisé ? Nous construisons
              avec vous une offre adaptée à vos objectifs et votre budget.
            </p>
            <ul className="space-y-2 text-white/70 text-sm">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" />
                Spots à la carte (à partir de 50 000 GNF / diffusion)
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" />
                Parrainage d'émission spéciale
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" />
                Campagne multicanal (antenne + web + réseaux sociaux)
              </li>
            </ul>
            <a
              href="https://wa.me/224610532824?text=Bonjour%2C%20je%20souhaite%20une%20offre%20sur%20mesure"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Discuter avec l'équipe commerciale
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SponsorsPage;
