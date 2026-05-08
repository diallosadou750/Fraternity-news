import React, { useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { Heart, Copy, MessageCircle, Smartphone } from "lucide-react";
import { toast } from "sonner";

const operators = [
  {
    id: "orange",
    name: "Orange Money",
    color: "bg-orange-500",
    number: "+224 629 020 259",
    code: "*144#",
    steps: [
      "Composer *144# sur votre téléphone Orange",
      "Choisir « Transfert d'argent »",
      "Entrer le numéro : 629 020 259",
      "Saisir le montant du don",
      "Valider avec votre code secret",
    ],
  },
  {
    id: "mtn",
    name: "MTN Mobile Money",
    color: "bg-yellow-500",
    number: "+224 610 532 824",
    code: "*133#",
    steps: [
      "Composer *133# sur votre téléphone MTN",
      "Choisir « Envoyer de l'argent »",
      "Entrer le numéro : 610 532 824",
      "Saisir le montant du don",
      "Valider avec votre code MTN",
    ],
  },
];

const amounts = [10000, 25000, 50000, 100000, 250000, 500000];

const DonsPage = () => {
  const [selected, setSelected] = useState(null);
  const [amount, setAmount] = useState(25000);

  const copy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copié !");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="dons-page">
      <Header />
      <div className="h-[104px]" />

      {/* Hero */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl justify-center mb-6 shadow-lg shadow-amber-500/25">
            <Heart className="w-8 h-8 text-white" fill="white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Soutenez Radio Fraternité FM
          </h1>
          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Votre don nous permet de continuer à informer, éduquer et divertir
            les auditeurs de Mamou et de la Moyenne-Guinée. Chaque contribution
            compte, quelle que soit sa taille.
          </p>
        </div>
      </section>

      {/* Amount selector */}
      <section className="pb-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <label className="block text-white/70 text-sm font-medium mb-3">
              Choisissez votre montant (en Francs Guinéens)
            </label>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {amounts.map((a) => (
                <button
                  key={a}
                  onClick={() => setAmount(a)}
                  data-testid={`amount-${a}`}
                  className={`px-3 py-3 rounded-xl font-bold transition-all ${
                    amount === a
                      ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {a.toLocaleString("fr-FR")} GNF
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                data-testid="amount-custom"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-lg font-bold focus:outline-none focus:border-amber-500"
                placeholder="Montant personnalisé"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 text-sm">
                GNF
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Operators */}
      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Smartphone className="w-6 h-6 text-amber-500" />
            Choisissez votre moyen de paiement
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="operators-list">
            {operators.map((op) => (
              <button
                key={op.id}
                onClick={() => setSelected(op)}
                data-testid={`operator-${op.id}`}
                className={`text-left p-5 rounded-2xl border transition-all ${
                  selected?.id === op.id
                    ? "bg-white/10 border-amber-500"
                    : "bg-white/5 border-white/10 hover:bg-white/10"
                }`}
              >
                <div className={`w-12 h-12 ${op.color} rounded-xl flex items-center justify-center font-black text-white text-lg mb-3`}>
                  {op.id === "orange" ? "O" : "MTN"}
                </div>
                <h3 className="text-white font-bold">{op.name}</h3>
                <p className="text-white/60 text-sm mt-1">
                  {op.number}
                </p>
              </button>
            ))}
          </div>

          {selected && (
            <div
              className="mt-6 bg-gradient-to-br from-amber-500/10 to-orange-600/5 border border-amber-500/30 rounded-2xl p-6"
              data-testid="operator-instructions"
            >
              <h3 className="text-white font-bold text-lg mb-1">
                Faire un don via {selected.name}
              </h3>
              <p className="text-white/60 text-sm mb-4">
                Montant à envoyer :{" "}
                <span className="text-amber-500 font-bold">
                  {amount.toLocaleString("fr-FR")} GNF
                </span>
              </p>

              <div className="bg-white/5 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wide">
                      Numéro de retrait
                    </p>
                    <p className="text-white text-lg font-bold font-mono mt-1">
                      {selected.number}
                    </p>
                  </div>
                  <button
                    onClick={() => copy(selected.number)}
                    className="flex items-center gap-1 px-3 py-2 bg-white/10 hover:bg-amber-500 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    Copier
                  </button>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wide">
                      Code USSD
                    </p>
                    <p className="text-white text-lg font-bold font-mono mt-1">
                      {selected.code}
                    </p>
                  </div>
                  <a
                    href={`tel:${selected.code}`}
                    className="flex items-center gap-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Appeler
                  </a>
                </div>
              </div>

              <h4 className="text-white font-semibold mb-2">Étapes :</h4>
              <ol className="space-y-2 mb-5">
                {selected.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-white/80 text-sm">
                    <span className="flex-shrink-0 w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-xs">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <a
                href={`https://wa.me/224629020259?text=Bonjour%2C%20j%27ai%20fait%20un%20don%20de%20${amount}%20GNF%20via%20${encodeURIComponent(selected.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-confirm-btn"
                className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Confirmer mon don sur WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Thanks */}
      <section className="py-16 bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-amber-600/20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Heart className="w-12 h-12 text-amber-500 mx-auto mb-4" fill="#f59e0b" />
          <h2 className="text-3xl font-bold text-white mb-3">Merci !</h2>
          <p className="text-white/80 text-lg">
            Chaque don, grand ou petit, nous aide à maintenir le signal de
            Fraternité FM 94.9 MHz pour toute la communauté.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DonsPage;
