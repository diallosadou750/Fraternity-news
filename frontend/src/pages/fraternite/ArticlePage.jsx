import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import ArticleCard from "../../components/fraternite/ArticleCard";
import ArticleActions from "../../components/fraternite/ArticleActions";
import CommentsSection from "../../components/fraternite/CommentsSection";
import { TrendingTopics } from "../../components/fraternite/Widgets";
import { api } from "../../lib/api";
import { Clock, User, Eye, Calendar, ArrowLeft } from "lucide-react";
import { mapArticle, formatDate, capitalize } from "./HomePage";

const ArticlePage = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/articles/${id}`);
        setArticle(data);
        const rel = await api.get(
          `/articles?category=${data.category_slug}&limit=4`
        );
        setRelated(rel.data.filter((a) => a.id !== id).slice(0, 3));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Header />
        <div className="h-[104px]" />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl text-white font-bold mb-4">
            Article introuvable
          </h1>
          <Link to="/" className="text-emerald-500 hover:text-emerald-400">
            Retour à l'accueil
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="article-page">
      <Header />
      <div className="h-[104px]" />

      <article className="py-8">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            to="/actualites"
            className="inline-flex items-center gap-2 text-white/60 hover:text-emerald-500 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux actualités
          </Link>

          <div className="mb-6">
            <Link
              to={`/category/${article.category_slug}`}
              className="text-emerald-500 text-sm font-semibold uppercase tracking-wide"
            >
              {capitalize(article.category_slug)}
            </Link>
            <h1
              className="text-3xl md:text-5xl font-bold text-white leading-tight mt-3 mb-4"
              data-testid="article-title"
            >
              {article.title}
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-white/10 mb-8">
            <div className="flex flex-wrap items-center gap-4 text-white/60 text-sm">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {article.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formatDate(article.created_at)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {article.read_time}
              </span>
              <span className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                {article.views} vues
              </span>
            </div>
            <ArticleActions article={article} />
          </div>

          {article.image && (
            <img
              src={article.image}
              alt={article.title}
              className="w-full aspect-video object-cover rounded-2xl mb-8"
            />
          )}

          <div className="prose prose-invert prose-amber max-w-none article-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {article.body}
            </ReactMarkdown>
          </div>

          <CommentsSection articleId={article.id} />

          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-white/10">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
                Articles similaires
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((a) => (
                  <ArticleCard key={a.id} article={mapArticle(a)} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-12">
            <TrendingTopics />
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default ArticlePage;
