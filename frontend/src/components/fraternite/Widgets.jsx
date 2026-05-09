import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Play, Clock, User, TrendingUp, Radio, Tv } from 'lucide-react';
import ArticleCard from './ArticleCard';
import AudioPlayer from './AudioPlayer';
import { liveStreams, scheduleData } from '../../data/fraterniteData';

// Section Header Component
export const SectionHeader = ({ title, subtitle, link, linkText = "Tout voir" }) => (
  <div className="flex items-end justify-between mb-8">
    <div>
      <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
        <span className="w-1.5 h-8 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
        {title}
      </h2>
      {subtitle && <p className="text-white/60 mt-1">{subtitle}</p>}
    </div>
    {link && (
      <Link
        to={link}
        className="flex items-center gap-1 text-emerald-500 hover:text-emerald-400 font-medium transition-colors"
      >
        {linkText}
        <ChevronRight className="w-4 h-4" />
      </Link>
    )}
  </div>
);

// Breaking News Ticker
export const BreakingNewsTicker = ({ items }) => (
  <div className="bg-emerald-500/10 border-y border-emerald-500/20">
    <div className="max-w-7xl mx-auto px-4 py-3">
      <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide">
        <span className="flex-shrink-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded">
          FLASH INFO
        </span>
        <div className="flex items-center gap-4">
          {items.map((item, index) => (
            <React.Fragment key={item.id}>
              <Link
                to={`/category/${item.slug}`}
                className="text-white/80 hover:text-emerald-500 text-sm font-medium whitespace-nowrap transition-colors"
              >
                {item.title}
              </Link>
              {index < items.length - 1 && (
                <span className="text-white/20">|</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Live Radio Widget
export const LiveRadioWidget = () => (
  <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl p-6">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
      <span className="text-red-400 text-xs font-bold uppercase tracking-wide">En direct</span>
    </div>
    
    <div className="flex items-center gap-4 mb-6">
      <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-amber-600 rounded-xl flex items-center justify-center">
        <Radio className="w-8 h-8 text-white" />
      </div>
      <div>
        <h3 className="text-white font-bold text-lg">{liveStreams.radio.currentShow}</h3>
        <p className="text-white/60 text-sm">Animé par {liveStreams.radio.host}</p>
      </div>
    </div>

    <Link
      to="/radio"
      className="flex items-center justify-center gap-2 w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors"
    >
      <Play className="w-5 h-5" fill="white" />
      Écouter la radio
    </Link>
  </div>
);

// Live TV Widget
export const LiveTVWidget = () => (
  <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
    <img
      src="https://images.unsplash.com/photo-1495020689067-958852a7765e?w=600&h=340&fit=crop"
      alt="Fraternité TV"
      className="w-full aspect-video object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
    
    {liveStreams.tv.isLive && (
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
        EN DIRECT
      </div>
    )}

    <div className="absolute bottom-0 left-0 right-0 p-4">
      <div className="flex items-center gap-3 mb-3">
        <Tv className="w-5 h-5 text-emerald-500" />
        <span className="text-white font-bold">{liveStreams.tv.currentShow}</span>
      </div>
      <Link
        to="/tv"
        className="flex items-center justify-center gap-2 w-full py-2.5 bg-white/20 hover:bg-emerald-500 backdrop-blur-sm text-white font-semibold rounded-xl transition-all"
      >
        <Play className="w-4 h-4" fill="white" />
        Regarder
      </Link>
    </div>
  </div>
);

// Program Schedule Widget
export const ScheduleWidget = ({ limit = 6 }) => {
  const currentHour = new Date().getHours();
  
  return (
    <div className="bg-white/5 rounded-2xl p-6">
      <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5 text-emerald-500" />
        Programme du jour
      </h3>
      <div className="space-y-3">
        {scheduleData.slice(0, limit).map((item, index) => {
          const itemHour = parseInt(item.time.split(':')[0]);
          const isNow = itemHour === currentHour;
          const isPast = itemHour < currentHour;
          
          return (
            <div 
              key={index}
              className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                isNow ? 'bg-emerald-500/20 border border-emerald-500/30' : 
                isPast ? 'opacity-50' : 'hover:bg-white/5'
              }`}
            >
              <span className={`text-sm font-mono ${
                isNow ? 'text-emerald-500' : 'text-white/60'
              }`}>
                {item.time}
              </span>
              <div className="flex-1">
                <p className={`font-medium ${isNow ? 'text-white' : 'text-white/80'}`}>
                  {item.program}
                </p>
              </div>
              {item.type === 'tv' && <Tv className="w-4 h-4 text-emerald-500" />}
              {item.type === 'radio' && <Radio className="w-4 h-4 text-emerald-500" />}
              {item.isLive && (
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </div>
          );
        })}
      </div>
      <Link
        to="/programmes"
        className="flex items-center justify-center gap-1 w-full mt-4 py-2.5 text-emerald-500 hover:text-emerald-400 font-medium transition-colors"
      >
        Voir tout le programme
        <ChevronRight className="w-4 h-4" />
      </Link>
    </div>
  );
};

// Trending Topics
export const TrendingTopics = () => {
  const topics = [
    "Sommet UA 2025",
    "CAN 2025",
    "Énergies renouvelables",
    "Tech africaine",
    "Diaspora"
  ];

  return (
    <div className="bg-white/5 rounded-2xl p-6">
      <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-emerald-500" />
        Tendances
      </h3>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic, index) => (
          <Link
            key={index}
            to={`/search?q=${encodeURIComponent(topic)}`}
            className="px-4 py-2 bg-white/5 hover:bg-emerald-500/20 text-white/80 hover:text-white text-sm rounded-full transition-colors"
          >
            #{topic.replace(/\s+/g, '')}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default {
  SectionHeader,
  BreakingNewsTicker,
  LiveRadioWidget,
  LiveTVWidget,
  ScheduleWidget,
  TrendingTopics
};