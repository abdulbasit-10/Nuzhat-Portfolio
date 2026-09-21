import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import founderImage from "../assets/portfolio/founder-portrait.jpeg";
import galleryBrandSprint from "../assets/portfolio/gallery-brand-sprint.jpg";
import gallerySocialMedia from "../assets/portfolio/gallery-instagram-carousel.jpg";
import galleryAdCreative from "../assets/portfolio/gallery-ad-creative-meta.jpg";
import galleryScriptwriting from "../assets/portfolio/gallery-youtube-script.jpg";
import gallerySeo from "../assets/portfolio/gallery-website-growth.jpg";
import galleryContentScripts from "../assets/portfolio/gallery-tiktok-script.jpg";
import huzaifaaImage from "../assets/testimonials/huzaifaa.jpg";
import shehnoorImage from "../assets/testimonials/shehnoor.jpg";
import tanzeelImage from "../assets/testimonials/tanzeel.jpg";
import mianKashifImage from "../assets/testimonials/mian-kashif.jpg";
import aliRazaImage from "../assets/testimonials/ali-raza.jpg";
import noumanAhmedImage from "../assets/testimonials/nouman-ahmed.jpg";
import hadiaImage from "../assets/testimonials/hadia.jpg";
import laibaImage from "../assets/testimonials/laiba.jpg";
import hajraImage from "../assets/testimonials/hajra-bibi.jpg";
import rajaFaizanImage from "../assets/testimonials/raja-faizan.jpg";
import ScaleCta from "../components/ScaleCta";
import { motion as Motion } from "framer-motion";
import { MotionCard, Reveal } from "../components/MotionPrimitives";
import basitImage from "../assets/testimonials/basit.jpg";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; font-family: 'DM Sans', sans-serif; background: #0d0720; }

  .playfair { font-family: 'Playfair Display', serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes blobFloat {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(12px,-14px) scale(1.07); }
  }
  @keyframes blobFloat2 {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(-10px,12px) scale(1.05); }
  }
  .fade-up  { animation: fadeUp 0.7s ease both; }
  .d1 { animation-delay: 0.1s; }
  .d2 { animation-delay: 0.22s; }
  .d3 { animation-delay: 0.34s; }
  .d4 { animation-delay: 0.46s; }
  .d5 { animation-delay: 0.58s; }
  .d6 { animation-delay: 0.7s; }

  .blob1 { animation: blobFloat  9s ease-in-out infinite; }
  .blob2 { animation: blobFloat2 12s ease-in-out infinite; }
  .blob3 { animation: blobFloat  14s ease-in-out infinite reverse; }

  .card-hover {
    box-shadow: 0 18px 55px rgba(13,7,32,.22);
    transition: border-color .3s, background .3s, box-shadow .3s, transform .3s;
  }
  .card-hover:hover {
    border-color: rgba(168,85,247,.58) !important;
    background: linear-gradient(180deg, rgba(53,20,75,.94), rgba(70,15,76,.9)) !important;
    box-shadow: 0 24px 70px rgba(124,58,237,.24);
    transform: translateY(-6px);
  }
  .service-image {
    transition: transform .8s cubic-bezier(.22,1,.36,1), filter .8s cubic-bezier(.22,1,.36,1);
  }
  .card-hover:hover .service-image {
    transform: scale(1.06);
    filter: saturate(1.08) contrast(1.03);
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
  .btn-primary:hover { border-color: rgba(232,224,255,.85); }

  .btn-ghost {
    background: transparent;
    color: #e8e0ff;
    border: 1px solid rgba(124,58,237,.35);
    border-radius: 100px;
    padding: 12px 28px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: border-color .25s;
  }
  .btn-ghost:hover { border-color: rgba(224,64,251,.75); }

  .stat-card { transition: border-color .3s; }
  .stat-card:hover { border-color: rgba(168,85,247,.55) !important; }

  .why-card { transition: border-color .3s; }
  .why-card:hover { border-color: rgba(168,85,247,.55) !important; }

  .why-icon {
    background: #2a1745;
    border: 1px solid rgba(168,85,247,.45);
    border-radius: 12px;
    color: #b875f5;
    transition: background .25s ease, border-color .25s ease, color .25s ease;
  }

  .why-item:hover .why-icon {
    background:
      radial-gradient(circle at 32% 28%, rgba(112,163,243,.38), transparent 34%),
      linear-gradient(145deg,#3157ff 0%,#7c3aed 46%,#e040fb 100%);
    border-color: rgba(232,224,255,.9);
    color: #f8f5ff;
  }
`;

// ── Reusable Badge ──
const Badge = ({ children }) => (
  <span
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
    style={{
      background: "rgba(168,85,247,.18)",
      border: "1px solid rgba(168,85,247,.45)",
      color: "#a855f7",
    }}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] inline-block" />
    {children}
  </span>
);

// ── Service Card ──
const ServiceCard = ({ title, desc, image, path = "/services", index = 0 }) => (
  <Motion.div
    initial={{ opacity: 0, y: 34, scale: 0.92 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.68, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    className="h-full"
  >
    <Link
      to={path}
      className="card-hover block h-full min-h-[292px] overflow-hidden rounded-2xl border border-[#7c3aed]/35 p-3"
      style={{ background: "linear-gradient(180deg, rgba(35,18,61,.94), rgba(63,13,69,.88))" }}
    >
      <div className="relative aspect-[16/8.1] overflow-hidden rounded-xl bg-[#1e1b3a]">
        {image && <img src={image} alt={title} className="service-image h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0720]/20 via-transparent to-transparent" />
      </div>
      <div className="px-1.5 pb-3 pt-5">
        <h3 className="mb-3 text-sm font-black leading-tight text-[#f3ecff]">{title}</h3>
        <p className="text-xs leading-6 text-[#b7a9da]">{desc}</p>
      </div>
    </Link>
  </Motion.div>
);

// ── Why Card ──
function WhyIcon({ text }) {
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

  if (text.includes("Data-driven")) {
    return (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </svg>
    );
  }

  if (text.includes("track record")) {
    return (
      <svg {...common}>
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v5a5 5 0 0 1-10 0Z" />
        <path d="M5 4H3v3a4 4 0 0 0 4 4" />
        <path d="M19 4h2v3a4 4 0 0 1-4 4" />
      </svg>
    );
  }

  if (text.includes("Storytelling")) {
    return (
      <svg {...common}>
        <path d="M12 2v5" />
        <path d="M12 17v5" />
        <path d="M4.22 4.22 7.76 7.76" />
        <path d="M16.24 16.24 19.78 19.78" />
        <path d="M2 12h5" />
        <path d="M17 12h5" />
      </svg>
    );
  }

  if (text.includes("creative teams")) {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="10" r="2" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <path d="M14 18a5 5 0 0 1 7 2" />
      </svg>
    );
  }

  if (text.includes("Strategic positioning")) {
    return (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M20 19V5" />
        <path d="M4 7h16" />
        <path d="M8 7v12" />
        <path d="M16 7v12" />
        <path d="M8 12h8" />
        <path d="M12 12v7" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
      <path d="M8 4 5 7" />
      <path d="m16 4 3 3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="shrink-0 text-[#e040fb]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}

function AnimatedStat({ value, label, delay = 0 }) {
  const numericValue = Number.parseInt(value, 10) || 0;
  const suffix = value.replace(/^-?\d+/, "");
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let rafId = null;
    const startTime = performance.now();
    const duration = 1800;

    const tick = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(numericValue * easedProgress);
      setDisplayValue(nextValue);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const timeoutId = window.setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [numericValue, delay]);

  return (
    <div className="stat-card flex h-full flex-col items-center justify-center gap-2 px-4 py-5 text-center md:px-6">
      <span className="text-4xl font-black leading-none tracking-tight text-[#e8e0ff] md:text-[2.65rem]">
        {displayValue}{suffix}
      </span>
      <span className="max-w-[220px] text-sm font-medium leading-snug text-[#e8e0ff]">
        {label}
      </span>
    </div>
  );
}

const TestimonialCard = ({ image, initials, name, role, quote, featured = false }) => (
  <article
    className={`relative overflow-hidden rounded-2xl px-5 py-4 transition-all duration-500 md:origin-center ${
      featured
        ? "z-20 min-h-[205px] scale-100 opacity-100 md:scale-110 md:px-6 md:py-5"
        : "z-10 min-h-[178px] scale-95 opacity-55 md:scale-90"
    }`}
    style={{
      background: featured ? "rgba(83,58,130,.9)" : "rgba(76,54,116,.68)",
      border: featured ? "1px solid rgba(168,85,247,.68)" : "1px solid rgba(168,85,247,.28)",
      boxShadow: featured ? "0 24px 70px rgba(124,58,237,.34)" : "none",
    }}
  >
    <span className="absolute right-4 top-1 text-[6.5rem] font-black leading-none text-[#e8e0ff]/12">”</span>
    <div className="relative z-10 mb-3 flex items-center gap-3">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-bold text-[#e8e0ff] ring-2 ring-[#8b3bd1]/40"
        style={{ background: "linear-gradient(135deg,#e040fb,#7c3aed)" }}
      >
        {image ? (
          <img src={image} alt={name} className="h-full w-full object-cover" />
        ) : (
          initials
        )}
      </div>
      <div>
        <h3 className="text-sm font-bold leading-tight text-[#e8e0ff]">{name}</h3>
        <p className="text-xs leading-tight text-[#e8e0ff]/80">{role}</p>
      </div>
    </div>
    <div className="relative z-10 mb-3 flex items-center gap-0.5 text-lg leading-none text-[#7c3aed]">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>★</span>
      ))}
      <span className="ml-2 text-sm font-bold text-[#e8e0ff]">5.0</span>
    </div>
    <p className="relative z-10 line-clamp-4 text-xs leading-snug text-[#e8e0ff]">
      {quote}
    </p>
  </article>
);

export default function Home() {
  const stats = [
    { value: "7+", label: "Years Experience" },
    { value: "25+", label: "CEOs, Founders & Brands Worked With" },
    { value: "3200+", label: "Scripts & Content Pieces Created" },
    { value: "80%", label: "Organic Traffic Growth Achieved" },
  ];

  const services = [
    { title: "Content Strategy", path: "/content-strategy", desc: "Data-driven content strategies aligned with your brand goals, audience, and platforms.", image: galleryBrandSprint },
    { title: "Social Media Management", path: "/social-media-management", desc: "Complete management of your social presence from content planning to execution and engagement.", image: gallerySocialMedia },
    { title: "Copywriting", path: "/copywriting", desc: "High-converting copy for websites, ads, landing pages, and social media that drives action.", image: galleryContentScripts },
    { title: "Scriptwriting", path: "/scriptwriting", desc: "Engaging scripts for TikTok, YouTube, and ads designed to capture attention and increase retention.", image: galleryScriptwriting },
    { title: "Paid Advertising", path: "/paid-advertising", desc: "Performance-focused campaigns on Meta, Google, and TikTok optimized for ROI and lead generation.", image: galleryAdCreative },
    { title: "SEO Content", path: "/seo-content", desc: "Search-optimized content that improves visibility, rankings, and organic traffic.", image: gallerySeo },
  ];

  const results = [
    { value: "3.5x", label: "Strategic Insight Consulting" },
    { value: "80%", label: "Organic Traffic Increase" },
    { value: "60%", label: "Engagement Boost" },
  ];

  const testimonials = [
    {
      initials: "AB",
      image: basitImage,
      name: "Abdul Basit",
      role: "CEO, Encova Solutions",
      quote: "Nuzhat is a highly professional and dependable content writer who consistently delivers quality work. She demonstrated excellent research skills, a strong understanding of the UK audience, and the ability to turn ideas into engaging, well-structured content. She was reliable with deadlines, receptive to feedback, and maintained a high standard throughout the project. I would confidently recommend Nuzhat to any business looking for a talented and committed content professional. It was a pleasure working with her.",
    },
    {
      initials: "HA",
      image: huzaifaaImage,
      name: "Huzaifaa Anwar",
      role: "Co-Founder, VERAMOR FRAGRANCE",
      quote: "Very hardworking and responsible resource, she does on time what she commits. Very useful resource. Nuzhat Qureshi would be asset to any team or project requiring top-notch content creation",
    },
    {
      initials: "SAI",
      image: shehnoorImage,
      name: "Shehnoor Ahmed Imran",
      role: "CEO, Shehnoor Marketing Agency",
      quote: "I am happy to write a recommendation for Nuzhat, who is a senior Content Writer at Makkaan. Nuzhat consistently demonstrated exceptional expertise in her work, as well as a strong commitment to delivering high-quality results. I highly recommend Nuzhat Qureshi as a Content Writer, Script Writer, and Content Creator and would not hesitate to work with her again in the future. She is a talented and dedicated professional who would be an asset to any team or project.",
    },
    {
      initials: "TA",
      image: tanzeelImage,
      name: "Tanzeel Ahmed",
      role: "Instructional Designer, Zones LLC",
      quote: "I'm happy to recommend Nuzhat as a content writer. Their ability to craft engaging and informative content is truly impressive. Their attention to detail, creativity, and dedication to delivering high-quality work make them an invaluable asset to any team. Nuzhat consistently meets deadlines and has a knack for understanding and meeting the needs of the target audience. It's been a pleasure working alongside, and I have no doubt they will continue to excel in their writing career.",
    },
    {
      initials: "MKA",
      image: mianKashifImage,
      name: "Mian Kashif Ahmed",
      role: "Assistant Director, 7th Sky Entertainment",
      quote: "Nuzhat Qureshi is 'Ridiculously efficient' and a pleasure to work with. She has a deep understanding of target audiences and a natural talent for creating compelling content that stands out from the competition. Her keen eye for strategy has been instrumental in achieving our marketing goals. I heartily recommend her for any content development role.",
    },
    {
      initials: "AR",
      image: aliRazaImage,
      name: "Ali Raza",
      role: "Organic Marketing Expert, Gulf Digital",
      quote: "I wholeheartedly recommend Nuzhat as a creative content writer and scriptwriter. Her ability to craft engaging blog articles, social media posts, and website copy consistently exceeds expectations. As a scriptwriter, she translates complex ideas into compelling narratives with skill and insight. Her passion, collaborative nature, and dedication make her an invaluable asset to any team or project.",
    },
    {
      initials: "NA",
      image: noumanAhmedImage,
      name: "Nouman Ahmed",
      role: "Senior Video Editor, The Digital UK",
      quote: "I strongly endorse Nuzhat Qureshi. Her dedication to storytelling, paired with her diligent work ethic, renders her an invaluable addition to any team or project. I am confident that Nuzhat Qureshi will consistently deliver exceptional results and continue to elevate the field of content and scriptwriting with her contributions.",
    },
    {
      initials: "HBA",
      image: hadiaImage,
      name: "Hadia Binte Aadil",
      role: "Project Manager, WellStat",
      quote: "I must say, working with Nuzhat Qureshi is an absolute delight! Her work ethic and project deliveries are nothing short of exceptional. I can honestly say that I have never had a dull moment while working with her. Not only is she an expert writer who can elevate your drafts to a professional level, but she is also a brilliant scriptwriter for your next YouTube videos or reels.",
    },
    {
      initials: "LH",
      image: laibaImage,
      name: "Laiba Humayun",
      role: "Content Writer, Sunrise Solicitors",
      quote: "I am delighted to recommend Nuzhat Qureshi, a talented content writer, scriptwriter, and podcast series writer. Her creativity, attention to detail, and ability to craft compelling narratives truly set her apart. Her storytelling skills and thorough research result in engaging content that resonates with audiences. I have no hesitation in recommending her. She will undoubtedly make a significant impact in the world of content creation."
    },
    {
      initials: "HB",
      image: hajraImage,
      name: "Hajra Bibi",
      role: "Content & Brand Collaborator",
      quote: "Nuzhat brings clarity, consistency, and a strong sense of audience to every content brief. Her work makes brand communication feel sharper, more intentional, and easier to act on.",
    },
    {
      initials: "RFT",
      image: rajaFaizanImage,
      name: "Raja Faizan Tanveer",
      role: "Digital Growth Collaborator",
      quote: "Working with Nuzhat has been smooth and professional. She understands content direction quickly, communicates clearly, and brings a strategy-first approach to every project.",
    },
  ];

  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const visibleTestimonials = [-1, 0, 1].map((offset) => (
    testimonials[(testimonialIndex + offset + testimonials.length) % testimonials.length]
  ));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % testimonials.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  const whyItems = [
    { text: "Data-driven strategies tailored with the brands" },
    { text: "Proven track record across industries" },
    { text: "Storytelling + performance marketing blend" },
    { text: "Experience managing full creative teams" },
    { text: "Focus on ROI, not vanity metrics" },
  ];

  return (
    <>
      <style>{globalStyles}</style>
      <main className="min-h-screen overflow-x-hidden" style={{ background: "#0d0720", color: "#e8e0ff" }}>

        {/* ══════════ HERO ══════════ */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
          <div className="blob1 pointer-events-none absolute rounded-full opacity-30"
            style={{ width: 520, height: 520, background: "#1e1b3a", filter: "blur(100px)", top: "-120px", left: "-160px" }} />
          <div className="blob2 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 380, height: 380, background: "#a855f7", filter: "blur(90px)", top: "100px", right: "-100px" }} />
          <div className="blob3 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 300, height: 300, background: "#7c3aed", filter: "blur(80px)", bottom: "60px", left: "30%" }} />

          <div className="relative z-10 mx-auto max-w-5xl">
            <div className="mb-6 flex justify-center fade-up">
              <Badge>CEO &amp; Founder</Badge>
            </div>

            <h1 className="mb-3 fade-up d1 text-5xl font-semibold leading-tight text-[#e8e0ff] md:text-7xl">
              Nuzhat <span className="text-[#e040fb]">Qureshi</span>
            </h1>

            <p className="mb-8 text-base font-medium fade-up d2" style={{ color: "#e040fb" }}>
              CEO &amp; Founder | Personal Branding | Content Strategy | Copywriting | Digital Marketing | Business Growth
            </p>

            <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed fade-up d3" style={{ color: "#9d8ec0" }}>
              I help CEOs, founders and ambitious brands turn what they know into content that builds authority, attracts opportunities and drives business growth.
            </p>

             <p className="mx-auto mb-6 max-w-2xl text-base leading-relaxed fade-up d3" style={{ color: "#e040fb" }}>
              Trusted by 25+ CEOs, Founders & Brands
            </p>

            <div className="mb-16 flex flex-wrap justify-center gap-4 fade-up d4">
              <Link to="/case-studies" className="btn-primary">View Case Studies &rarr;</Link>
              <Link to="/contact" className="btn-ghost">Book a Consultation</Link>
            </div>

            {/* <p className="mb-6 text-xs fade-up d5" style={{ color: "#9d8ec0" }}>
              Trusted by brands, startups &amp; industry leaders across UAE &amp; Pakistan
            </p> */}

            <div className="fade-up d6 grid grid-cols-1 overflow-hidden border-y border-[#7c3aed]/25 bg-[#1e1b3a]/45 sm:grid-cols-2 md:grid-cols-4">
              {stats.map((s, index) => (
                <div
                  key={s.label}
                  className={`h-full border-[#7c3aed]/35 ${index > 0 ? "sm:border-l md:border-l" : ""} ${
                    index % 2 === 1 ? "sm:border-l md:border-l" : ""
                  } ${index > 0 ? "border-t sm:border-t-0" : ""}`}
                >
                  <AnimatedStat value={s.value} label={s.label} delay={index * 700} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ ABOUT SNIPPET ══════════ */}
        <section className="relative overflow-hidden px-6 py-20" style={{ background: "#1e1b3a" }}>
          <div className="blob2 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 400, height: 400, background: "#7c3aed", filter: "blur(100px)", bottom: 0, right: "-80px" }} />

          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <Motion.div
              initial={{ opacity: 0, x: -90 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center md:justify-start"
            >
              <div
                className="relative aspect-square w-full max-w-[390px] rounded-full p-1"
                style={{ background: "linear-gradient(145deg, #3157ff 0%, #8b3bd1 48%, #e040fb 100%)" }}
              >
                <div className="h-full w-full overflow-hidden rounded-full bg-[#e8e0ff]">
                  <img src={founderImage} alt="Nuzhat Qureshi portrait" className="h-full w-full object-cover" />
                </div>
              </div>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, x: 90 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-center md:text-left"
            >
              <div className="mb-4"><Badge>About Me</Badge></div>
              <p className="mb-4 text-sm font-semibold text-[#e8e0ff]">
                A JOURNEY FROM AUTHOR TO BRAND BUILDER
              </p>
              <h2 className="mb-5 text-4xl font-black leading-tight text-[#8b3bd1] md:text-5xl">
                Hi, I&apos;m Nuzhat Qureshi
              </h2>
              {[
                "A Dubai-based Digital Content Marketer and Personal Brand Manager.",
                "My journey started when I became a published author. More than 8 years ago, my first Urdu book was published. What began as a passion for writing soon opened a completely different world for me - content, brands, audiences, and eventually, marketing.",
                "I started from Pakistan, but my work didn't stay there.",
              ].map((p, i) => (
                <p key={i} className="mb-3 text-sm leading-relaxed" style={{ color: "#9d8ec0" }}>{p}</p>
              ))}
              <div className="mt-8">
                <Link to="/about" className="btn-ghost">Learn More About Me &rarr;</Link>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ══════════ SERVICES ══════════ */}
        <section className="relative overflow-hidden py-20 px-6" style={{ background: "#0d0720" }}>
          <div className="blob1 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 450, height: 450, background: "#1e1b3a", filter: "blur(100px)", top: 0, left: "-120px" }} />

          <div className="relative z-10 mx-auto max-w-6xl">
            <Reveal className="text-center mb-14">
              <div className="flex justify-center mb-4"><Badge>What We Do</Badge></div>
              <h2 className="mb-3 text-2xl font-semibold text-[#e8e0ff] md:text-3xl">
                Services that drive growth
              </h2>
              <p className="text-sm" style={{ color: "#9d8ec0" }}>
                A complete content + performance stack from strategy to scale.
              </p>
            </Reveal>

            <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, index) => <ServiceCard key={s.title} {...s} index={index} />)}
            </div>

            <div className="flex justify-center">
              <Link to="/services" className="btn-ghost">View All Services &rarr;</Link>
            </div>
          </div>
        </section>

        {/* ══════════ RESULTS ══════════ */}
        <section className="relative py-20 px-6" style={{ background: "#1e1b3a" }}>
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center mb-14">
              <div className="flex justify-center mb-4"><Badge>Case Studies</Badge></div>
              <h2 className="text-2xl font-semibold text-[#e8e0ff] md:text-3xl">
                Real Results. <span className="text-[#e040fb]">Real Impact.</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {results.map((r) => (
                <MotionCard key={r.label} delay={results.indexOf(r) * 0.08} className="stat-card flex min-h-[320px] flex-col items-center justify-center rounded-2xl px-8 py-10 text-center"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(124,58,237,.15)" }}>
                  <div
                    className="mb-8 flex h-36 w-36 items-center justify-center rounded-full md:h-40 md:w-40"
                    style={{ background: "linear-gradient(145deg, #7c3aed 8%, #8b3bd1 48%, #e040fb 100%)" }}
                  >
                    <p
                      className="playfair text-5xl font-black italic leading-none text-white md:text-6xl"
                      style={{ textShadow: "0 4px 18px rgba(13,7,32,.45)" }}
                    >
                      {r.value}
                    </p>
                  </div>
                  <p className="max-w-[190px] text-xl font-semibold uppercase leading-[1.05] tracking-wide text-[#7c8cff] md:text-2xl">
                    {r.label}
                  </p>
                </MotionCard>
              ))}
            </div>
            <div className="flex justify-center mt-10">
              <Link to="/case-studies" className="btn-primary">View Case Studies &rarr;</Link>
            </div>
          </div>
        </section>

        {/* ══════════ TESTIMONIALS ══════════ */}
        <section className="relative overflow-hidden py-20 px-6" style={{ background: "#0d0720" }}>
          <div className="blob3 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 400, height: 400, background: "#7c3aed", filter: "blur(90px)", bottom: 80, right: "-80px" }} />

          <div className="relative z-10 mx-auto max-w-6xl">
            <Reveal className="mb-12 text-center">
              <div className="mb-4 flex justify-center"><Badge>Authority</Badge></div>
              <h2 className="text-2xl font-semibold text-[#e8e0ff] md:text-3xl">Why choose me</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-6">
              {whyItems.map((w, index) => (
                <MotionCard key={w.text} delay={index * 0.06} className={`why-item relative pt-6 lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""}`}>
                  <div
                    className="why-icon absolute left-1/2 top-0 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center"
                  >
                    <WhyIcon text={w.text} />
                  </div>
                  <div
                    className="why-card flex min-h-[96px] items-center justify-center rounded-xl px-6 pb-5 pt-10 text-center"
                    style={{ background: "rgba(255,255,255,.035)", border: "1px solid rgba(124,58,237,.1)" }}
                  >
                    <p className="text-xs font-semibold uppercase leading-relaxed tracking-wide text-[#e8e0ff]">
                      {w.text}
                    </p>
                  </div>
                </MotionCard>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-20 px-6" style={{ background: "#0d0720" }}>
          <div className="blob2 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 380, height: 380, background: "#a855f7", filter: "blur(90px)", top: "-80px", right: "-120px" }} />

          <div className="relative z-10 mx-auto max-w-6xl">
            <Reveal className="relative mb-14 text-center">
              <h2 className="mx-auto max-w-xl text-3xl font-medium leading-tight text-[#e8e0ff] md:text-4xl">
                Testimonials That<br />
                Speak to <span className="text-[#7c3aed]">My Results</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm" style={{ color: "#9d8ec0" }}>
                A few words from brands and founders who have worked through the strategy with me.
              </p>
            </Reveal>

            <div className="mx-auto max-w-6xl overflow-visible py-5">
              <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3 md:gap-7">
                {visibleTestimonials.map((testimonial, index) => (
                  <div key={`${testimonial.name}-${testimonialIndex}-${index}`} className={index === 1 ? "" : "hidden md:block"}>
                    <TestimonialCard {...testimonial} featured={index === 1} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ WHY ME ══════════ */}
        <ScaleCta />

      </main>
    </>
  );
}
