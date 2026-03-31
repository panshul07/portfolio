import { useState } from 'react';
import { useScrolled, useScrollProgress } from '../hooks/useAnimations';

// ─── Scroll Progress Bar ───
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[9999]" style={{ background: 'rgba(0,0,0,0.2)' }}>
      <div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #06b6d4, #8b5cf6, #ec4899)',
          transition: 'width 0.1s linear',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)',
        }}
      />
    </div>
  );
}

// ─── Navbar ───
export function Navbar() {
  const scrolled = useScrolled(50);
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certs' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
      style={{
        background: scrolled ? 'rgba(8, 8, 16, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(100, 200, 255, 0.08)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => scrollTo('hero')} className="text-xl font-bold tracking-tight font-jetbrains">
          <span className="text-cyan-400">&lt;</span>
          <span className="text-white">PSG</span>
          <span className="text-cyan-400"> /&gt;</span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="relative px-4 py-2 text-xs tracking-wide transition-colors duration-300 rounded-lg font-jetbrains text-white/50 hover:text-cyan-400"
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden mt-2 mx-6 p-4 rounded-2xl"
          style={{
            background: 'rgba(8, 8, 16, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(100, 200, 255, 0.1)',
          }}
        >
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="block w-full text-left px-4 py-3 text-sm text-white/60 hover:text-cyan-400 transition-colors font-jetbrains"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
