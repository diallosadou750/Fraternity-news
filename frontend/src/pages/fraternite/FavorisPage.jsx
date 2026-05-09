import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { Heart, Trash2 } from "lucide-react";
import { formatDate, capitalize } from "./HomePage";

const FavorisPage = () => {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    setFavs(JSON.parse(localStorage.getItem("fm_favorites") || "[]"));
  }, []);

  const remove = (id) => {
    const next = favs.filter((f) => f.id !== id);
    localStorage.setItem("fm_favorites", JSON.stringify(next));
    setFavs(next);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="favoris-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <Heart className="w-8 h-8 text-red-500" fill="currentColor" />
              Mes favoris
            </h1>
            <p className="text-white/60 mt-2">
              Retrouvez les articles que vous avez sauvegardés.
            </p>
          </div>

          {favs.length === 0 ? (
            <div className="bg-white/5 rounded-2xl p-12 text-center">
              <Heart className="w-12 h-12 text-white/30 mx-auto mb-3" />
              <p className="text-white/60">
                Aucun favori pour le moment. Cliquez sur le cœur ❤ d'un article
                pour l'ajouter ici.
              </p>
            </div>
          ) : (
            <div className="space-y-3" data-testid="favoris-list">
              {favs.map((f) => (
                <div
                  key={f.id}
                  className="flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-2xl p-4 transition-colors"
                >
                  <Link to={`/article/${f.id}`} className="flex items-center gap-4 flex-1 min-w-0">
                    <img src={f.image} alt="" className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-emerald-500 text-xs font-semibold uppercase tracking-wide">
                        {capitalize(f.category_slug)}
                      </p>
                      <h3 className="text-white font-semibold line-clamp-2">{f.title}</h3>
                      <p className="text-white/50 text-xs mt-1">
                        {f.author} · {formatDate(f.created_at)}
                      </p>
                    </div>
                  </Link>
                  <button
                    onClick={() => remove(f.id)}
                    className="flex-shrink-0 p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FavorisPage;
