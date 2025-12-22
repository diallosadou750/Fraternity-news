import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/fraternite/Header';
import Footer from '../components/fraternite/Footer';
import ArticleCard from '../components/fraternite/ArticleCard';
import { SectionHeader, ScheduleWidget, TrendingTopics } from '../components/fraternite/Widgets';
import { articles, categories } from '../data/fraterniteData';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';

const ActualitesPage = () => {
  const { slug } = useParams();
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');

  const currentCategory = slug ? categories.find(c => c.slug === slug) : null;
  const filteredArticles = slug 
    ? articles.filter(a => a.categorySlug === slug)
    : articles;

  const displayArticles = filteredArticles.length > 0 ? filteredArticles : articles;

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-white/60 mb-4">
              <Link to="/" className="hover:text-amber-500 transition-colors">Accueil</Link>
              <span>/</span>
              <span className="text-white">Actualités</span>
              {currentCategory && (
                <>
                  <span>/</span>
                  <span className="text-amber-500">{currentCategory.name}</span>
                </>
              )}
            </div>
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <span className="w-2 h-10 bg-gradient-to-b from-amber-500 to-orange-600 rounded-full" />
              {currentCategory ? currentCategory.name : 'Actualités'}
            </h1>
            <p className="text-white/60 mt-2">
              {currentCategory 
                ? `Toute l'actualité ${currentCategory.name.toLowerCase()} africaine`
                : "L'essentiel de l'information africaine et internationale"
              }
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              <Link
                to="/actualites"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  !slug ? 'bg-amber-500 text-white' : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                Tout
              </Link>
              {categories.slice(0, 6).map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    slug === cat.slug 
                      ? 'bg-amber-500 text-white' 
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            {/* View controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-amber-500 text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-amber-500 text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white/5 border border-white/10 text-white text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-amber-500"
              >
                <option value="recent">Plus récents</option>
                <option value="popular">Plus populaires</option>
                <option value="trending">Tendances</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Articles */}
            <div className="lg:col-span-8">
              {/* Featured article */}
              {displayArticles[0] && (
                <div className="mb-8">
                  <ArticleCard article={displayArticles[0]} variant="featured" />
                </div>
              )}

              {/* Articles grid/list */}
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                : 'space-y-4'
              }>
                {displayArticles.slice(1).map((article) => (
                  <ArticleCard 
                    key={article.id} 
                    article={article}
                    variant={viewMode === 'list' ? 'horizontal' : 'default'}
                  />
                ))}
              </div>

              {/* Load more */}
              <div className="mt-12 text-center">
                <button className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl transition-colors">
                  Charger plus d'articles
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <ScheduleWidget />
              <TrendingTopics />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ActualitesPage;