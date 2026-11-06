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
    <main className="min-h-screen overflow-hidden pt-[50px] text-[#e8e0ff] bg-[#140730]">
      <style>{serviceStyles}</style>
      <Reveal as="section" className="relative overflow-hidden  px-6 pb-16 pt-10 ">

        {/* <div className="service-fade relative z-10 mx-auto mb-8 flex max-w-6xl items-center gap-2 text-left text-lg font-semibold">
          <Link to="/services" className="text-[#9d8ec0] transition-colors hover:text-[#e8e0ff]">
            Services
          </Link>
          <span className="text-[#7c6ca8]">/</span>
          <span className="bg-brand-gradient text-transparent bg-clip-text">{title} {accentTitle}</span>
        </div> */}

        <div className="relative z-10  max-w-6xl  mx-auto text-left pt-[70px] ">
          <div className="service-fade relative z-10 mx-auto mb-8 flex max-w-6xl items-center gap-2 text-left text-lg font-semibold">
          <Link to="/services" className="text-[#9d8ec0] transition-colors hover:text-[#e8e0ff]">
            Services
          </Link>
          <span className="text-[#7c6ca8]">/</span>
          <span className="bg-brand-gradient text-transparent bg-clip-text">{title} {accentTitle}</span>
        </div>
          
          <h1 className="service-fade text-4xl font-black leading-tight md:text-6xl">
            {title} <span className="bg-brand-gradient text-transparent bg-clip-text">{accentTitle}</span>
          </h1>
          <p className="service-fade service-delay-1  mt-6 max-w-3xl text-base leading-8 text-[#c9bdf0] md:text-lg">
            {description}
          </p>
        </div>
      </Reveal>
      <hr className="max-w-6xl border-[#FFFFFF33] mx-auto" />

      <Section title="Key Features" compact>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ">
          {features.map((feature, index) => (
            <FeatureCard key={feature} index={index}>{feature}</FeatureCard>
          ))}
        </div>
      </Section>

        {/* <Section title={toolTitle}>
      <div className="grid max-w-5xl grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-5">
        {tools.map((tool) => (
          <span
            key={tool}
            className="rounded-3xl border border-[#A855F7] bg-[#FFFFFF1A] px-2 py-3 text-center text-sm font-semibold text-white sm:px-5 sm:text-base"
          >
            {tool}
          </span>
        ))}
      </div>
    </Section> */}

<Section title={toolTitle} compact>
  <div className="grid max-w-5xl grid-cols-2 items-center justify-items-center gap-3 sm:flex sm:flex-wrap sm:justify-start">
    {tools.map((tool) => (
      <span
        key={tool}
        className="whitespace-nowrap rounded-full border border-[#A855F7]/30 bg-[#FFFFFF1A] px-4 py-2 text-sm font-semibold text-white sm:rounded-3xl sm:text-base"
      >
        {tool}
      </span>
    ))}
  </div>
</Section>
      
<Section title="Related Work" compact>
  <div className="relative ">
    {/* Project Cards */}
    <div className="flex flex-col gap-5 pr-0 md:pr-[180px]">
      {relatedProjects.map((project, index) => (
        <Motion.div
          key={project.title}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full"
        >
         <article className="group flex h-auto w-full max-w-[828px] flex-col gap-3 overflow-hidden rounded-[16px] border border-[#A855F7]/40 bg-[#2b2045]/90 p-3 transition-all duration-300 hover:border-[#a855f7]/50 hover:bg-[#302348] sm:flex-row sm:items-stretch sm:gap-[14px] sm:rounded-[24px] sm:border-[0.2px] sm:p-4">
  {/* Project Image */}
        <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[12px] bg-[#0d0720] sm:aspect-auto sm:w-[43%]">
          <img
            src={project.image ?? fallbackImages[index % fallbackImages.length]}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Project Details */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 px-1 py-1 sm:px-2 sm:py-2">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#A855F7] sm:text-[16px]">
            {project.category}
          </p>

          <h3 className="text-[16px] font-bold leading-[1.4] text-white sm:text-[18px]">
            {project.title}
          </h3>

          <p className="text-[12px] font-semibold leading-[1.55] text-[#FFFFFF99] sm:text-[16px]">
            {project.description}
          </p>

          {/* Project Tags */}
          <div className="mt-1 flex flex-wrap gap-[6px]">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#A855F7] px-[10px] py-2 text-[12px] font-semibold leading-[1.2] text-[#E5CAFF] transition-colors hover:border-[#a855f7]/60 sm:px-[12px] sm:py-2 sm:text-[14px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
        </Motion.div>
      ))}
    </div>

    {/* View All Projects Button */}
    <div className="mt-[20px] flex justify-center md:justify-end  md:absolute md:bottom-0 md:right-0 md:mt-0 ">
      <Link
        to="/portfolio"
        className="inline-flex items-center justify-center rounded-[12px] border border-[#7c3aed]/40 bg-[#2b2045] px-[14px] py-[10px] text-[14px] font-semibold text-white transition-all duration-300 hover:border-[#e040fb]/70 hover:bg-[#7c3aed]"
      >
        View All Projects
      </Link>
    </div>
  </div>
</Section>


<Section title="Benefits You'll Get" compact>
  
<div className="grid grid-cols-1 items-stretch justify-items-center gap-4 md:grid-cols-3">
  {benefits.map((benefit, index) => (
    <Motion.div
      key={benefit.title}
      initial={{ opacity: 0, y: 34, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 0.68,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full w-full ${
        benefits.length === 4 && index === 3
          ? "md:col-start-2 f"
          : ""
      }`}
    >
      <article className="detail-card h-full w-full rounded-3xl border border-[#A855F7] bg-[#281F3B] p-4">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#a855f7]/30 bg-[#a855f7]/15 text-[#e040fb]">
          {CheckIcon()}
        </div>

        <h3 className="mb-2 text-base font-bold text-white">
          {benefit.title}
        </h3>

        <p className="text-sm font-bold leading-6 text-[#FFFFFFB2]">
          {benefit.description}
        </p>
      </article>
    </Motion.div>
  ))}
</div>

</Section>

    </main>
  );
}

function Section({ title, children, muted = false, compact = false }) {
  return (
    <Reveal as="section" className={`px-6 ${compact ? "py-10 sm:py-12" : "py-20"} ${muted ? "bg-[#1e1b3a]" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className={`service-fade text-3xl font-black text-[#e8e0ff] md:text-4xl ${compact ? "mb-6" : "mb-12"}`}>{title}</h2>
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
    <article className="detail-card flex h-full flex-col items-center gap-2.5 rounded-3xl border border-[#A855F7] bg-[#281F3B] px-4 py-3">
      <span className="flex  h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#A855F7]  text-[#e040fb]">
        {CheckIcon()}
      </span>
      <p className="text-center text-base font-semibold leading-6 text-white">{children}</p>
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
