import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, Play, Volume2 } from 'lucide-react';

const ArticleCard = ({ article, variant = 'default', className = '' }) => {
  const Tag = ({ tag, type }) => {
    const styles = {
      live: 'bg-red-500 text-white animate-pulse',
      default: 'bg-emerald-500/20 text-emerald-500'
    };
    return (
      <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${styles[type] || styles.default}`}>
        {tag}
      </span>
    );
  };

  if (variant === 'featured') {
    return (
      <Link to={`/article/${article.id}`} className={`group block relative ${className}`}>
        <div className="relative overflow-hidden rounded-2xl aspect-[16/9]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              {article.tag && <Tag tag={article.tag} type={article.tagColor} />}
              <span className="text-white/70 text-sm font-medium">{article.category}</span>
            </div>
            <h2 className="text-white text-2xl md:text-4xl font-bold leading-tight mb-4 group-hover:text-emerald-400 transition-colors">
              {article.title}
            </h2>
            {article.excerpt && (
              <p className="text-white/70 text-lg mb-4 line-clamp-2 hidden md:block">
                {article.excerpt}
              </p>
            )}
            <div className="flex items-center gap-4 text-white/60 text-sm">
              {article.author && (
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {article.author}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {article.readTime || '5 min'}
              </span>
            </div>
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
            className="w-full aspect-video object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-300"
          />
          {article.hasAudio && (
            <div className="absolute bottom-2 left-2 bg-emerald-500 p-1.5 rounded-full">
              <Volume2 className="w-3 h-3 text-white" />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center min-w-0 py-1">
          <span className="text-emerald-500 text-xs font-semibold uppercase tracking-wide mb-1">
            {article.category}
          </span>
          <h3 className="text-white font-semibold text-sm md:text-base leading-tight group-hover:text-emerald-400 transition-colors line-clamp-2">
            {article.title}
          </h3>
          <span className="text-white/50 text-xs mt-2">{article.date}</span>
        </div>
      </Link>
    );
  }

  if (variant === 'video') {
    return (
      <Link to={`/videos`} className={`group block ${className}`}>
        <div className="relative overflow-hidden rounded-xl mb-3">
          <img
            src={article.thumbnail || article.image}
            alt={article.title}
            className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
            <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
              <Play className="w-6 h-6 text-white ml-1" fill="white" />
            </div>
          </div>
          {article.duration && (
            <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
              {article.duration}
            </span>
          )}
        </div>
        <span className="text-emerald-500 text-xs font-semibold uppercase tracking-wide">
          {article.category}
        </span>
        <h3 className="text-white font-semibold text-base leading-tight mt-1 group-hover:text-emerald-400 transition-colors line-clamp-2">
          {article.title}
        </h3>
        {article.views && (
          <span className="text-white/50 text-xs mt-1.5 block">{article.views} vues</span>
        )}
      </Link>
    );
  }

  // Default variant
  return (
    <Link to={`/article/${article.id}`} className={`group block ${className}`}>
      <div className="relative overflow-hidden rounded-xl mb-3">
        <img
          src={article.image}
          alt={article.title}
          className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
        {article.tag && (
          <div className="absolute top-3 left-3">
            <Tag tag={article.tag} type={article.tagColor} />
          </div>
        )}
        {article.hasAudio && (
          <div className="absolute bottom-3 left-3 bg-emerald-500 p-2 rounded-full">
            <Volume2 className="w-4 h-4 text-white" />
          </div>
        )}
      </div>
      <span className="text-emerald-500 text-xs font-semibold uppercase tracking-wide">
        {article.category}
      </span>
      <h3 className="text-white font-semibold text-lg leading-tight mt-1 group-hover:text-emerald-400 transition-colors line-clamp-2">
        {article.title}
      </h3>
      <div className="flex items-center gap-3 mt-2 text-white/50 text-xs">
        {article.author && <span>{article.author}</span>}
        <span>{article.date}</span>
      </div>
    </Link>
  );
};

export default ArticleCard;