import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, X, Volume2, Play, ChevronDown } from 'lucide-react';
import { categories } from '../data/mock';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar with live radio */}
      <div className="bg-[#0b1b2b] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-10">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-2 hover:text-[#e30613] transition-colors"
              >
                {isPlaying ? (
                  <Volume2 className="w-4 h-4 text-[#e30613] animate-pulse" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">Écouter RFI en direct</span>
              </button>
            </div>
            <div className="hidden md:flex items-center gap-4 text-xs">
              <span className="text-gray-400">Langues:</span>
              <a href="#" className="hover:text-[#e30613] transition-colors">FR</a>
              <a href="#" className="hover:text-[#e30613] transition-colors">EN</a>
              <a href="#" className="hover:text-[#e30613] transition-colors">ES</a>
              <a href="#" className="hover:text-[#e30613] transition-colors">PT</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <div className="flex items-center gap-1">
                <div className="w-12 h-12 bg-[#0b1b2b] rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xl">RFI</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {categories.slice(0, 8).map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="px-3 py-2 text-sm font-medium text-[#0b1b2b] hover:text-[#e30613] transition-colors relative group"
                >
                  {cat.name}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#e30613] transform scale-x-0 group-hover:scale-x-100 transition-transform" />
                </Link>
              ))}
              <button className="px-3 py-2 text-sm font-medium text-[#0b1b2b] hover:text-[#e30613] transition-colors flex items-center gap-1">
                Plus
                <ChevronDown className="w-3 h-3" />
              </button>
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative">
                {isSearchOpen ? (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center">
                    <input
                      type="text"
                      placeholder="Rechercher..."
                      className="w-48 md:w-64 px-4 py-2 pr-10 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-[#e30613]"
                      autoFocus
                    />
                    <button
                      onClick={() => setIsSearchOpen(false)}
                      className="absolute right-3 text-gray-500 hover:text-[#e30613]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className="p-2 text-[#0b1b2b] hover:text-[#e30613] transition-colors"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-[#0b1b2b] hover:text-[#e30613] transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-[#0b1b2b] hover:bg-gray-100 hover:text-[#e30613] rounded transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;