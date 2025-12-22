import React from 'react';
import { Link } from 'react-router-dom';
import { Volume2 } from 'lucide-react';

const ArticleCard = ({ article, variant = 'default', className = '' }) => {
  const Tag = ({ tag, color }) => {
    const bgColor = color === 'red' ? 'bg-[#e30613]' : 'bg-[#0b1b2b]';
    return (
      <span className={`${bgColor} text-white text-xs font-medium px-2 py-1 uppercase tracking-wide`}>
        {tag}
      </span>
    );
  };

  if (variant === 'featured') {
    return (
      <Link to={`/article/${article.id}`} className={`group block ${className}`}>
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={article.image}
            alt={article.title}
            className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-2 mb-3">
              {article.tag && <Tag tag={article.tag} color={article.tagColor} />}
              <span className="text-white/80 text-sm">{article.category}</span>
            </div>
            <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-tight group-hover:text-gray-200 transition-colors">
              {article.title}
            </h2>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link to={`/article/${article.id}`} className={`group flex gap-4 ${className}`}>
        <div className="relative flex-shrink-0 w-32 md:w-40">
          <img
            src={article.image}
            alt={article.title}
            className="w-full aspect-video object-cover rounded transform group-hover:scale-105 transition-transform duration-300"
          />
          {article.hasAudio && (
            <div className="absolute bottom-2 left-2 bg-[#e30613] p-1.5 rounded-full">
              <Volume2 className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center min-w-0">
          <span className="text-[#e30613] text-xs font-medium uppercase tracking-wide mb-1">
            {article.category}
          </span>
          <h3 className="text-[#0b1b2b] font-semibold text-sm md:text-base leading-tight group-hover:text-[#e30613] transition-colors line-clamp-3">
            {article.title}
          </h3>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link to={`/article/${article.id}`} className={`group block ${className}`}>
      <div className="relative overflow-hidden rounded-lg mb-3">
        <img
          src={article.image}
          alt={article.title}
          className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
        {article.tag && (
          <div className="absolute top-3 left-3">
            <Tag tag={article.tag} color={article.tagColor} />
          </div>
        )}
        {article.hasAudio && (
          <div className="absolute bottom-3 left-3 bg-[#e30613] p-2 rounded-full">
            <Volume2 className="w-4 h-4 text-white" />
          </div>
        )}
      </div>
      <span className="text-[#e30613] text-xs font-medium uppercase tracking-wide">
        {article.category}
      </span>
      <h3 className="text-[#0b1b2b] font-semibold text-base md:text-lg leading-tight mt-1 group-hover:text-[#e30613] transition-colors line-clamp-3">
        {article.title}
      </h3>
    </Link>
  );
};

export default ArticleCard;