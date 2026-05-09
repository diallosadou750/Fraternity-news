import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, formatApiError } from "../../lib/api";
import { Plus, Edit2, Trash2, Search, Eye } from "lucide-react";
import { toast } from "sonner";

const ArticlesAdminPage = () => {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/admin/articles");
      setArticles(data);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet article ?")) return;
    try {
      await api.delete(`/articles/${id}`);
      toast.success("Article supprimé");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    }
  };

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div data-testid="admin-articles-page">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Articles</h1>
          <p className="text-white/60 mt-1">{articles.length} article(s) au total</p>
        </div>
        <Link
          to="/admin/articles/new"
          data-testid="new-article-btn"
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-amber-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          Nouvel article
        </Link>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="text"
          data-testid="articles-search"
          placeholder="Rechercher un article..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
        />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-6 py-4">Titre</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-4">Catégorie</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-4">Auteur</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-4">Vues</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-4">Statut</th>
              <th className="text-right text-white/60 text-xs font-semibold uppercase px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading && (
              <tr>
                <td colSpan="6" className="text-center text-white/50 py-12">
                  Chargement...
                </td>
              </tr>
            )}
            {!loading && filtered.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-white/50 py-12">
                  Aucun article trouvé.
                </td>
              </tr>
            )}
            {filtered.map((a) => (
              <tr key={a.id} className="hover:bg-white/5 transition-colors" data-testid={`article-row-${a.id}`}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={a.image} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-white font-medium line-clamp-1 max-w-xs">{a.title}</p>
                      {a.featured && (
                        <span className="text-emerald-500 text-xs font-medium">★ À la une</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-white/70 text-sm capitalize">{a.category_slug}</td>
                <td className="px-4 py-4 text-white/70 text-sm">{a.author}</td>
                <td className="px-4 py-4 text-white/70 text-sm">{a.views}</td>
                <td className="px-4 py-4">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      a.published
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-white/10 text-white/60"
                    }`}
                  >
                    {a.published ? "Publié" : "Brouillon"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/article/${a.id}`}
                      target="_blank"
                      className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                      title="Voir"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/admin/articles/${a.id}`}
                      data-testid={`edit-article-${a.id}`}
                      className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-colors"
                      title="Modifier"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(a.id)}
                      data-testid={`delete-article-${a.id}`}
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ArticlesAdminPage;
