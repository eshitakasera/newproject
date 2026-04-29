import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-500">
      <div
        className={`max-w-7xl mx-auto rounded-2xl px-6 py-3 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? 'bg-tecdia-dark/85 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'bg-white/[0.03] backdrop-blur-md border border-white/5'
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/src/assets/logo.png"
            alt="Tecdia Logo"
            className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-110"
          />
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-tecdia-cyan transition-colors duration-300">
            Tecdia SmartFix
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-white/60 hover:text-tecdia-cyan transition-colors">
            Features
          </Link>
          <Link to="/" className="text-sm font-medium text-white/60 hover:text-tecdia-cyan transition-colors">
            About
          </Link>
          <div className="h-5 w-px bg-white/10 mx-1" />
          <Link
            to="/chat"
            className="btn-primary text-sm flex items-center gap-2"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white/70 hover:text-tecdia-cyan transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile nav dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-[76px] left-6 right-6 bg-tecdia-dark/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl animate-slide-up">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="text-base font-medium text-white/70 hover:text-tecdia-cyan transition-colors"
          >
            Features
          </Link>
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="text-base font-medium text-white/70 hover:text-tecdia-cyan transition-colors"
          >
            About
          </Link>
          <hr className="border-white/10" />
          <Link
            to="/chat"
            onClick={() => setIsMenuOpen(false)}
            className="btn-primary text-center"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
