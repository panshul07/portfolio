import { useState, useEffect } from 'react';
import { useMouseGlow } from '../hooks/useAnimations';
import { ParticleField, TypingText, MagneticButton } from './UI';
import { personalInfo, heroCodeLines } from '../data/portfolioData';

export function HeroSection() {
  const mouse = useMouseGlow();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 200);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(15, 23, 42, 1) 0%, rgba(3, 5, 12, 1) 70%)' }}
    >
      <ParticleField />

      {/* Cursor glow */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] opacity-20"
        style={{
          background: `radial-gradient(600px circle at ${mouse.x}px ${mouse.y}px, rgba(56, 189, 248, 0.12), transparent 60%)`,
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(100,200,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(100,200,255,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gradient orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent)', animation: 'pulse 4s ease-in-out infinite' }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', animation: 'pulse 4s ease-in-out infinite 1s' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div>
          {/* Status badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-widest uppercase mb-8 font-jetbrains"
            style={{
              background: 'rgba(6, 182, 212, 0.1)',
              border: '1px solid rgba(6, 182, 212, 0.2)',
              color: '#22d3ee',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
            Available for opportunities
          </div>

          {/* Name */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6 font-outfit"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.5s',
            }}
          >
            <span className="text-white">Hi, I'm </span>
            <br />
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          {/* Typing subtitle */}
          <div
            className="text-xl sm:text-2xl text-white/40 mb-8 h-10 font-jetbrains"
            style={{
              opacity: loaded ? 1 : 0,
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s',
            }}
          >
            <TypingText texts={personalInfo.taglines} />
          </div>

          {/* Bio */}
          <p
            className="text-base text-white/40 max-w-lg mb-10 leading-relaxed font-inter"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s',
            }}
          >
            {personalInfo.bio}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.2s',
            }}
          >
            <MagneticButton
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-xl text-sm font-semibold text-black tracking-wide font-jetbrains"
              style={{
                background: 'linear-gradient(135deg, #22d3ee, #06b6d4)',
                boxShadow: '0 0 30px rgba(6, 182, 212, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
              }}
            >
              View Projects →
            </MagneticButton>
            <MagneticButton
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-xl text-sm font-semibold text-cyan-300 tracking-wide font-jetbrains"
              style={{
                background: 'rgba(6, 182, 212, 0.08)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
              }}
            >
              Let's Connect
            </MagneticButton>
          </div>
        </div>

        {/* Right: Code Card */}
        <div
          className="hidden lg:block"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0) rotateY(0)' : 'translateY(40px) rotateY(-5deg)',
            transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s',
          }}
        >
          <div
            className="rounded-2xl p-6 relative overflow-hidden glass-card"
            style={{
              boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(6, 182, 212, 0.05)',
            }}
          >
            {/* Window dots */}
            <div className="flex gap-2 mb-5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-white/20 font-jetbrains">portfolio.ts</span>
            </div>

            <pre className="text-sm leading-7 font-jetbrains">
              {heroCodeLines.map((line, i) => (
                <div
                  key={i}
                  style={{
                    opacity: loaded ? 1 : 0,
                    transform: loaded ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${1.2 + i * 0.15}s`,
                  }}
                >
                  <span className="text-white/20 mr-4 select-none">{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className="text-white/70"
                    dangerouslySetInnerHTML={{
                      __html: line
                        .replace(/(const|let|var)/g, '<span style="color:#c084fc">$1</span>')
                        .replace(/"([^"]*)"/g, '<span style="color:#34d399">"$1"</span>')
                        .replace(/(\[|\]|\{|\})/g, '<span style="color:#f9a8d4">$1</span>')
                        .replace(/(panshul)/g, '<span style="color:#22d3ee">$1</span>'),
                    }}
                  />
                </div>
              ))}
            </pre>

            {/* Glow corner */}
            <div
              className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-20 blur-3xl"
              style={{ background: '#06b6d4' }}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: loaded ? 0.4 : 0,
          transition: 'opacity 1s 2s',
          animation: 'bounce 2s ease-in-out infinite',
        }}
      >
        <span className="text-xs text-white/30 tracking-widest uppercase font-jetbrains">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <circle cx="8" cy="8" r="2" fill="#22d3ee" className="pulse-dot" />
        </svg>
      </div>
    </section>
  );
}
