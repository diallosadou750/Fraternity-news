import React, { useEffect, useState } from "react";
import { api, formatApiError } from "../../lib/api";
import { AlertTriangle, Radio, Save, Mail, MessageSquare, BarChart3 } from "lucide-react";
import { toast } from "sonner";

const BreakingAdminPage = () => {
  const [form, setForm] = useState({ active: false, text: "", link: "" });
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const [b, s] = await Promise.all([
          api.get("/breaking"),
          api.get("/admin/stats/detailed"),
        ]);
        setForm(b.data);
        setStats(s.data);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const save = async () => {
    try {
      await api.put("/breaking", form);
      toast.success(form.active ? "Flash info activé" : "Flash info désactivé");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  return (
    <div data-testid="admin-breaking-page">
      <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <AlertTriangle className="w-8 h-8 text-red-500" />
        Flash info & Statistiques
      </h1>

      {/* Breaking banner */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white font-bold">Bandeau Flash Info</h2>
            <p className="text-white/60 text-sm">Affiche un bandeau rouge en haut du site public.</p>
          </div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
              className="w-5 h-5 accent-red-500"
              data-testid="breaking-toggle"
            />
            <span className={`font-bold text-sm ${form.active ? "text-red-400" : "text-white/50"}`}>
              {form.active ? "ACTIVÉ" : "Désactivé"}
            </span>
          </label>
        </div>
        <input
          value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })}
          placeholder="Texte du flash (ex: Direct : incendie au marché central de Mamou)"
          maxLength={200}
          data-testid="breaking-text"
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-red-500 mb-3"
        />
        <input
          value={form.link}
          onChange={(e) => setForm({ ...form, link: e.target.value })}
          placeholder="Lien (URL vers l'article, optionnel)"
          data-testid="breaking-link"
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-red-500 mb-4"
        />
        <button
          onClick={save}
          data-testid="breaking-save"
          className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors"
        >
          <Save className="w-4 h-4" />
          Enregistrer
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-emerald-500" />
            Analytics détaillés
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard icon={BarChart3} label="Vues totales" value={stats.total_views} />
            <StatCard icon={Mail} label="Abonnés newsletter" value={stats.newsletter_subs} />
            <StatCard icon={MessageSquare} label="Commentaires" value={stats.comments} />
            <StatCard icon={Radio} label="Messages non lus" value={stats.unread_messages} highlight />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Top 10 articles (vues)</h3>
              <div className="space-y-2">
                {stats.top_articles.map((a, i) => (
                  <div key={a.id} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg">
                    <span className="w-6 h-6 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <p className="text-white/80 text-sm flex-1 line-clamp-1">{a.title}</p>
                    <span className="text-emerald-500 font-bold text-sm">{a.views}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Répartition par catégorie</h3>
              <div className="space-y-3">
                {stats.by_category.map((c) => {
                  const max = Math.max(...stats.by_category.map((x) => x.views || 1));
                  const pct = ((c.views || 0) / max) * 100;
                  return (
                    <div key={c.slug}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white/80 text-sm capitalize">{c.slug}</span>
                        <span className="text-white/50 text-xs">
                          {c.count} article(s) · {c.views} vues
                        </span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-amber-600"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, highlight }) => (
  <div className={`bg-white/5 border rounded-2xl p-4 ${highlight && value > 0 ? "border-red-500/50" : "border-white/10"}`}>
    <Icon className={`w-5 h-5 ${highlight && value > 0 ? "text-red-400" : "text-emerald-500"} mb-2`} />
    <p className="text-white/60 text-xs">{label}</p>
    <p className="text-white text-2xl font-bold mt-1">{value ?? 0}</p>
  </div>
);

export default BreakingAdminPage;
