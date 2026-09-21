import founderImage from "../assets/portfolio/founder-portrait.jpeg";
import ScaleCta from "../components/ScaleCta";
import { motion as Motion } from "framer-motion";
import { Reveal } from "../components/MotionPrimitives";

// ── Inline keyframe styles (Tailwind doesn't cover custom animations) ──
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  body { font-family: 'DM Sans', sans-serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes blobPulse {
    0%, 100% { transform: scale(1) translate(0, 0); }
    50%       { transform: scale(1.08) translate(10px, -10px); }
  }
  .fade-up { animation: fadeUp 0.7s ease both; }
  .delay-1 { animation-delay: 0.1s; }
  .delay-2 { animation-delay: 0.2s; }
  .delay-3 { animation-delay: 0.35s; }
  .delay-4 { animation-delay: 0.5s; }
  .delay-5 { animation-delay: 0.65s; }
  .blob-pulse { animation: blobPulse 8s ease-in-out infinite; }
  .blob-pulse-slow { animation: blobPulse 12s ease-in-out infinite reverse; }

  .playfair { font-family: 'Playfair Display', serif; }

  .card-hover {
    transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
  }
  .card-hover:hover {
    border-color: rgba(232, 224, 255, 0.82) !important;
    box-shadow: 0 22px 70px rgba(124, 58, 237, 0.22);
    transform: translateY(-5px);
  }

  .strength-hover {
    transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
  }
  .strength-hover:hover {
    border-color: rgba(232, 224, 255, 0.82) !important;
    box-shadow: 0 18px 55px rgba(124, 58, 237, 0.2);
    transform: translateY(-5px);
  }

  .about-icon {
    background: rgba(168, 85, 247, 0.16);
    border: 1px solid rgba(168, 85, 247, 0.45);
    border-radius: 12px;
    color: #b875f5;
    box-shadow: none;
    transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
  }

  .card-hover:hover .about-icon,
  .strength-hover:hover .about-icon {
    background:
      radial-gradient(circle at 32% 28%, rgba(112, 163, 243, 0.38), transparent 34%),
      linear-gradient(145deg, #3157ff 0%, #7c3aed 46%, #e040fb 100%);
    border-color: rgba(232, 224, 255, 0.9);
    color: #f8f5ff;
  }

  .cta-btn-hover {
    border: 1px solid transparent;
    transition: border-color 0.2s;
  }
  .cta-btn-hover:hover {
    border-color: rgba(232, 224, 255, 0.85);
  }

  .photo-glow {
    position: absolute;
    inset: -3px;
    border-radius: 20px;
    background: linear-gradient(135deg, #e040fb, #7c3aed);
    z-index: -1;
    opacity: 0.4;
    filter: blur(14px);
  }
`;

// ── Badge Pill ──
const Badge = ({ children }) => (
  <span
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
    style={{
      background: "rgba(168,85,247,0.18)",
      border: "1px solid rgba(168,85,247,0.45)",
      color: "#a855f7",
      letterSpacing: "0.12em",
    }}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] inline-block" />
    {children}
  </span>
);

// ── Info Card ──
const InfoCard = ({ label, title, description, index = 0 }) => (
  <Motion.div
    initial={{ opacity: 0, x: index === 0 ? -70 : 70 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.82, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    className="card-hover rounded-2xl p-7 backdrop-blur-md"
    style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(124,58,237,0.15)",
    }}
  >
    <div
      className="about-icon mb-4 flex h-10 w-10 items-center justify-center text-lg"
    >
      <AboutIcon name={label} />
    </div>
    <p
      className="text-xs font-medium tracking-widest uppercase mb-1"
      style={{ color: "#a855f7", letterSpacing: "0.1em" }}
    >
      {label}
    </p>
    <h3 className="playfair text-lg font-semibold text-[#e8e0ff] mb-2">{title}</h3>
    <p className="text-sm leading-relaxed" style={{ color: "#9d8ec0" }}>
      {description}
    </p>
  </Motion.div>
);

// ── Strength Item ──
const StrengthItem = ({ label, index = 0 }) => (
  <Motion.div
    initial={{ opacity: 0, y: 34, scale: 0.92 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.68, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    className="strength-hover rounded-2xl flex flex-col items-center gap-3 py-6 px-4 backdrop-blur-md cursor-default"
    style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(124,58,237,0.15)",
      width: "140px",
    }}
  >
    <div
      className="about-icon flex h-11 w-11 items-center justify-center text-xl"
    >
      <AboutIcon name={label} />
    </div>
    <span className="text-xs font-medium text-center leading-snug" style={{ color: "#9d8ec0" }}>
      {label}
    </span>
  </Motion.div>
);

// ── Main Component ──
function AboutIcon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    Mission: (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4v3" />
        <path d="M12 17v3" />
        <path d="M4 12h3" />
        <path d="M17 12h3" />
      </svg>
    ),
    Vision: (
      <svg {...common}>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    "Strategic Thinking": (
      <svg {...common}>
        <path d="M9 3h6" />
        <path d="M10 21h4" />
        <path d="M12 3v18" />
        <path d="M7 8h10" />
        <path d="M6 14h12" />
      </svg>
    ),
    "Creative Leadership": (
      <svg {...common}>
        <path d="M12 2v5" />
        <path d="M12 17v5" />
        <path d="M4.22 4.22 7.76 7.76" />
        <path d="M16.24 16.24 19.78 19.78" />
        <path d="M2 12h5" />
        <path d="M17 12h5" />
        <path d="M4.22 19.78 7.76 16.24" />
        <path d="M16.24 7.76 19.78 4.22" />
      </svg>
    ),
    "Data Analysis": (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </svg>
    ),
    "Performance Marketing": (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="m15 9 4-4" />
      </svg>
    ),
    Storytelling: (
      <svg {...common}>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z" />
        <path d="M4 5.5v16" />
        <path d="M8 7h8" />
        <path d="M8 11h6" />
      </svg>
    ),
  };

  return icons[name] || icons.Mission;
}

export default function AboutPage() {
  return (
    <>
      <style>{globalStyles}</style>

      <main
        className="min-h-screen w-full overflow-x-hidden"
        style={{ background: "#0d0720", color: "#e8e0ff" }}
      >
        {/* ════════════ ABOUT SECTION ════════════ */}
        <Reveal as="section" className="relative overflow-hidden">
          {/* Glow blobs */}
          <div
            className="blob-pulse pointer-events-none absolute -top-24 -left-32 rounded-full opacity-25"
            style={{
              width: 480,
              height: 480,
              background: "#7c3aed",
              filter: "blur(90px)",
            }}
          />
          <div
            className="blob-pulse-slow pointer-events-none absolute top-40 -right-20 rounded-full opacity-15"
            style={{
              width: 320,
              height: 320,
              background: "#a855f7",
              filter: "blur(80px)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
            {/* ── Header ── */}
            {/* ── Photo + Story ── */}
            <div className="mb-20 grid grid-cols-1 items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
              {/* Photo */}
              <div className="fade-up delay-1 flex justify-center md:justify-start pt-10">
                <div
                  className="relative aspect-square w-full max-w-[420px] rounded-full p-1"
                  style={{ background: "linear-gradient(145deg, #3157ff 0%, #8b3bd1 48%, #e040fb 100%)" }}
                >
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#e8e0ff]">
                    <img src={founderImage} alt="Nuzhat Rasheed portrait" className="h-full w-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Story */}
              <div className="fade-up delay-2 text-center md:text-left pt-10">
                <div className="mb-5">
                  <Badge>About Me</Badge>
                </div>
                <p className="mb-5 text-sm font-medium text-[#e8e0ff]">My Story</p>
                <h1 className="mb-5 text-4xl font-black leading-tight text-[#8b3bd1] md:text-5xl">
                  Hi, I&apos;m Nuzhat Qureshi

                </h1>
                {[
                  "A Dubai-based Digital Content Marketer and Personal Brand Manager. My journey started when I became a published author. More than 8 years ago, my first Urdu book was published. What began as a passion for writing soon opened a completely different world for me - content, brands, audiences, and eventually, marketing.",
                  "From leading marketing teams to executing high-performing campaigns, I specialize in turning ideas into measurable success.",
                  "I started from Pakistan, but my work didn't stay there.",
                  "Over the years, I've had the opportunity to work with clients and agencies across the UAE, UK, Australia, Egypt and beyond. Writing for different audiences, understanding different markets, and learning how differently people respond to the same message.",
                  "Today, after working with 25+ clients, founders and agencies, one lesson has stayed with me:",
                  "Good content gets attention. And attention is accessible. Strategic content builds reputation. And reputation is premium. But I don't start with content. I start with an objective.",
                ].map((para, i) => (
                  <p key={i} className="mb-4 text-sm leading-relaxed" style={{ color: "#9d8ec0" }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* ── Mission + Vision cards ── */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InfoCard
                icon="🎯"
                label="Mission"
                title="Mission Statement"
                description="To help brands grow through meaningful content, strategic thinking, and measurable performance."
                index={0}
              />
              <InfoCard
                icon="👁️"
                label="Vision"
                title="My Vision"
                description="To build impactful digital brands that lead their industries through content and innovation."
                index={1}
              />
            </div>
          </div>
        </Reveal>

        {/* ════════════ STRENGTHS SECTION ════════════ */}
        <Reveal as="section"
          className="relative pt-16 pb-20"
          style={{ background: "linear-gradient(180deg, #0d0720 0%, #1e1b3a 100%)" }}
        >
          <div
            className="blob-pulse pointer-events-none absolute bottom-40 left-1/2 -translate-x-1/2 rounded-full opacity-25"
            style={{
              width: 420,
              height: 420,
              background: "#7c3aed",
              filter: "blur(90px)",
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
            <div className="flex justify-center mb-4">
              <Badge>Strengths</Badge>
            </div>
            <h2 className="playfair text-3xl md:text-4xl font-normal text-[#e8e0ff] mb-14">
              Core Strengths
            </h2>

            {/* Strength items */}
            <div className="flex flex-wrap justify-center gap-15">
              {[
                { icon: "♟️", label: "Strategic Thinking" },
                { icon: "✦", label: "Creative Leadership" },
                { icon: "📊", label: "Data Analysis" },
                { icon: "📈", label: "Performance Marketing" },
                { icon: "✍️", label: "Storytelling" },
              ].map((s, index) => (
                <StrengthItem key={s.label} {...s} index={index} />
              ))}
            </div>

            {/* ── CTA Banner ── */}
          </div>
        </Reveal>
        <ScaleCta />
      </main>
    </>
  );
}
