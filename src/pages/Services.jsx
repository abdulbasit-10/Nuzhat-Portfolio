import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import ScaleCta from "../components/ScaleCta";
import { Reveal } from "../components/MotionPrimitives";
import SectionBadge from "../components/SectionBadge";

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
    width: 28,
    height: 28,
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
    path: "/linkedin-authority-branding",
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
    desc: "Double down on winners \n and compound \n returns.",
  },
];

export default function Services() {
  return (
    <>
      <style>{globalStyles}</style>
      <main
        className="min-h-screen overflow-x-hidden px-2  "
        style={{ background: "#140730", color: "#e8e0ff" }}
      >
        {/* ══════════ SERVICES SECTION ══════════ */}
        <Reveal as="section" className="relative overflow-hidden px-6 pb-20 pt-12 md:pt-16">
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

          <div className="relative z-10 mx-auto max-w-6xl pt-25">
  {/* Header */}
  <div className="mb-8 max-w-xl fade-up">
    <SectionBadge>
      Our Services
      <span aria-hidden="true">—</span>
      {String(services.length).padStart(2, "0")} Offerings
    </SectionBadge>

    {/* Title */}
    <h1 className="fade-up d1 font-[Poppins,sans-serif] text-4xl font-bold bg-brand-gradient text-transparent bg-clip-text md:text-5xl">
      Our Services
    </h1>

    {/* Paragraph */}
    <p className="fade-up d2 mt-3  text-base leading-relaxed tracking-wide text-[#B8B8D0]">
      We provide end-to-end digital solutions designed to build, scale, and grow your brand
      through strategy, content, and technology.
    </p>
  </div>

  {/* Services Grid */}
  <div className="grid grid-cols-1 gap-x-6 gap-y-4 pl-2 sm:grid-cols-2 xl:grid-cols-3">
    {services.map((svc, i) => (
      <Motion.div
        key={svc.title}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative "
      >
        {/* Left accent bar behind the card */}
        <span
          aria-hidden="true"
          className="absolute -left-[7px] bottom-[20%] top-[20%] w-[7px] rounded-l-md bg-gradient-to-b from-[#3a1fa8] to-[#b0179c] "
        />

        <Link
          to={svc.path}
          className="group relative z-10 flex  h-full  flex-col rounded-2xl border-2 border-[#8a2fc4]/50  px-7 py-5 transition-colors duration-300 hover:border-[#c026d3]/80 hover:bg-[#1c0e40]"
        >
          {/* Icon */}
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-[#4a1a8f] to-[#7d1a86] text-white">
            <ServiceIcon title={svc.title} />
          </div>

          {/* Title */}
          <h3 className="mt-3 font-[Poppins,sans-serif] text-[12px] md:text-[18px] font-bold leading-tight text-white">
            {svc.title}
          </h3>

          {/* Description */}
          <p className="mt-2 text-[11px] sm:text-sm font-semibold leading-relaxed text-[#FFFFFFCC]">
            {svc.summary || svc.desc}
          </p>

          {/* Learn More */}
          <span className="mt-auto flex items-center gap-3 pt-3 font-[Poppins,sans-serif] text-[13px] sm:text-base font-semibold text-white">
  Learn More
  <svg
    className="h-6 md:h-8 w-6 md:w-8 transition-transform duration-300 group-hover:translate-x-1"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="learnArrowGradient"
        x1="0"
        y1="0"
        x2="24"
        y2="24"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#6C2BFFE5" />
        <stop offset="100%" stopColor="#FF2E9F99" />
      </linearGradient>
    </defs>
    <path d="m9 18 6-6-6-6" stroke="url(#learnArrowGradient)" />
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
          className="relative overflow-hidden px-6   pb-2 pt-0 sm:pb-20 sm:pt-20"
          // style={{ background: "#1e1b3a" }}
        >
          <div
            className="blob2 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 420, height: 420, background: "#1e1b3a", filter: "blur(100px)", bottom: "-80px", left: "-100px" }}
          />
          <div
            className="blob3 pointer-events-none absolute rounded-full opacity-15"
            style={{ width: 320, height: 320, background: "#a855f7", filter: "blur(90px)", top: "0", right: "-60px" }}
          />

          <div className="relative z-10 mx-auto max-w-6xl ">

  {/* Header */}
  <div className="mb-14 text-center">
    <div className="mb-4 flex justify-center ">
      <span className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gray-700 bg-white/[0.04] px-3.5 py-2  text-[14px] uppercase tracking-[0.2em] text-[#FFFFFF80]">
        <span className="h-2 w-2 rounded-full bg-[#7B0043]" />
        Process
      </span>
    </div>
    <h2 className="text-sm font-bold tracking-wide text-white md:text-lg">
      How we'll work together
    </h2>
  </div>

  {/* Timeline */}
 <div className="relative mb-16 mt-20">
  {/* Horizontal line behind the circles (desktop only) */}
  <div
    aria-hidden="true"
    className="absolute left-[10%] right-[10%] top-8 hidden h-px overflow-hidden bg-[linear-gradient(90deg,rgba(108,43,255,0.4)_0%,#FFFFFF_100%)] lg:block"
  >
    <span className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-[#d4bfff] to-transparent animate-[lineSweep_2.5s_linear_infinite]" />
  </div>

  <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-8">
    {processSteps.map((step, i) => (
      <Motion.div
        key={step.num}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-row items-center lg:flex-col"
      >
        {/* Number circle: right side on mobile, top on desktop */}
        <div
          className="relative z-10 order-3 flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full p-[1.5px] shadow-[0_0_22px_6px_rgba(109,40,217,0.45)] lg:order-1 lg:h-[63px] lg:w-[63px]
                     bg-[linear-gradient(90deg,rgba(109,63,208,0.35)_0%,rgba(109,63,208,0.35)_42%,#d4bfff_50%,rgba(109,63,208,0.35)_58%,rgba(109,63,208,0.35)_100%)]
                     bg-[length:300%_100%] animate-[borderSweep_2.5s_linear_infinite]"
        >
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#381783] text-sm font-bold text-white lg:text-lg">
            {step.num}
          </div>
        </div>

        {/* Connector: horizontal on mobile, vertical on desktop */}
        <span
          aria-hidden="true"
          className="order-2 h-px w-10 shrink-0 bg-white/25 lg:order-2 lg:h-3 lg:w-px"
        />

        {/* Card: left side on mobile, below circle on desktop */}
        <div className="order-1 flex min-h-[128px] flex-1 flex-col justify-center rounded-xl bg-[#6C2BFF1A] p-5 text-left lg:order-3 lg:w-full lg:flex-none lg:justify-start lg:p-6">
          <h3 className="mb-2 text-base font-semibold text-white lg:text-[18px]">
            {step.title}
          </h3>
          <p className="whitespace-pre-line text-[13px] leading-relaxed text-[#FFFFFFB2] lg:text-[14px]">
            {step.desc}
          </p>
        </div>
      </Motion.div>
    ))}
  </div>
</div>

  {/* CTA Banner */}
</div>
        </Reveal>
        <ScaleCta />
      </main>
    </>
  );
}
