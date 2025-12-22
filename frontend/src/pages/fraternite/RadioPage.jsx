import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/fraternite/Header';
import Footer from '../components/fraternite/Footer';
import AudioPlayer from '../components/fraternite/AudioPlayer';
import { ScheduleWidget } from '../components/fraternite/Widgets';
import { radioPrograms, liveStreams, scheduleData } from '../data/fraterniteData';
import { Radio, Clock, User, Play, Calendar } from 'lucide-react';

const RadioPage = () => {
  const radioSchedule = scheduleData.filter(item => item.type === 'radio');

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
              <span className="text-amber-500">Radio</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center">
                <Radio className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Fraternité Radio</h1>
                <p className="text-white/60">La voix de l'Afrique - 24h/24</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Player */}
            <div className="lg:col-span-8">
              <AudioPlayer
                streamUrl={liveStreams.radio.url}
                title={liveStreams.radio.currentShow}
                host={liveStreams.radio.host}
                image="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&h=400&fit=crop"
                isLive={true}
              />

              {/* Programs Section */}
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-gradient-to-b from-amber-500 to-orange-600 rounded-full" />
                  Nos émissions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {radioPrograms.map((program) => (
                    <div
                      key={program.id}
                      className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 transition-colors group cursor-pointer"
                    >
                      <div className="flex gap-4">
                        <div className="relative flex-shrink-0">
                          <img
                            src={program.image}
                            alt={program.title}
                            className="w-20 h-20 object-cover rounded-xl"
                          />
                          {program.isLive && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-[#0a0a0f] flex items-center justify-center">
                              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-white font-semibold text-lg group-hover:text-amber-500 transition-colors">
                            {program.title}
                          </h3>
                          <p className="text-white/60 text-sm line-clamp-2 mt-1">
                            {program.description}
                          </p>
                          <div className="flex items-center gap-4 mt-3 text-white/50 text-xs">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {program.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <User className="w-3.5 h-3.5" />
                              {program.host}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* Schedule */}
              <div className="bg-white/5 rounded-2xl p-6">
                <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-500" />
                  Programme Radio
                </h3>
                <div className="space-y-3">
                  {radioSchedule.map((item, index) => (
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

              {/* Listen options */}
              <div className="bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-2xl p-6 border border-amber-500/20">
                <h3 className="text-white font-bold text-lg mb-4">Écouter aussi sur</h3>
                <div className="space-y-3">
                  {['Spotify', 'Apple Podcasts', 'Google Podcasts', 'Deezer'].map((platform) => (
                    <a
                      key={platform}
                      href="#"
                      className="flex items-center gap-3 p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
                    >
                      <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                        <Play className="w-4 h-4 text-amber-500" />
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

export default RadioPage;