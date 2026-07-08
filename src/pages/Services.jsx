import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import ScaleCta from "../components/ScaleCta";
import { Reveal } from "../components/MotionPrimitives";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; font-family: 'DM Sans', sans-serif; background: #0d0720; }

  .playfair { font-family: 'Playfair Display', serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(26px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes blobFloat {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(10px,-12px) scale(1.06); }
  }
  @keyframes blobFloat2 {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(-10px,10px) scale(1.05); }
  }
  @keyframes arrowPulse {
    0%,100% { transform: translateX(0); opacity: 1; }
    50%      { transform: translateX(5px); opacity: 0.6; }
  }

  .fade-up { animation: fadeUp 0.7s ease both; }
  .d1 { animation-delay: 0.08s; }
  .d2 { animation-delay: 0.18s; }
  .d3 { animation-delay: 0.28s; }
  .d4 { animation-delay: 0.38s; }
  .d5 { animation-delay: 0.48s; }

  .blob1 { animation: blobFloat  9s ease-in-out infinite; }
  .blob2 { animation: blobFloat2 13s ease-in-out infinite; }
  .blob3 { animation: blobFloat  11s ease-in-out infinite reverse; }

  .service-card {
    transition: border-color .3s, box-shadow .3s, transform .3s;
    cursor: pointer;
  }
  .service-card:hover {
    border-color: rgba(168,85,247,.5) !important;
    box-shadow: 0 22px 70px rgba(124,58,237,.2);
    transform: translateY(-5px);
  }
  .service-card:hover .learn-arrow {
    transform: none;
  }

  .process-card {
    transition: border-color .3s, background .3s, box-shadow .3s, transform .3s;
  }
  .process-card:hover {
    border-color: rgba(168,85,247,.45) !important;
    background: rgba(168,85,247,.09) !important;
    box-shadow: 0 18px 55px rgba(124,58,237,.18);
    transform: translateY(-5px);
  }

  .btn-primary {
    background: linear-gradient(135deg, #e040fb, #7c3aed);
    color: #e8e0ff;
    border: 1px solid transparent;
    border-radius: 100px;
    padding: 13px 28px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: border-color .25s;
  }
  .btn-primary:hover {
    border-color: rgba(232,224,255,.85);
  }

  .arrow-pulse { animation: arrowPulse 1.8s ease-in-out infinite; }
`;

const Badge = ({ children }) => (
  <span
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
    style={{
      background: "rgba(168,85,247,.18)",
      border: "1px solid rgba(168,85,247,.45)",
      color: "#a855f7",
      letterSpacing: "0.12em",
    }}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] inline-block" />
    {children}
  </span>
);

function ServiceIcon({ title }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    "Content Strategy": (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="M8 15v-4" />
        <path d="M12 15V8" />
        <path d="M16 15v-6" />
      </svg>
    ),
    "Social Media Management": (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="14" rx="3" />
        <path d="M8 10h8" />
        <path d="M8 14h5" />
        <path d="m16 17 3 3" />
      </svg>
    ),
    Copywriting: (
      <svg {...common}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </svg>
    ),
    Scriptwriting: (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="14" rx="3" />
        <path d="m10 9 5 3-5 3Z" />
      </svg>
    ),
    "Paid Advertising": (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3" />
        <path d="M12 19v3" />
        <path d="M2 12h3" />
        <path d="M19 12h3" />
      </svg>
    ),
    "SEO Content": (
      <svg {...common}>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
        <path d="M8.5 11.5 10.5 13.5 14 9" />
      </svg>
    ),
    "LinkedIn Authority Building": (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M8 11v6" />
        <path d="M8 8v.01" />
        <path d="M12 17v-4a2 2 0 0 1 4 0v4" />
        <path d="M12 11v6" />
      </svg>
    ),
    "Web Development": (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
    "App Development": (
      <svg {...common}>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  };

  return icons[title] || icons["Content Strategy"];
}

const services = [
  {
    icon: "✏️",
    title: "Content Strategy",
    path: "/content-strategy",
    summary: "Strategic content systems built around positioning, audience intent, and measurable growth.",
    features: [
      "Brand positioning and content pillars",
      "Monthly content roadmap",
      "Audience and competitor research",
      "Platform-specific content direction",
      "Campaign themes and launch planning",
      "Performance review and optimization",
    ],
    desc: "We create data-driven content strategies aligned with your brand goals, audience, and platforms to ensure consistent growth.",
  },
  {
    icon: "📱",
    title: "Social Media Management",
    path: "/social-media-management",
    summary: "End-to-end social presence management across planning, publishing, and engagement.",
    features: [
      "Content calendar development",
      "Instagram, TikTok, Facebook, and LinkedIn planning",
      "Caption writing and content direction",
      "Community engagement support",
      "Growth tracking and reporting",
      "Consistent brand voice management",
    ],
    desc: "Complete management of your social presence — from content planning to execution and engagement.",
  },
  {
    icon: "📝",
    title: "Copywriting",
    path: "/copywriting",
    summary: "Conversion-focused copy for digital campaigns, websites, ads, and customer journeys.",
    features: [
      "Website and landing page copy",
      "Ad copy for paid campaigns",
      "Email and launch copy",
      "Product and service descriptions",
      "Social media captions",
      "Brand messaging refinement",
    ],
    desc: "High-converting copy for websites, ads, landing pages, and social media that drives action.",
  },
  {
    icon: "🎬",
    title: "Scriptwriting",
    path: "/scriptwriting",
    summary: "Short-form and long-form scripts designed for hooks, retention, clarity, and action.",
    features: [
      "TikTok and Reels scripts",
      "YouTube scripts and outlines",
      "Ad video scripts",
      "Hook and CTA development",
      "Storyboard-ready concepts",
      "Retention-focused structure",
    ],
    desc: "Engaging scripts for TikTok, YouTube, and ads designed to capture attention and increase retention.",
  },
  {
    icon: "🎯",
    title: "Paid Advertising",
    path: "/paid-advertising",
    summary: "Performance campaigns planned for measurable ROI, lead generation, and scalable testing.",
    features: [
      "Meta, Google, and TikTok ad strategy",
      "Campaign structure and audience planning",
      "Creative testing roadmap",
      "Ad copy and offer messaging",
      "Performance tracking",
      "Optimization recommendations",
    ],
    desc: "Performance-focused campaigns on Meta, Google, and TikTok optimized for ROI and lead generation.",
  },
  {
    icon: "🔍",
    title: "SEO Content",
    path: "/seo-content",
    summary: "Search-optimized content that attracts the right audience and builds long-term visibility.",
    features: [
      "Keyword and topic research",
      "SEO blogs and article outlines",
      "Website content optimization",
      "Meta titles and descriptions",
      "Internal linking structure",
      "Organic traffic content planning",
    ],
    desc: "Search-optimized content that improves visibility, rankings, and organic traffic.",
  },
  {
    icon: "in",
    title: "LinkedIn Authority Building",
    path: "/social-media-management",
    summary: "Positioning, content, and profile optimization for inbound demand.",
    features: [
      "Founder profile positioning",
      "Authority content calendar",
      "Thought leadership posts",
      "Carousel and post concept planning",
      "Audience engagement direction",
      "Inbound demand messaging",
    ],
    desc: "Positioning, content, and profile optimization for inbound demand.",
  },
  {
    icon: "💻",
    title: "Web Development",
    path: "/web-development",
    summary: "Modern responsive websites shaped around brand trust, clear offers, and conversion.",
    features: [
      "Responsive web design for all devices",
      "Landing pages and portfolio websites",
      "Service pages and conversion sections",
      "SEO-friendly page structure",
      "Fast and user-friendly layouts",
      "Content-led website experience",
    ],
    desc: "We design and develop modern, responsive websites that are fast, user-friendly, and built to convert visitors into customers.",
  },
  {
    icon: "📲",
    title: "App Development",
    path: "/app-development",
    summary: "User-focused mobile app experiences with clear flows, useful features, and scalable structure.",
    features: [
      "Mobile app experience planning",
      "User flow and screen structure",
      "Feature roadmap development",
      "Content and notification planning",
      "Launch-ready app messaging",
      "Growth-focused app journeys",
    ],
    desc: "We create user-focused mobile applications with seamless functionality, strong UX, and scalable performance.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discover",
    desc: "Deep dive into your business, audience, and goals.",
  },
  {
    num: "02",
    title: "Strategize",
    desc: "Build a clear roadmap with KPIs, channels, and timelines.",
  },
  {
    num: "03",
    title: "Execute",
    desc: "Ship campaigns, content, and creative with weekly cadence.",
  },
  {
    num: "04",
    title: "Optimize",
    desc: "Test, measure, iterate — driven by hard data insights loop.",
  },
  {
    num: "05",
    title: "Scale",
    desc: "Double down on winners and compound returns.",
  },
];

export default function Services() {
  return (
    <>
      <style>{globalStyles}</style>
      <main
        className="min-h-screen overflow-x-hidden"
        style={{ background: "#0d0720", color: "#e8e0ff" }}
      >
        {/* ══════════ SERVICES SECTION ══════════ */}
        <Reveal as="section" className="relative overflow-hidden px-6 pb-20 pt-16">
          {/* Blobs */}
          <div
            className="blob1 pointer-events-none absolute rounded-full opacity-25"
            style={{ width: 500, height: 500, background: "#1e1b3a", filter: "blur(110px)", top: "-140px", left: "-160px" }}
          />
          <div
            className="blob2 pointer-events-none absolute rounded-full opacity-15"
            style={{ width: 340, height: 340, background: "#a855f7", filter: "blur(90px)", top: "80px", right: "-80px" }}
          />
          <div
            className="blob3 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 360, height: 360, background: "#7c3aed", filter: "blur(100px)", bottom: "60px", left: "40%" }}
          />

          <div className="relative z-10 mx-auto max-w-7xl pt-14">
            {/* Header */}
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <div className="flex justify-center mb-5 fade-up">
                <Badge>Services</Badge>
              </div>
              <h1 className="fade-up d1 text-4xl font-semibold text-[#e8e0ff] md:text-5xl">
                Our{" "}
                <span className="text-[#e040fb]">Services</span>
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed fade-up d2"
                style={{ color: "#9d8ec0" }}>
                We provide end-to-end digital solutions designed to build, scale, and grow your brand
                through strategy, content, and technology.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {services.map((svc, i) => (
                <Motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 34, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{ duration: 0.68, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                <Link
                  to={svc.path}
                  className="service-card flex min-h-[455px] flex-col rounded-2xl p-6"
                  style={{
                    background: "rgba(255,255,255,.045)",
                    border: "1px solid rgba(168,85,247,.22)",
                  }}
                >
                  <div
                    className="icon-theme svc-icon-wrap mb-6 flex h-11 w-11 items-center justify-center text-[#e8e0ff]"
                    style={{
                      background: "rgba(168,85,247,.16)",
                      border: "1px solid rgba(168,85,247,.34)",
                      transition: "background .3s, border-color .3s",
                    }}
                  >
                    <ServiceIcon title={svc.title} />
                  </div>
                  <h3 className="mb-3 text-xl font-black leading-tight text-[#f5f3ff]">{svc.title}</h3>
                  <p className="mb-5 text-sm leading-6" style={{ color: "#c9bdf0" }}>{svc.summary || svc.desc}</p>

                  <ul className="mb-6 space-y-2">
                    {(svc.features || []).map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-6" style={{ color: "#d7cdf5" }}>
                        <svg
                          className="mt-1 h-4 w-4 shrink-0 text-[#e040fb]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m5 12 4 4L19 6" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="mt-auto inline-flex items-center gap-3 text-sm font-bold text-[#f5f3ff]">
                    Learn More
                    <svg
                      className="learn-arrow h-4 w-4 transition-transform"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                </Link>
                </Motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ══════════ PROCESS SECTION ══════════ */}
        <Reveal
          as="section"
          className="relative overflow-hidden px-6 pb-20 pt-16"
          style={{ background: "#1e1b3a" }}
        >
          <div
            className="blob2 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 420, height: 420, background: "#1e1b3a", filter: "blur(100px)", bottom: "-80px", left: "-100px" }}
          />
          <div
            className="blob3 pointer-events-none absolute rounded-full opacity-15"
            style={{ width: 320, height: 320, background: "#a855f7", filter: "blur(90px)", top: "0", right: "-60px" }}
          />

          <div className="relative z-10 mx-auto max-w-6xl">
            {/* Header */}
            <div className="mb-12 text-center">
              <div className="mb-4 flex justify-center">
                <Badge>Process</Badge>
              </div>
              <h2 className="text-base font-semibold text-[#e8e0ff] md:text-lg">
                How we'll work together
              </h2>
            </div>

            {/* Process Steps */}
            <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {processSteps.map((step, i) => (
                <Motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 34, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.68, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div
                    className="process-card flex min-h-[190px] flex-col rounded-2xl p-6"
                    style={{
                      background: "rgba(255,255,255,.04)",
                      border: "1px solid rgba(124,58,237,.13)",
                    }}
                  >
                    <p
                      className="mb-5 text-2xl font-bold"
                      style={{ color: "#e8e0ff" }}
                    >
                      {step.num}
                    </p>
                    <h3 className="mb-2 text-sm font-semibold text-[#e8e0ff]">{step.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "#9d8ec0" }}>{step.desc}</p>
                  </div>

                  {/* Arrow between steps */}
                  {i < processSteps.length - 1 && (
                    <div
                      className="arrow-pulse absolute hidden items-center justify-center lg:flex"
                      style={{
                        right: "-18px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 10,
                        color: "#e040fb",
                        fontSize: "20px",
                      }}
                    >
                      &rarr;
                    </div>
                  )}
                </Motion.div>
              ))}
            </div>

            {/* CTA Banner */}
          </div>
        </Reveal>
        <ScaleCta />
      </main>
    </>
  );
}
