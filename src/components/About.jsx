import { Reveal, AnimatedCounter, SectionHeader } from './UI';
import { stats, quickFacts } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(3,5,12,1) 0%, rgba(8,10,20,1) 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader number="01" title="About Me" subtitle="// who I am" />

        <div className="grid lg:grid-cols-5 gap-16">
          {/* Main text */}
          <div className="lg:col-span-3 space-y-6">
            <Reveal delay={0.1}>
              <p className="text-white/60 text-lg leading-relaxed font-inter">
                I'm a <span className="text-cyan-300 font-medium">Data Analyst and BI Developer</span> at{' '}
                <span className="text-purple-300 font-medium">Schneider Electric</span>, where I design and operate
                end-to-end data pipelines that power business-critical dashboards for global teams.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-white/50 leading-relaxed font-inter">
                My daily toolkit spans extracting data from Google Analytics, MongoDB, and RDS, transforming it
                with Python per business requirements, loading into MySQL RDS, and visualizing insights in Power BI.
                I turn messy, scattered data into clean, actionable intelligence.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-white/50 leading-relaxed font-inter">
                With a B.Tech in Computer Science from Amrita Vishwa Vidyapeetham (9.56 CGPA) and a strong foundation
                in Machine Learning & AI, I've published research on deep learning-based disease detection systems and
                built models achieving 98.83% accuracy. I thrive at the intersection of data engineering, analytics,
                and machine learning.
              </p>
            </Reveal>

            {/* Stats */}
            <Reveal delay={0.4}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
                {stats.map((s, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-5 text-center glass-card"
                  >
                    <div className="text-3xl font-bold text-white mb-1 font-outfit">
                      <AnimatedCounter end={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-xs text-white/30 tracking-wide font-jetbrains">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Quick Facts */}
          <div className="lg:col-span-2">
            <Reveal delay={0.3} direction="left">
              <div className="rounded-2xl p-6 space-y-4 glass-card">
                <h3 className="text-sm text-cyan-400 tracking-widest uppercase mb-4 font-jetbrains">Quick Facts</h3>
                {quickFacts.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 py-2"
                    style={{ borderBottom: i < quickFacts.length - 1 ? '1px solid rgba(100,200,255,0.05)' : 'none' }}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <div>
                      <span className="text-xs text-white/30 block font-jetbrains">{item.label}</span>
                      <span className="text-sm text-white/70 font-inter">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
