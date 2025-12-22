import React from 'react';
import ArticleCard from './ArticleCard';
import { featuredArticle, mainArticles } from '../data/mock';

const HeroSection = () => {
  return (
    <section className="py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured article */}
          <div className="lg:col-span-7">
            <ArticleCard article={featuredArticle} variant="featured" />
          </div>

          {/* Secondary articles */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4">
              {mainArticles.slice(0, 3).map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="horizontal"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Second row of articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {mainArticles.slice(0, 4).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;