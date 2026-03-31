import { useState } from 'react';
import { Reveal, SectionHeader } from './UI';
import { projects } from '../data/portfolioData';

export function ProjectsSection() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section
      id="projects"
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(8,10,20,1) 0%, rgba(5,7,15,1) 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader number="04" title="Featured Projects" subtitle="// things I've built" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div
                className="group rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col glass-card"
                onClick={() => setExpanded(expanded === i ? null : i)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0,0,0,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                style={{ transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                {/* Gradient header bar */}
                <div className="h-2 w-full" style={{ background: proj.gradient }} />

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{proj.icon}</span>
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full font-jetbrains"
                      style={{
                        background: 'rgba(34, 211, 238, 0.1)',
                        color: '#22d3ee',
                        border: '1px solid rgba(34, 211, 238, 0.2)',
                      }}
                    >
                      {proj.score}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 font-outfit">{proj.title}</h3>
                  <p className="text-xs text-white/30 mb-3 font-jetbrains">{proj.subtitle}</p>

                  <p
                    className="text-sm text-white/45 leading-relaxed mb-4 flex-1 font-inter overflow-hidden"
                    style={{
                      maxHeight: expanded === i ? '300px' : '60px',
                      transition: 'max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {proj.description}
                  </p>

                  {/* Click to expand hint */}
                  <div
                    className="text-[10px] text-white/20 mb-3 font-jetbrains transition-opacity"
                    style={{ opacity: expanded === i ? 0 : 1 }}
                  >
                    Click to expand ↓
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {proj.tags.map((tag, ti) => (
                      <span
                        key={ti}
                        className="text-[10px] px-2 py-1 rounded-md font-jetbrains"
                        style={{
                          background: 'rgba(100, 200, 255, 0.05)',
                          color: 'rgba(255,255,255,0.35)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
