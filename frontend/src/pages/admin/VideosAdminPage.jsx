import React, { useEffect, useState } from "react";
import { api, formatApiError } from "../../lib/api";
import { Plus, Trash2, Video as VideoIcon } from "lucide-react";
import { toast } from "sonner";

const empty = {
  title: "",
  duration: "",
  views: 0,
  thumbnail: "",
  category: "politique",
  video_url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
};

const VideosAdminPage = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(empty);

  const load = async () => {
    const [v, c] = await Promise.all([api.get("/videos"), api.get("/categories")]);
    setItems(v.data);
    setCategories(c.data);
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/videos", { ...form, views: Number(form.views) || 0 });
      toast.success("Vidéo ajoutée");
      setForm(empty);
      setShowForm(false);
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Supprimer cette vidéo ?")) return;
    try {
      await api.delete(`/videos/${id}`);
      toast.success("Vidéo supprimée");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  return (
    <div data-testid="admin-videos-page">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <VideoIcon className="w-8 h-8 text-emerald-500" />
            Vidéos
          </h1>
          <p className="text-white/60 mt-1">{items.length} vidéo(s)</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-amber-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          Nouvelle vidéo
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={onSubmit}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              placeholder="Titre"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
            <input
              required
              placeholder="Durée (ex: 12:30)"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
            <input
              required
              placeholder="URL miniature"
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500"
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug} className="bg-[#0a0a0f]">
                  {c.name}
                </option>
              ))}
            </select>
            <input
              required
              placeholder="URL vidéo (HLS .m3u8 ou .mp4)"
              value={form.video_url}
              onChange={(e) => setForm({ ...form, video_url: e.target.value })}
              className="md:col-span-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors"
            >
              Créer
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((v) => (
          <div key={v.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <img src={v.thumbnail} alt={v.title} className="w-full aspect-video object-cover" />
            <div className="p-5">
              <span className="text-emerald-500 text-xs uppercase tracking-wide font-semibold">
                {v.category}
              </span>
              <h3 className="text-white font-bold mt-1 line-clamp-2">{v.title}</h3>
              <p className="text-white/50 text-xs mt-2">
                {v.duration} · {v.views} vues
              </p>
              <button
                onClick={() => onDelete(v.id)}
                className="mt-4 w-full flex items-center justify-center gap-2 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg text-sm transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideosAdminPage;
