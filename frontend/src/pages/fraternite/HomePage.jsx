import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/fraternite/Header';
import Footer from '../components/fraternite/Footer';
import ArticleCard from '../components/fraternite/ArticleCard';
import { 
  SectionHeader, 
  BreakingNewsTicker, 
  LiveRadioWidget, 
  LiveTVWidget, 
  ScheduleWidget,
  TrendingTopics 
} from '../components/fraternite/Widgets';
import { 
  featuredNews, 
  breakingNews, 
  articles, 
  videos, 
  categories 
} from '../data/fraterniteData';
import { ArrowRight, Newspaper, TrendingUp, Play } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header />
      
      {/* Spacer for fixed header */}
      <div className="h-[104px]" />

      <BreakingNewsTicker items={breakingNews} />

      <main>
        {/* Hero Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Featured Article */}
              <div className="lg:col-span-8">
                <ArticleCard article={featuredNews} variant="featured" />
              </div>

              {/* Sidebar - Live Media */}
              <div className="lg:col-span-4 space-y-6">
                <LiveRadioWidget />
                <LiveTVWidget />
              </div>
            </div>
          </div>
        </section>

        {/* Latest News */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeader 
              title="Dernières actualités" 
              subtitle="L'essentiel de l'information africaine"
              link="/actualites"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {articles.slice(0, 4).map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* Categories Highlight */}
        <section className="py-12 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4">
            <SectionHeader 
              title="Explorer par thème" 
              link="/actualites"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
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

        {/* Main Content + Sidebar */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-8">
                {/* More Articles */}
                <SectionHeader 
                  title="À la une" 
                  link="/actualites"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {articles.slice(0, 6).map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>

                {/* Videos Section */}
                <SectionHeader 
                  title="Vidéos" 
                  subtitle="Reportages et interviews"
                  link="/videos"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {videos.slice(0, 3).map((video) => (
                    <ArticleCard key={video.id} article={video} variant="video" />
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4 space-y-6">
                <ScheduleWidget limit={8} />
                <TrendingTopics />
                
                {/* Ad placeholder */}
                <div className="bg-white/5 rounded-2xl p-6 text-center">
                  <p className="text-white/40 text-sm">Espace publicitaire</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-amber-600/20">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Restez connecté avec l'Afrique
            </h2>
            <p className="text-white/70 text-lg mb-8">
              FraternitéMédia vous accompagne 24h/24 avec une information fiable et engagée.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/radio"
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors"
              >
                <Play className="w-5 h-5" fill="white" />
                Écouter la Radio
              </Link>
              <Link
                to="/tv"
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

export default HomePage;