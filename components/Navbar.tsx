import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/traitements' },
    { name: "L'Équipe", path: '/equipe' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-primary/10 transition-all duration-300">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-24 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group active:scale-95 transition-transform">
          <div className="text-primary group-hover:text-primary-vibrant transition-colors duration-300">
            <svg className="size-10" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          </div>
          <div className="flex flex-col">
            <h2 className="text-primary text-xl font-black leading-none tracking-tight uppercase group-hover:text-primary-vibrant transition-colors">
                Clinique Dentaire
            </h2>
            <span className="text-[12px] font-black tracking-[0.3em] text-slate-400 uppercase">Meyrin</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-black uppercase tracking-widest transition-all duration-300 relative group py-2
                ${isActive(link.path) ? 'text-primary-vibrant' : 'text-slate-500 hover:text-primary'}
              `}
            >
              {link.name}
              <span className={`absolute bottom-0 left-0 h-1 bg-primary-vibrant transition-all duration-300 rounded-full
                ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'}
              `}></span>
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button variant="vibrant" asChild className="hidden sm:flex px-8">
            <a href="https://www.onedoc.ch" target="_blank" rel="noreferrer">
                Prendre RDV
            </a>
          </Button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary p-2 hover:bg-slate-100 rounded-lg transition-colors active:scale-90"
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-white border-b border-gray-100 shadow-2xl py-8 px-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-2xl font-black uppercase tracking-tighter py-2 border-b border-slate-50
                 ${isActive(link.path) ? 'text-primary-vibrant' : 'text-primary'}
              `}
            >
              {link.name}
            </Link>
          ))}
          <Button variant="vibrant" size="lg" asChild className="mt-4">
            <a
                href="https://www.onedoc.ch"
                target="_blank"
                rel="noreferrer"
            >
                Réserver en ligne
            </a>
          </Button>
        </div>
      )}
    </header>
  );
};