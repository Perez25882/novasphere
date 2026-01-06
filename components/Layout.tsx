import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './UI';

export const LogoIcon: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stopColor="#00C6FF" />
        <stop offset="100%" stopColor="#0052D4" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    {/* Sphere Body */}
    <circle cx="50" cy="50" r="45" fill="url(#logoGradient)" />
    
    {/* Shine on top left */}
    <ellipse cx="35" cy="35" rx="25" ry="18" fill="white" fillOpacity="0.15" transform="rotate(-45 35 35)" />

    {/* Swoosh 1 (Top) */}
    <path d="M 8 60 C 35 85, 75 80, 96 40" stroke="white" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.9" />
    
    {/* Swoosh 2 (Bottom) */}
    <path d="M 5 72 C 30 92, 65 92, 90 55" stroke="white" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.7" />
    
    {/* Sparkle */}
    <path d="M 82 12 L 85 20 L 93 23 L 85 26 L 82 34 L 79 26 L 71 23 L 79 20 Z" fill="white" filter="drop-shadow(0 0 2px white)"/>
  </svg>
);

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <Link to="/" className={`flex items-center gap-3 group ${className}`}>
    <div className="relative flex items-center justify-center">
      <div className="absolute inset-0 bg-brand-blue/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <img src="/assets/NovaSphere fav.png" alt="NovaSphere" className="relative w-10 h-10 drop-shadow-[0_0_8px_rgba(58,124,255,0.4)] transition-transform duration-300 group-hover:scale-105" />
    </div>
    <span className="font-heading font-bold text-2xl tracking-tight text-white group-hover:text-brand-blue transition-colors duration-300">
      NovaSphere
    </span>
  </Link>
);

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Benefits', path: '/benefits' },
    { name: 'FAQ', path: '/faq' },
  ];

  const getLinkClass = ({ isActive }: { isActive: boolean }) => 
    `text-sm font-medium transition-colors duration-200 ${isActive ? 'text-brand-blue' : 'text-white/70 hover:text-white'}`;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-black/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Logo />

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.path} className={getLinkClass}>
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact">
            <Button variant="primary" className="!px-5 !py-2 text-sm">Join Waitlist</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-black/95 backdrop-blur-xl border-b border-white/10 p-6 absolute w-full flex flex-col gap-4 shadow-2xl">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.path} 
              className={({ isActive }) => `text-lg font-medium py-2 ${isActive ? 'text-brand-blue' : 'text-white/80'}`}
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact" className="mt-4">
            <Button variant="primary" className="w-full">Join Waitlist</Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <Logo className="mb-8" />
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12 text-sm text-white/60">
          <Link to="/" className="hover:text-brand-blue transition-colors">Home</Link>
          <Link to="/about" className="hover:text-brand-blue transition-colors">About</Link>
          <Link to="/how-it-works" className="hover:text-brand-blue transition-colors">How It Works</Link>
          <Link to="/faq" className="hover:text-brand-blue transition-colors">FAQ</Link>
          <Link to="/contact" className="hover:text-brand-blue transition-colors">Contact</Link>
        </div>

        <div className="text-white/40 text-xs text-center">
          &copy; 2025 NovaSphere. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-brand-black text-brand-white selection:bg-brand-blue selection:text-white">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};