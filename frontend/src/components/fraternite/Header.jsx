import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Search, Menu, X, Radio, Tv, Play, Pause, Volume2, 
  ChevronDown, Globe, User, Bell
} from 'lucide-react';
import { categories } from '../../data/fraterniteData';
import { useAudioPlayer } from '../../contexts/AudioPlayerContext';
import { api } from '../../lib/api';
import HeaderFlashTicker from './HeaderFlashTicker';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { currentTrack, isPlaying, play, pause } = useAudioPlayer() || {};
  const [streamUrl, setStreamUrl] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/streams");
        setStreamUrl(data.radio.url);
      } catch {}
    })();
  }, []);

  const radioActive = currentTrack?.url === streamUrl && isPlaying;
  const toggleRadio = () => {
    if (!streamUrl || !play) return;
    if (radioActive) pause();
    else play({ url: streamUrl, title: "Fraternité Médias — Direct", subtitle: "94.9 MHz · Mamou" });
  };

  const navItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Actualités', path: '/actualites' },
    { name: 'Radio', path: '/radio', icon: Radio },
    { name: 'Programmes', path: '/programmes' },
    { name: 'Équipe', path: '/equipe' },
    { name: 'Sponsors', path: '/sponsors' },
    { name: 'Dons', path: '/dons' },
    { name: 'Favoris', path: '/favoris' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#0a0a0f]/95 backdrop-blur-lg shadow-xl' : 'bg-transparent'
    }`}>
      {/* Top bar - Live Radio */}
      {/* Top bar — Tricolor Guinée 🇬🇳 with dark overlay for readability */}
      <div
        className="relative"
        style={{
          background:
            "linear-gradient(90deg, #CE1126 0%, #CE1126 33%, #FCD116 33%, #FCD116 66%, #009460 66%)",
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 h-10">
            <button 
              onClick={toggleRadio}
              className="flex items-center gap-2 text-white hover:text-white/90 transition-colors group flex-shrink-0"
              data-testid="header-listen-btn"
            >
              <span className="relative flex items-center justify-center w-6 h-6">
                {radioActive ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
                {radioActive && (
                  <span className="absolute inset-0 bg-white/40 rounded-full animate-ping" />
                )}
              </span>
              <span className="text-sm font-semibold whitespace-nowrap drop-shadow-sm">Écouter · 94.9 FM</span>
              {radioActive && (
                <span className="hidden sm:flex items-center gap-1 text-xs bg-white/25 px-2 py-0.5 rounded-full whitespace-nowrap">
                  <Volume2 className="w-3 h-3" />
                  En direct
                </span>
              )}
            </button>

            <span className="hidden md:block w-px h-5 bg-white/40 flex-shrink-0" />

            <HeaderFlashTicker />

            <div className="hidden md:flex items-center gap-4 text-white text-xs flex-shrink-0">
              <button className="flex items-center gap-1 hover:text-white/90 transition-colors">
                <Globe className="w-3.5 h-3.5" />
                FR
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-amber-600 rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform shadow-lg shadow-emerald-500/25">
                  <span className="text-white font-black text-lg">FM</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0a0a0f] flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-white font-bold text-xl leading-tight">Fraternité Médias</h1>
                <p className="text-emerald-500 text-xs font-medium -mt-0.5">MAMOU · 94.9 MHz</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-1.5 transition-all duration-200 ${
                      isActive 
                        ? 'text-emerald-500 bg-emerald-500/10' 
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative">
                {isSearchOpen ? (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center animate-in slide-in-from-right">
                    <input
                      type="text"
                      placeholder="Rechercher..."
                      className="w-48 md:w-64 px-4 py-2 pr-10 bg-white/10 border border-white/20 rounded-full text-sm text-white placeholder-white/50 focus:outline-none focus:border-emerald-500 focus:bg-white/15"
                      autoFocus
                    />
                    <button
                      onClick={() => setIsSearchOpen(false)}
                      className="absolute right-3 text-white/50 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className="p-2.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Notifications */}
              <button className="p-2.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full" />
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0f]/98 backdrop-blur-xl border-b border-white/10 animate-in slide-in-from-top">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                      isActive 
                        ? 'text-emerald-500 bg-emerald-500/10' 
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {Icon && <Icon className="w-5 h-5" />}
                    {item.name}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-emerald-500 font-medium"
              >
                <User className="w-5 h-5" />
                Espace Administration
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;