import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { api, formatApiError } from "../../lib/api";
import { Save, ArrowLeft, Upload, Eye } from "lucide-react";
import { toast } from "sonner";

const empty = {
  title: "",
  category_slug: "politique",
  excerpt: "",
  body: "## Mon article\n\nÉcrivez votre contenu en **Markdown**.",
  image: "",
  author: "",
  tag: "",
  tag_color: "",
  featured: false,
  published: true,
  read_time: "5 min",
};

const ArticleEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;
  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState("edit");
  const [uploading, setUploading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showAi, setShowAi] = useState(false);

  const aiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    try {
      const { data } = await api.post("/ai/assist", { prompt: aiPrompt });
      const draft = data.draft || "";
      // Extract first # title as article title if form.title is empty
      const titleMatch = draft.match(/^#\s+(.+)$/m);
      if (titleMatch && !form.title) {
        setForm((f) => ({ ...f, title: titleMatch[1].trim() }));
      }
      // Remove the first H1 from body
      const body = draft.replace(/^#\s+.+$/m, "").trim();
      setForm((f) => ({ ...f, body }));
      toast.success("Article généré par l'IA — relisez et ajustez");
      setShowAi(false);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    } finally {
      setAiLoading(false);
    }
  };

  const aiSummarize = async () => {
    if (!form.body.trim()) {
      toast.error("Le corps de l'article est vide");
      return;
    }
    try {
      const { data } = await api.post("/ai/summarize", { body: form.body });
      setForm((f) => ({ ...f, excerpt: data.summary }));
      toast.success("Chapeau généré automatiquement");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    }
  };

  useEffect(() => {
    (async () => {
      const cats = await api.get("/categories");
      setCategories(cats.data);
      if (!isNew) {
        setLoading(true);
        try {
          const { data } = await api.get(`/articles/${id}`);
          setForm({
            title: data.title || "",
            category_slug: data.category_slug || "politique",
            excerpt: data.excerpt || "",
            body: data.body || "",
            image: data.image || "",
            author: data.author || "",
            tag: data.tag || "",
            tag_color: data.tag_color || "",
            featured: !!data.featured,
            published: !!data.published,
            read_time: data.read_time || "5 min",
          });
        } catch (e) {
          toast.error("Article introuvable");
        } finally {
          setLoading(false);
        }
      }
    })();
  }, [id, isNew]);

  const upload = async (file) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/uploads", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const fullUrl = `${process.env.REACT_APP_BACKEND_URL}${data.url}`;
      setForm((f) => ({ ...f, image: fullUrl }));
      toast.success("Image uploadée");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, tag: form.tag || null, tag_color: form.tag_color || null };
      if (isNew) {
        const { data } = await api.post("/articles", payload);
        toast.success("Article créé");
        navigate(`/admin/articles/${data.id}`);
      } else {
        await api.put(`/articles/${id}`, payload);
        toast.success("Article enregistré");
      }
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-12 h-12 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} data-testid="article-edit-page">
      <div className="flex items-center justify-between mb-6">
        <Link
          to="/admin/articles"
          className="flex items-center gap-2 text-white/60 hover:text-emerald-500 text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Link>
        <div className="flex items-center gap-3">
          {!isNew && (
            <Link
              to={`/article/${id}`}
              target="_blank"
              className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-xl transition-colors"
            >
              <Eye className="w-4 h-4" />
              Aperçu
            </Link>
          )}
          <button
            type="submit"
            disabled={saving}
            data-testid="article-save-btn"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-amber-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? "Enregistrement..." : isNew ? "Créer" : "Enregistrer"}
          </button>
        </div>
      </div>

      <h1 className="text-3xl font-bold text-white mb-6">
        {isNew ? "Nouvel article" : "Modifier l'article"}
      </h1>

      {isNew && (
        <div className="mb-6">
          {!showAi ? (
            <button
              type="button"
              onClick={() => setShowAi(true)}
              data-testid="ai-assist-btn"
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Assistant IA rédacteur
            </button>
          ) : (
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-600/5 border border-purple-500/30 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h3 className="text-white font-bold">Assistant IA — Générer un brouillon</h3>
              </div>
              <p className="text-white/70 text-sm">
                Décrivez brièvement le sujet. L'IA produira un article complet
                en Markdown à relire et ajuster.
              </p>
              <textarea
                rows={3}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                data-testid="ai-prompt"
                placeholder="Ex: Inauguration d'un forage à Kégnéko, 200 familles bénéficiaires, financement partenaire français"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-500 resize-none"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={aiGenerate}
                  disabled={aiLoading || !aiPrompt.trim()}
                  data-testid="ai-generate"
                  className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
                >
                  {aiLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Wand2 className="w-4 h-4" />
                  )}
                  {aiLoading ? "Génération..." : "Générer"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAi(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm rounded-xl transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label className="block text-white/70 text-sm font-medium mb-2">Titre</label>
            <input
              required
              data-testid="article-title-input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-lg focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-white/70 text-sm font-medium">Chapeau</label>
              <button
                type="button"
                onClick={aiSummarize}
                data-testid="ai-summarize"
                className="flex items-center gap-1 text-purple-400 hover:text-purple-300 text-xs font-medium"
              >
                <Sparkles className="w-3 h-3" />
                Générer depuis le corps
              </button>
            </div>
            <textarea
              required
              data-testid="article-excerpt-input"
              rows={3}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-white/70 text-sm font-medium">
                Contenu (Markdown)
              </label>
              <div className="flex gap-1 bg-white/5 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => setTab("edit")}
                  className={`px-3 py-1 rounded-md text-xs font-medium ${
                    tab === "edit" ? "bg-emerald-500 text-white" : "text-white/60"
                  }`}
                >
                  Édition
                </button>
                <button
                  type="button"
                  onClick={() => setTab("preview")}
                  className={`px-3 py-1 rounded-md text-xs font-medium ${
                    tab === "preview" ? "bg-emerald-500 text-white" : "text-white/60"
                  }`}
                >
                  Aperçu
                </button>
              </div>
            </div>
            {tab === "edit" ? (
              <textarea
                required
                data-testid="article-body-input"
                rows={20}
                value={form.body}
                onChange={(e) => setForm({ ...form, body: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-mono text-sm focus:outline-none focus:border-emerald-500"
              />
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 prose prose-invert max-w-none article-body min-h-[200px]">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{form.body}</ReactMarkdown>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
            <h3 className="text-white font-bold">Publication</h3>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="w-4 h-4 accent-emerald-500"
              />
              <span className="text-white/80 text-sm">Publié</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="w-4 h-4 accent-emerald-500"
              />
              <span className="text-white/80 text-sm">Mettre à la une</span>
            </label>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
            <h3 className="text-white font-bold">Catégorisation</h3>
            <div>
              <label className="block text-white/70 text-xs font-medium mb-1">Catégorie</label>
              <select
                data-testid="article-category-select"
                value={form.category_slug}
                onChange={(e) => setForm({ ...form, category_slug: e.target.value })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug} className="bg-[#0a0a0f]">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-white/70 text-xs font-medium mb-1">Auteur</label>
              <input
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                placeholder="Rédaction"
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs font-medium mb-1">Tag</label>
              <input
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                placeholder="EN DIRECT, Événement..."
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs font-medium mb-1">
                Couleur du tag
              </label>
              <select
                value={form.tag_color || ""}
                onChange={(e) => setForm({ ...form, tag_color: e.target.value })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
              >
                <option value="" className="bg-[#0a0a0f]">Par défaut</option>
                <option value="live" className="bg-[#0a0a0f]">Live (rouge)</option>
              </select>
            </div>
            <div>
              <label className="block text-white/70 text-xs font-medium mb-1">
                Temps de lecture
              </label>
              <input
                value={form.read_time}
                onChange={(e) => setForm({ ...form, read_time: e.target.value })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
            <h3 className="text-white font-bold">Image de couverture</h3>
            {form.image && (
              <img
                src={form.image}
                alt="cover"
                className="w-full aspect-video object-cover rounded-lg"
              />
            )}
            <input
              data-testid="article-image-url"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="URL de l'image"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
            />
            <label className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-dashed border-white/20 text-white/70 text-sm rounded-xl cursor-pointer transition-colors">
              <Upload className="w-4 h-4" />
              {uploading ? "Upload..." : "Uploader une image"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files[0] && upload(e.target.files[0])}
              />
            </label>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ArticleEditPage;
