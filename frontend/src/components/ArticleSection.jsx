import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ArticleCard from './ArticleCard';

const ArticleSection = ({ title, articles, showMoreLink = '#', variant = 'grid' }) => {
  return (
    <section className="py-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#0b1b2b] flex items-center gap-2">
            <span className="w-1 h-6 bg-[#e30613]" />
            {title}
          </h2>
          <Link
            to={showMoreLink}
            className="flex items-center gap-1 text-sm font-medium text-[#e30613] hover:text-[#0b1b2b] transition-colors"
          >
            Tout voir
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Articles grid */}
        {variant === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {/* Horizontal list variant */}
        {variant === 'list' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                variant="horizontal"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ArticleSection;