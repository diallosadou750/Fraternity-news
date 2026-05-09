import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import { useAuth } from "../../contexts/AuthContext";
import { Newspaper, Users, Calendar, Video, Image as ImageIcon, Plus, TrendingUp } from "lucide-react";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/30 transition-colors">
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <TrendingUp className="w-5 h-5 text-emerald-400" />
    </div>
    <p className="text-white/60 text-sm">{label}</p>
    <p className="text-white text-3xl font-bold mt-1" data-testid={`stat-${label}`}>
      {value ?? "—"}
    </p>
  </div>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [s, a] = await Promise.all([
          api.get("/admin/stats"),
          api.get("/admin/articles?limit=5"),
        ]);
        setStats(s.data);
        setRecent(a.data);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  return (
    <div data-testid="admin-dashboard">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Bonjour, {user?.name} 👋
          </h1>
          <p className="text-white/60 mt-1">
            Voici un aperçu de votre plateforme média.
          </p>
        </div>
        <Link
          to="/admin/articles/new"
          data-testid="dashboard-new-article-btn"
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-amber-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          Nouvel article
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard icon={Newspaper} label="Articles publiés" value={stats.published} color="bg-emerald-500" />
        <StatCard icon={Users} label="Utilisateurs" value={stats.users} color="bg-blue-500" />
        <StatCard icon={Calendar} label="Programmes" value={stats.programs} color="bg-emerald-500" />
        <StatCard icon={Video} label="Vidéos" value={stats.videos} color="bg-purple-500" />
        <StatCard icon={ImageIcon} label="Fichiers médias" value={stats.files} color="bg-pink-500" />
        <StatCard icon={Newspaper} label="Total articles" value={stats.articles} color="bg-amber-500" />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-xl font-bold">Articles récents</h2>
          <Link
            to="/admin/articles"
            className="text-emerald-500 hover:text-emerald-400 text-sm font-medium"
          >
            Voir tout →
          </Link>
        </div>
        <div className="space-y-3" data-testid="recent-articles-list">
          {recent.map((a) => (
            <Link
              key={a.id}
              to={`/admin/articles/${a.id}`}
              className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition-colors"
            >
              <img
                src={a.image}
                alt={a.title}
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium line-clamp-1">{a.title}</p>
                <div className="flex items-center gap-3 text-white/50 text-xs mt-1">
                  <span className="capitalize">{a.category_slug}</span>
                  <span>·</span>
                  <span>{a.author}</span>
                  <span>·</span>
                  <span>{a.views} vues</span>
                </div>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${
                  a.published
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-white/10 text-white/60"
                }`}
              >
                {a.published ? "Publié" : "Brouillon"}
              </span>
            </Link>
          ))}
          {recent.length === 0 && (
            <p className="text-white/50 text-center py-8">Aucun article pour le moment.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
