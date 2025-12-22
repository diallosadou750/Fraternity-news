import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Youtube, Instagram, Globe } from 'lucide-react';
import { footerLinks } from '../data/mock';

const Footer = () => {
  return (
    <footer className="bg-[#0b1b2b] text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo and description */}
          <div className="lg:col-span-1">
            <div className="w-16 h-16 bg-white rounded flex items-center justify-center mb-4">
              <span className="text-[#0b1b2b] font-bold text-2xl">RFI</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Radio France Internationale, votre fenêtre sur le monde. L'actualité internationale en continu.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer links sections */}
          {footerLinks.sections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      className="text-gray-400 text-sm hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Languages section */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400 text-sm">RFI dans le monde</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {footerLinks.languages.map((lang) => (
              <a
                key={lang}
                href="#"
                className="px-3 py-1.5 bg-gray-800 text-gray-300 text-xs rounded hover:bg-gray-700 hover:text-white transition-colors"
              >
                {lang}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs">
              © 2025 RFI Clone - Projet de démonstration
            </p>
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-xs">Membre de</span>
              <span className="text-white text-sm font-medium">France Médias Monde</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;