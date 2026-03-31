import { Reveal, SectionHeader } from './UI';
import { experiences } from '../data/portfolioData';

const typeColors = {
  work: '#22d3ee',
  internship: '#34d399',
  research: '#a78bfa',
  education: '#f472b6',
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(5,7,15,1) 0%, rgba(8,10,20,1) 100%)' }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeader number="03" title="Experience" subtitle="// my journey so far" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/40 via-purple-500/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => {
              const color = typeColors[exp.type] || '#22d3ee';
              return (
                <Reveal key={i} delay={i * 0.15}>
                  <div className="relative pl-14 group">
                    {/* Dot */}
                    <div
                      className="absolute left-[12px] top-2 w-[15px] h-[15px] rounded-full border-2 transition-all duration-500 group-hover:scale-125"
                      style={{
                        borderColor: color,
                        background: 'rgba(3, 5, 12, 1)',
                        boxShadow: `0 0 12px ${color}50`,
                      }}
                    />

                    <div
                      className="rounded-xl p-6 transition-all duration-500 group-hover:translate-x-2 glass-card"
                    >
                      <span className="text-xs text-white/30 tracking-wider uppercase font-jetbrains">
                        {exp.period}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-2 font-outfit">{exp.role}</h3>
                      <p className="text-sm mb-3 font-jetbrains" style={{ color: `${color}cc` }}>
                        {exp.company}
                      </p>
                      <p className="text-white/45 text-sm leading-relaxed mb-4 font-inter">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag, ti) => (
                          <span
                            key={ti}
                            className="text-xs px-3 py-1 rounded-full font-jetbrains"
                            style={{
                              background: 'rgba(100, 200, 255, 0.06)',
                              color: 'rgba(100, 200, 255, 0.5)',
                              border: '1px solid rgba(100, 200, 255, 0.08)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
