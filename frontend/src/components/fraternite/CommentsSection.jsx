import React, { useEffect, useState } from "react";
import { api, formatApiError } from "../../lib/api";
import { MessageSquare, Send } from "lucide-react";
import { toast } from "sonner";

const CommentsSection = ({ articleId }) => {
  const [comments, setComments] = useState([]);
  const [author, setAuthor] = useState(localStorage.getItem("fm_author") || "");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get(`/articles/${articleId}/comments`);
      setComments(data);
    } catch {}
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [articleId]);

  const submit = async (e) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;
    setLoading(true);
    try {
      await api.post(`/articles/${articleId}/comments`, { author, content });
      localStorage.setItem("fm_author", author);
      setContent("");
      toast.success("Commentaire publié");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 pt-8 border-t border-white/10" data-testid="comments-section">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <MessageSquare className="w-6 h-6 text-emerald-500" />
        Commentaires ({comments.length})
      </h2>

      <form onSubmit={submit} className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 space-y-3">
        <input
          data-testid="comment-author"
          placeholder="Votre nom"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
          maxLength={80}
        />
        <textarea
          data-testid="comment-content"
          placeholder="Partagez votre avis..."
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 resize-none"
          maxLength={2000}
        />
        <button
          type="submit"
          disabled={loading || !author.trim() || !content.trim()}
          data-testid="comment-submit"
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-amber-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          Publier
        </button>
      </form>

      <div className="space-y-3">
        {comments.map((c) => (
          <div key={c.id} className="bg-white/5 rounded-xl p-4" data-testid={`comment-${c.id}`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-amber-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {c.author.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-white font-medium text-sm">{c.author}</p>
                <p className="text-white/40 text-xs">
                  {new Date(c.created_at).toLocaleString("fr-FR")}
                </p>
              </div>
            </div>
            <p className="text-white/80 text-sm whitespace-pre-wrap">{c.content}</p>
          </div>
        ))}
        {comments.length === 0 && (
          <p className="text-white/40 text-center py-6 text-sm">
            Soyez le premier à commenter.
          </p>
        )}
      </div>
    </div>
  );
};

export default CommentsSection;
