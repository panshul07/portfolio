import { useState } from 'react';
import { Reveal, SectionHeader, SkillBar } from './UI';
import { skillCategories } from '../data/portfolioData';

export function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section
      id="skills"
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(8,10,20,1) 0%, rgba(5,7,15,1) 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader number="02" title="Skills & Stack" subtitle="// what I work with" />

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((cat, ci) => (
            <Reveal key={ci} delay={ci * 0.1}>
              <div className="rounded-2xl p-7 group relative overflow-hidden glass-card">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-lg font-semibold text-white font-outfit">{cat.title}</h3>
                </div>

                <div className="space-y-5">
                  {cat.skills.map((skill, si) => (
                    <div
                      key={si}
                      onMouseEnter={() => setHoveredSkill(`${ci}-${si}`)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-white/60 font-jetbrains">{skill.name}</span>
                        <span
                          className="text-xs font-bold transition-all duration-300 font-jetbrains"
                          style={{ color: hoveredSkill === `${ci}-${si}` ? skill.color : 'rgba(255,255,255,0.25)' }}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <SkillBar level={skill.level} color={skill.color} delay={ci * 0.15} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Corner glow */}
                <div
                  className="absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-700"
                  style={{ background: cat.skills[0]?.color }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
