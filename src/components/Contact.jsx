import { Reveal, MagneticButton } from './UI';
import { personalInfo } from '../data/portfolioData';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(8,10,20,1) 0%, rgba(3,5,12,1) 100%)' }}
    >
      {/* Central glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: 'radial-gradient(circle, #06b6d4, #8b5cf6, transparent)' }}
      />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <Reveal>
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="section-label">06</span>
            <div className="h-px w-16 bg-gradient-to-r from-cyan-400/60 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-outfit">
            Let's Build<br />
            <span className="gradient-text">Something Great</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-white/40 text-lg mb-12 max-w-xl mx-auto leading-relaxed font-inter">
            Whether you have a data challenge, an ML idea, or just want to connect — I'd love to hear from you.
            Let's turn data into impact together.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <MagneticButton
              href={`mailto:${personalInfo.email}`}
              className="px-10 py-5 rounded-xl text-sm font-semibold text-black tracking-wide font-jetbrains"
              style={{
                background: 'linear-gradient(135deg, #22d3ee, #06b6d4)',
                boxShadow: '0 0 40px rgba(6, 182, 212, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
              }}
            >
              {personalInfo.email}
            </MagneticButton>
            <MagneticButton
              href={personalInfo.linkedin}
              className="px-10 py-5 rounded-xl text-sm font-semibold text-cyan-300 tracking-wide font-jetbrains"
              style={{
                background: 'rgba(6, 182, 212, 0.08)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
              }}
            >
              LinkedIn ↗
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex items-center justify-center gap-6">
            {[
              {
                href: personalInfo.linkedin,
                label: 'LinkedIn',
                d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
              },
              {
                href: personalInfo.github,
                label: 'GitHub',
                d: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
              },
              {
                href: `mailto:${personalInfo.email}`,
                label: 'Email',
                d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm16 3l-8 5-8-5',
              },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{
                  background: 'rgba(100, 200, 255, 0.05)',
                  border: '1px solid rgba(100, 200, 255, 0.1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(34, 211, 238, 0.4)';
                  e.currentTarget.style.background = 'rgba(34, 211, 238, 0.1)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(100, 200, 255, 0.1)';
                  e.currentTarget.style.background = 'rgba(100, 200, 255, 0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={social.d} />
                </svg>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      className="py-8 text-center"
      style={{ background: 'rgba(3, 5, 12, 1)', borderTop: '1px solid rgba(100, 200, 255, 0.05)' }}
    >
      <p className="text-xs text-white/20 font-jetbrains">
        © {new Date().getFullYear()} Panshul Gade — Designed & Built with ❤️
      </p>
    </footer>
  );
}
