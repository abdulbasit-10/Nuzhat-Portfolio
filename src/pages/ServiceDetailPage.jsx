import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import projectImageOne from "../assets/portfolio/gallery-website-growth.jpg";
import projectImageTwo from "../assets/portfolio/gallery-brand-sprint.jpg";
import projectImageThree from "../assets/portfolio/gallery-ad-creative-meta.jpg";
import { Reveal } from "../components/MotionPrimitives";

const fallbackImages = [projectImageOne, projectImageTwo, projectImageThree];

const serviceStyles = `
  @keyframes serviceFadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes serviceGlowFloat {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(12px, -12px) scale(1.05); }
  }
  @keyframes serviceGlowFloatReverse {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(-12px, 10px) scale(1.05); }
  }

  .service-fade {
    animation: serviceFadeUp 0.72s cubic-bezier(.22,1,.36,1) both;
  }
  .service-delay-1 { animation-delay: 0.08s; }
  .service-delay-2 { animation-delay: 0.18s; }
  .service-delay-3 { animation-delay: 0.28s; }
  .service-delay-4 { animation-delay: 0.38s; }
  .service-delay-5 { animation-delay: 0.48s; }
  .service-glow { animation: serviceGlowFloat 10s ease-in-out infinite; }
  .service-glow-reverse { animation: serviceGlowFloatReverse 13s ease-in-out infinite; }
  .detail-card {
    transition: border-color .3s, box-shadow .3s, transform .3s;
  }
  .detail-card:hover {
    border-color: rgba(168,85,247,.5) !important;
    box-shadow: 0 22px 70px rgba(124,58,237,.2);
    transform: translateY(-5px);
  }
  .tool-pill {
    transition: border-color .25s, color .25s, background .25s, transform .25s;
  }
  .tool-pill:hover {
    border-color: rgba(224,64,251,.75) !important;
    background: rgba(168,85,247,.12);
    color: #e8e0ff;
    transform: translateY(-2px);
  }

  @media (prefers-reduced-motion: reduce) {
    .service-fade,
    .service-glow,
    .service-glow-reverse {
      animation: none;
    }
  }
`;


export default function ServiceDetailPage({
  title,
  accentTitle,
  description,
  features,
  tools,
  relatedProjects,
  benefits,
  toolTitle = "Tools We Use",
}) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0d0720] text-[#e8e0ff]">
      <style>{serviceStyles}</style>
      <Reveal as="section" className="relative overflow-hidden bg-[#1e1b3a] px-6 pb-16 pt-10 text-center">

        <div className="service-fade relative z-10 mx-auto mb-8 flex max-w-6xl items-center gap-2 text-left text-xs font-semibold">
          <Link to="/services" className="text-[#9d8ec0] transition-colors hover:text-[#e8e0ff]">
            Services
          </Link>
          <span className="text-[#7c6ca8]">/</span>
          <span className="text-[#e040fb]">{title} {accentTitle}</span>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="service-fade text-4xl font-black leading-tight md:text-6xl">
            {title} <span className="text-[#e040fb]">{accentTitle}</span>
          </h1>
          <p className="service-fade service-delay-1 mx-auto mt-6 max-w-3xl text-base leading-8 text-[#c9bdf0] md:text-lg">
            {description}
          </p>
        </div>
      </Reveal>

      <Section title="Key Features">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature} index={index}>{feature}</FeatureCard>
          ))}
        </div>
      </Section>

      <Section title={toolTitle} muted>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {tools.map((tool) => (
            <span
              key={tool}
              className="tool-pill rounded-lg border border-[#7c3aed]/25 bg-[#1e1b3a]/70 px-5 py-3 text-sm font-semibold text-[#cdd5e0] shadow-[0_10px_30px_rgba(13,7,32,0.25)]"
            >
              {tool}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Related Work">
        <div className="grid gap-6 md:grid-cols-3">
          {relatedProjects.map((project, index) => (
            <Motion.div
              key={project.title}
              initial={{ opacity: 0, y: 34, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: 0.68, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
            <article
              className="detail-card h-full overflow-hidden rounded-2xl border border-[#7c3aed]/20 bg-[#1e1b3a]/80 shadow-[0_24px_70px_rgba(0,0,0,0.25)]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0d0720]">
                <img
                  src={project.image ?? fallbackImages[index % fallbackImages.length]}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#a855f7]">
                  {project.category}
                </p>
                <h3 className="mb-3 text-lg font-bold text-[#e8e0ff]">{project.title}</h3>
                <p className="text-sm leading-7 text-[#9d8ec0]">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#7c3aed]/30 px-3 py-1 text-xs text-[#c9bdf0]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
            </Motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center justify-center rounded-xl border border-[#7c3aed]/40 bg-[#1e1b3a] px-6 py-3 text-sm font-semibold text-[#e8e0ff] transition-colors hover:border-[#e040fb]/70 hover:bg-[#7c3aed]"
          >
            View All Projects
          </Link>
        </div>
      </Section>

      <Section title="Benefits You'll Get" muted>
        <div className="grid gap-5 md:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 34, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.68, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
            <article
              className="detail-card h-full rounded-2xl border border-[#7c3aed]/20 bg-[#0d0720]/70 p-7 text-center shadow-[0_20px_60px_rgba(0,0,0,0.2)]"
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#a855f7]/30 bg-[#a855f7]/15 text-[#e040fb]">
                {CheckIcon()}
              </div>
              <h3 className="mb-3 text-base font-bold text-[#e8e0ff]">{benefit.title}</h3>
              <p className="text-sm leading-7 text-[#9d8ec0]">{benefit.description}</p>
            </article>
            </Motion.div>
          ))}
        </div>
      </Section>

    </main>
  );
}

function Section({ title, children, muted = false }) {
  return (
    <Reveal as="section" className={`px-6 py-20 ${muted ? "bg-[#1e1b3a]" : "bg-[#0d0720]"}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className="service-fade mb-12 text-center text-3xl font-black text-[#e8e0ff] md:text-4xl">{title}</h2>
        {children}
      </div>
    </Reveal>
  );
}

function FeatureCard({ children, index = 0 }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 34, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.68, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
    <article className="detail-card flex h-full min-h-24 items-center gap-4 rounded-2xl border border-[#7c3aed]/20 bg-[#1e1b3a]/80 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#a855f7]/30 bg-[#a855f7]/15 text-[#e040fb]">
        {CheckIcon()}
      </span>
      <p className="text-sm font-semibold leading-6 text-[#e8e0ff]">{children}</p>
    </article>
    </Motion.div>
  );
}

function CheckIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
