import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BreakingNewsBanner from '../components/BreakingNewsBanner';
import HeroSection from '../components/HeroSection';
import ArticleSection from '../components/ArticleSection';
import Sidebar from '../components/Sidebar';
import ArticleCard from '../components/ArticleCard';
import { secondaryArticles, podcastArticles, culturalArticles } from '../data/mock';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <BreakingNewsBanner />
      
      <main>
        <HeroSection />

        {/* Main content with sidebar */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main content area */}
            <div className="lg:col-span-8">
              {/* Secondary articles grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {secondaryArticles.slice(0, 4).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {/* Ad placeholder */}
              <div className="bg-gray-100 rounded-lg p-8 text-center mb-8">
                <span className="text-gray-400 text-sm">Publicité</span>
              </div>

              {/* More articles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {secondaryArticles.slice(4, 6).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <Sidebar podcasts={podcastArticles} />
            </div>
          </div>
        </div>

        {/* Podcast section */}
        <ArticleSection
          title="Podcasts & Émissions"
          articles={podcastArticles}
          showMoreLink="/category/podcasts"
        />

        {/* Culture section */}
        <ArticleSection
          title="Culture"
          articles={culturalArticles}
          showMoreLink="/category/culture"
        />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;