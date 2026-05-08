import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Youtube, Instagram, Linkedin, Mail, Phone, MapPin, Radio, Tv, MessageCircle } from 'lucide-react';
import { footerData } from '../../data/fraterniteData';
import { api } from '../../lib/api';
import { toast } from 'sonner';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subLoading, setSubLoading] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    setSubLoading(true);
    try {
      await api.post('/newsletter', { email });
      toast.success('Merci ! Vous êtes abonné.');
      setEmail('');
    } catch (err) {
      toast.error("Erreur lors de l'abonnement");
    } finally {
      setSubLoading(false);
    }
  };

  const socialIcons = {
    Facebook: Facebook,
    Twitter: Twitter,
    YouTube: Youtube,
    Instagram: Instagram,
    LinkedIn: Linkedin,
    WhatsApp: MessageCircle,
  };

  return (
    <footer className="bg-[#0a0a0f] border-t border-white/10">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-amber-600/20 via-orange-600/20 to-amber-600/20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Restez informé</h3>
              <p className="text-white/60">Recevez nos actualités directement dans votre boîte mail</p>
            </div>
            <form onSubmit={subscribe} className="flex w-full md:w-auto gap-2" data-testid="newsletter-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                data-testid="newsletter-email"
                className="flex-1 md:w-72 px-5 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                disabled={subLoading}
                data-testid="newsletter-submit"
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-60"
              >
                {subLoading ? '...' : "S'abonner"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <span className="text-white font-black text-lg">FM</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-xl">Fraternité FM</h1>
                <p className="text-amber-500 text-xs font-medium -mt-0.5">MAMOU · 94.9 MHz</p>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed mb-6">
              Radio communautaire émettant depuis Mamou, République de Guinée. Nous informons, éduquons et divertissons nos auditeurs 24h/24 sur 94.9 MHz et en streaming.
            </p>
            <div className="space-y-3 text-white/60">
              <a href="mailto:contact@fraternitefm-mamou.com" className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                <Mail className="w-4 h-4" />
                contact@fraternitefm-mamou.com
              </a>
              <a href="https://wa.me/224629020259" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                <Phone className="w-4 h-4" />
                +224 629 020 259
              </a>
              <a href="https://wa.me/224610532824" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-amber-500 transition-colors">
                <Phone className="w-4 h-4" />
                +224 610 532 824
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                Mamou, République de Guinée
              </p>
            </div>
          </div>

          {/* Links sections */}
          {footerData.sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-6">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.url}
                      className="text-white/60 hover:text-amber-500 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quick access */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Link 
              to="/radio" 
              className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors"
            >
              <Radio className="w-4 h-4 text-amber-500" />
              Écouter la Radio
            </Link>
            <Link 
              to="/tv" 
              className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors"
            >
              <Tv className="w-4 h-4 text-amber-500" />
              Regarder la TV
            </Link>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-4 mb-8">
            {footerData.social.map((social) => {
              const Icon = socialIcons[social.name] || Facebook;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-white/5 hover:bg-amber-500 text-white/60 hover:text-white rounded-full flex items-center justify-center transition-all"
                  aria-label={social.name}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left">
          <a
            href="/api/rss"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 hover:text-amber-500 text-xs transition-colors"
          >
            📡 Flux RSS
          </a>
          <Link to="/favoris" className="text-white/50 hover:text-amber-500 text-xs transition-colors">
            ❤ Mes favoris
          </Link>
          <Link to="/admin/login" className="text-white/50 hover:text-amber-500 text-xs transition-colors">
            🔐 Espace Admin
          </Link>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
            <p>© 2026 Radio Fraternité FM Mamou · 94.9 MHz · Tous droits réservés.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-white transition-colors">Confidentialité</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Conditions</Link>
              <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;