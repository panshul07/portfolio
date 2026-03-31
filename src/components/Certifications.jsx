import { Reveal, SectionHeader } from './UI';
import { certifications } from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(5,7,15,1) 0%, rgba(8,10,20,1) 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader number="05" title="Certifications" subtitle="// credentials & learning" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div
                className="rounded-xl p-6 group relative overflow-hidden glass-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${cert.color}30`;
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(100, 200, 255, 0.06)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                style={{ transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}20` }}
                  >
                    {cert.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-0.5 font-outfit">{cert.title}</h3>
                    <p className="text-xs mb-2 font-jetbrains" style={{ color: cert.color }}>{cert.issuer}</p>
                    <p className="text-xs text-white/35 leading-relaxed font-inter">{cert.description}</p>
                  </div>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute -bottom-12 -right-12 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500"
                  style={{ background: cert.color }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
