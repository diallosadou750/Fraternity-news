import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import ArticleCard from '../components/ArticleCard';
import { mainArticles, secondaryArticles, podcastArticles, culturalArticles, categories } from '../data/mock';

const CategoryPage = () => {
  const { slug } = useParams();
  
  // Find category
  const category = categories.find(c => c.slug === slug) || { name: slug, slug };
  
  // Get all articles and filter by category (simplified - in real app would filter properly)
  const allArticles = [...mainArticles, ...secondaryArticles, ...podcastArticles, ...culturalArticles];
  const categoryArticles = allArticles.filter(a => 
    a.categorySlug === slug || 
    a.category.toLowerCase().includes(slug.toLowerCase())
  );
  
  // If no matches, show all articles
  const displayArticles = categoryArticles.length > 0 ? categoryArticles : allArticles;

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Page header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm mb-4">
              <Link to="/" className="text-gray-500 hover:text-[#e30613] transition-colors">
                Accueil
              </Link>
              <span className="text-gray-300">/</span>
              <span className="text-[#0b1b2b] font-medium">{category.name}</span>
            </div>
            <h1 className="text-4xl font-bold text-[#0b1b2b] flex items-center gap-3">
              <span className="w-2 h-10 bg-[#e30613]" />
              {category.name}
            </h1>
            <p className="text-gray-600 mt-2">
              Retrouvez toute l'actualité {category.name} sur RFI
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main content */}
            <div className="lg:col-span-8">
              {/* Featured article */}
              {displayArticles[0] && (
                <div className="mb-8">
                  <ArticleCard article={displayArticles[0]} variant="featured" />
                </div>
              )}

              {/* Articles grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayArticles.slice(1).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {/* Load more button */}
              <div className="mt-8 text-center">
                <button className="px-8 py-3 bg-[#0b1b2b] text-white font-medium rounded-lg hover:bg-[#1a3a5c] transition-colors">
                  Charger plus d'articles
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <Sidebar podcasts={podcastArticles} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;