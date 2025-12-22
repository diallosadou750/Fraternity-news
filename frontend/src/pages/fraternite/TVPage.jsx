import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/fraternite/Header';
import Footer from '../components/fraternite/Footer';
import VideoPlayer from '../components/fraternite/VideoPlayer';
import ArticleCard from '../components/fraternite/ArticleCard';
import { tvPrograms, liveStreams, scheduleData, videos } from '../data/fraterniteData';
import { Tv, Clock, Play, Calendar } from 'lucide-react';

const TVPage = () => {
  const tvSchedule = scheduleData.filter(item => item.type === 'tv');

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
              <span className="text-amber-500">TV</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center">
                <Tv className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Fraternité TV</h1>
                <p className="text-white/60">L'information en images - En direct et en replay</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Player */}
            <div className="lg:col-span-8">
              <VideoPlayer
                src={liveStreams.tv.url}
                poster="https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1200&h=675&fit=crop"
                title={liveStreams.tv.currentShow}
                isLive={liveStreams.tv.isLive}
              />

              {/* Current show info */}
              <div className="mt-4 p-4 bg-white/5 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  {liveStreams.tv.isLive && (
                    <span className="flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      EN DIRECT
                    </span>
                  )}
                  <span className="text-amber-500 text-sm font-medium">Débat</span>
                </div>
                <h2 className="text-white text-2xl font-bold">{liveStreams.tv.currentShow}</h2>
                <p className="text-white/60 mt-2">
                  Les grands enjeux du continent débattus par des experts de renom. 
                  Rejoignez-nous pour une analyse approfondie de l'actualité africaine.
                </p>
              </div>

              {/* TV Programs */}
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-gradient-to-b from-amber-500 to-orange-600 rounded-full" />
                  Programmes TV
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {tvPrograms.map((program) => (
                    <div
                      key={program.id}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl overflow-hidden transition-colors group cursor-pointer"
                    >
                      <div className="relative">
                        <img
                          src={program.image}
                          alt={program.title}
                          className="w-full aspect-video object-cover"
                        />
                        {program.isLive && (
                          <div className="absolute top-3 left-3 flex items-center gap-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                            LIVE
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <div className="w-14 h-14 bg-amber-500 rounded-full flex items-center justify-center">
                            <Play className="w-6 h-6 text-white ml-1" fill="white" />
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <span className="text-amber-500 text-xs font-medium">{program.category}</span>
                        <h3 className="text-white font-semibold text-lg mt-1 group-hover:text-amber-500 transition-colors">
                          {program.title}
                        </h3>
                        <p className="text-white/60 text-sm line-clamp-2 mt-2">
                          {program.description}
                        </p>
                        <div className="flex items-center gap-2 mt-3 text-white/50 text-xs">
                          <Clock className="w-3.5 h-3.5" />
                          {program.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Replay Videos */}
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-gradient-to-b from-amber-500 to-orange-600 rounded-full" />
                  Replay
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {videos.slice(0, 3).map((video) => (
                    <ArticleCard key={video.id} article={video} variant="video" />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* TV Schedule */}
              <div className="bg-white/5 rounded-2xl p-6">
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-500" />
                  Programme TV
                </h3>
                <div className="space-y-3">
                  {tvSchedule.map((item, index) => (
                    <div 
                      key={index}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        item.isLive ? 'bg-amber-500/20 border border-amber-500/30' : 'hover:bg-white/5'
                      }`}
                    >
                      <span className={`text-sm font-mono ${
                        item.isLive ? 'text-amber-500' : 'text-white/60'
                      }`}>
                        {item.time}
                      </span>
                      <span className={`flex-1 text-sm ${
                        item.isLive ? 'text-white font-medium' : 'text-white/80'
                      }`}>
                        {item.program}
                      </span>
                      {item.isLive && (
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Watch on apps */}
              <div className="bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-2xl p-6 border border-amber-500/20">
                <h3 className="text-white font-bold text-lg mb-4">Regarder sur</h3>
                <div className="space-y-3">
                  {['Application mobile', 'Smart TV', 'Roku', 'Amazon Fire'].map((platform) => (
                    <a
                      key={platform}
                      href="#"
                      className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
                    >
                      <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                        <Tv className="w-4 h-4 text-amber-500" />
                      </div>
                      <span className="text-white text-sm">{platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TVPage;