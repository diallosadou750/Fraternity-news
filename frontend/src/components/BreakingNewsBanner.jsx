import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { breakingNews } from '../data/mock';

const BreakingNewsBanner = () => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#f5f5f5] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 h-12">
          <button
            onClick={() => scroll('left')}
            className="p-1 text-gray-500 hover:text-[#e30613] transition-colors flex-shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div 
            ref={scrollRef}
            className="flex items-center gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {breakingNews.map((news, index) => (
              <React.Fragment key={news.id}>
                <Link
                  to={`/category/${news.slug}`}
                  className="text-sm font-medium text-[#0b1b2b] hover:text-[#e30613] transition-colors whitespace-nowrap"
                >
                  {news.title}
                </Link>
                {index < breakingNews.length - 1 && (
                  <span className="text-gray-300">|</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <button
            onClick={() => scroll('right')}
            className="p-1 text-gray-500 hover:text-[#e30613] transition-colors flex-shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BreakingNewsBanner;