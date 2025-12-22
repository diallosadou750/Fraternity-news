import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, Clock } from 'lucide-react';

const LiveRadioWidget = () => {
  const [isPlaying, setIsPlaying] = React.useState(false);

  return (
    <div className="bg-gradient-to-br from-[#0b1b2b] to-[#1a3a5c] rounded-xl p-6 text-white">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-3 h-3 bg-[#e30613] rounded-full animate-pulse" />
        <span className="text-xs font-medium uppercase tracking-wide text-[#e30613]">En direct</span>
      </div>

      <h3 className="text-lg font-bold mb-2">RFI en direct</h3>
      <p className="text-gray-300 text-sm mb-6">Radio France Internationale - L'actualité mondiale</p>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-14 h-14 bg-[#e30613] rounded-full flex items-center justify-center hover:bg-[#c40510] transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-white" />
          ) : (
            <Play className="w-6 h-6 text-white ml-1" />
          )}
        </button>
        <div className="flex-1">
          <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
            <div className={`h-full bg-[#e30613] ${isPlaying ? 'animate-pulse' : ''}`} style={{ width: isPlaying ? '100%' : '0%' }} />
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Volume2 className="w-3 h-3" />
              Live
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              24h/24
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PodcastCard = ({ podcast }) => {
  return (
    <Link to={`/article/${podcast.id}`} className="group block bg-white rounded-lg p-4 border border-gray-100 hover:border-[#e30613] hover:shadow-md transition-all">
      <div className="flex items-center gap-3">
        <div className="relative flex-shrink-0">
          <img
            src={podcast.image}
            alt={podcast.title}
            className="w-16 h-16 object-cover rounded"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded">
            <Play className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-[#e30613] text-xs font-medium">{podcast.category}</span>
          <h4 className="text-sm font-medium text-[#0b1b2b] line-clamp-2 group-hover:text-[#e30613] transition-colors">
            {podcast.title}
          </h4>
        </div>
      </div>
    </Link>
  );
};

const Sidebar = ({ podcasts }) => {
  return (
    <aside className="space-y-6">
      <LiveRadioWidget />
      
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-bold text-[#0b1b2b] mb-4 flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-[#e30613]" />
          Podcasts
        </h3>
        <div className="space-y-3">
          {podcasts.slice(0, 3).map((podcast) => (
            <PodcastCard key={podcast.id} podcast={podcast} />
          ))}
        </div>
      </div>

      {/* Newsletter signup */}
      <div className="bg-[#f8f8f8] rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-[#0b1b2b] mb-2">Newsletter</h3>
        <p className="text-sm text-gray-600 mb-4">Recevez l'actualité directement dans votre boîte mail</p>
        <form className="space-y-3">
          <input
            type="email"
            placeholder="Votre email"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#e30613]"
          />
          <button
            type="submit"
            className="w-full bg-[#e30613] text-white font-medium py-2.5 rounded-lg hover:bg-[#c40510] transition-colors"
          >
            S'inscrire
          </button>
        </form>
      </div>
    </aside>
  );
};

export default Sidebar;