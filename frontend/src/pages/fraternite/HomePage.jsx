import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import ArticleCard from "../../components/fraternite/ArticleCard";
import {
  SectionHeader,
  BreakingNewsTicker,
  LiveRadioWidget,
  LiveTVWidget,
  ScheduleWidget,
  TrendingTopics,
} from "../../components/fraternite/Widgets";
import { api } from "../../lib/api";
import { Play } from "lucide-react";

const HomePage = () => {
  const [articles, setArticles] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [arts, vids, cats] = await Promise.all([
          api.get("/articles?limit=12"),
          api.get("/videos?limit=6"),
          api.get("/categories"),
        ]);
        const all = arts.data;
        const feat = all.find((a) => a.featured) || all[0];
        setFeatured(feat);
        setArticles(all.filter((a) => a.id !== feat?.id));
        setVideos(vids.data);
        setCategories(cats.data);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const breakingNews = articles.slice(0, 5).map((a) => ({
    id: a.id,
    title: a.title.slice(0, 50),
    slug: a.category_slug,
  }));

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="home-page">
      <Header />
      <div className="h-[104px]" />

      {breakingNews.length > 0 && <BreakingNewsTicker items={breakingNews} />}

      <main>
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                {featured && (
                  <ArticleCard
                    article={mapArticle(featured)}
                    variant="featured"
                  />
                )}
              </div>
              <div className="lg:col-span-4 space-y-6">
                <LiveRadioWidget />
                <LiveTVWidget />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeader
              title="Dernières actualités"
              subtitle="L'essentiel de l'information africaine"
              link="/actualites"
            />
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              data-testid="latest-news-grid"
            >
              {articles.slice(0, 4).map((a) => (
                <ArticleCard key={a.id} article={mapArticle(a)} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeader title="Explorer par thème" link="/actualites" />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  data-testid={`category-link-${cat.slug}`}
                  className="group bg-white/5 hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/30 rounded-xl p-4 text-center transition-all"
                >
                  <span className="text-white/80 group-hover:text-white font-medium text-sm">
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <SectionHeader title="À la une" link="/actualites" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {articles.slice(4, 10).map((a) => (
                    <ArticleCard key={a.id} article={mapArticle(a)} />
                  ))}
                </div>

                <SectionHeader
                  title="Vidéos"
                  subtitle="Reportages et interviews"
                  link="/videos"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {videos.slice(0, 3).map((v) => (
                    <ArticleCard
                      key={v.id}
                      article={{
                        id: v.id,
                        title: v.title,
                        thumbnail: v.thumbnail,
                        category: v.category,
                        duration: v.duration,
                        views: formatViews(v.views),
                      }}
                      variant="video"
                    />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <ScheduleWidget limit={8} />
                <TrendingTopics />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-amber-600/20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Restez connecté avec l'Afrique
            </h2>
            <p className="text-white/70 text-lg mb-8">
              FraternitéMédia vous accompagne 24h/24 avec une information
              fiable et engagée.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/radio"
                data-testid="cta-radio-btn"
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors"
              >
                <Play className="w-5 h-5" fill="white" />
                Écouter la Radio
              </Link>
              <Link
                to="/tv"
                data-testid="cta-tv-btn"
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors"
              >
                <Play className="w-5 h-5" />
                Regarder la TV
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export function mapArticle(a) {
  return {
    id: a.id,
    title: a.title,
    category: capitalize(a.category_slug),
    categorySlug: a.category_slug,
    image: a.image,
    tag: a.tag,
    tagColor: a.tag_color,
    excerpt: a.excerpt,
    date: formatDate(a.created_at),
    author: a.author,
    readTime: a.read_time,
  };
}

export function capitalize(s) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function formatViews(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return String(n);
}

export default HomePage;
