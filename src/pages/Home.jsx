import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import nuzhatimage from "../assets/portfolio/nuzhatHeroImage.jpeg";
// import founderImage from "../assets/portfolio/founder-portrait.jpeg";
// import profileImage from "../assets/portfolio/profile.png";
import heroImage from "../assets/portfolio/heroimage.jpeg";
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
import { motion as Motion, useInView } from "framer-motion";
import { MotionCard, Reveal } from "../components/MotionPrimitives";
import SectionBadge from "../components/SectionBadge";
// import basitImage from "../assets/testimonials/basit.jpg";
import basitImage from "../assets/testimonials/abdulbasit.jpeg";

import Quote1 from "../assets/icons/quote1.svg";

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
    box-shadow: 0 14px 40px rgba(13,7,32,.2);
    transition: border-color .3s, background .3s, box-shadow .3s, transform .3s;
  }
  .card-hover:hover {
    border-color: rgba(168,85,247,.62) !important;
    background: linear-gradient(180deg, rgba(53,20,75,.94), rgba(70,15,76,.9)) !important;
    box-shadow: 0 20px 58px rgba(124,58,237,.24);
    transform: translateY(-4px);
  }
  .service-image {
    transition: transform .8s cubic-bezier(.22,1,.36,1), filter .8s cubic-bezier(.22,1,.36,1);
  }
  .card-hover:hover .service-image {
    transform: scale(1.06);
    filter: saturate(1.08) contrast(1.03);
  }

  .btn-primary {
    background: linear-gradient(107.82deg, rgba(82, 11, 248, 0.7) 33.92%, rgba(255, 46, 159, 0.8) 98.85%);
    color: #e8e0ff;
    // border: 1px solid transparent;
    // border-radius: 120px;
    // padding: 10px 30px;
    font-family: 'DM Sans', sans-serif;
    // font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    transition: border-color .25s;
  }
  .btn-primary:hover { border-color: rgba(232,224,255,.85); }

  .btn-ghost {
     display: inline-flex;
  align-items: center;
  gap: 8px;
  // padding: 10px 30px;
  border: 1px solid transparent !important;
  border-radius: 100px !important;
  overflow: hidden;
  background:
    linear-gradient(#151024, #151024) padding-box,
    linear-gradient(
      107.82deg,
      rgba(82, 11, 248, 0.7) 33.92%,
      rgba(255, 46, 159, 0.8) 98.85%
    ) border-box;
  color: #e8e0ff;
  font-family: 'DM Sans', sans-serif;
  // font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color .25s, background .25s;
  }
  .btn-ghost:hover { border-color: rgba(224,64,251,.75); }

  // .stat-card { transition: border-color .3s; }
  // .stat-card:hover { border-color: rgba(168,85,247,.55) !important; }

  .why-card, .home-service-card { transition: border-color .3s; }
  .why-card:hover, .home-service-card:hover { border-color: rgba(168,85,247,.55) !important; }

  .why-icon {
    background: linear-gradient(135deg, #7c3aed 0%, #e040fb 100%);
    border: 1px solid rgba(168,85,247,.45);
    border-radius: 50%;
  }

  .why-icon, .home-service-icon {
    transition: background .25s ease, border-color .25s ease, color .25s ease;
  }

  .why-item:hover .why-icon, .home-service-card:hover .home-service-icon {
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

const mobileFull = [2, 3];  

// ── Service Card ──

const ServiceCard = ({ title, desc, path = "/services", index = 0 }) => {
  const number = String(index + 1).padStart(2, "0");

  return (
    <MotionCard className="h-full" delay={index * 0.06}>
      <Link to={path} className="stat-flip block h-full text-left">

        <div className="stat-flip-inner">

          {/* Front */}
         <div className="stat-flip-side flex min-h-[150px] rounded-2xl border border-white/5 bg-[#A855F71A] p-4 px-4 sm:p-[18px]">

  <div className="flex w-full flex-row items-center gap-3 md:flex-col md:items-center">

    {/* Icon */}
    <div className="flex w-14 h-14 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(142.64deg,rgba(108,43,255,0.35)_14.66%,rgba(255,46,159,0.35)_84.23%)] text-[#f8f5ff] [&>svg]:h-5 [&>svg]:w-5">
      <ServiceIcon index={index} />
    </div>

    {/* Title + Description */}
    <div className="min-w-0 flex-1 md:text-center">
      <h3 className="text-base font-bold leading-6 text-white sm:text-lg">
        {title} 
      </h3>

      <p className="mt-2 text-xs leading-5 text-[#c9bdf0] sm:hidden">
        {desc}
      </p>
    </div>

  </div>
</div>

          {/* Back - Desktop only */}
          <div
            className="stat-flip-side stat-flip-back hidden min-h-[150px] flex-col justify-center gap-2 rounded-2xl border border-[#A855F7]/60 p-4 text-left sm:flex sm:p-[18px]"
            style={{
              background:
                "linear-gradient(209.07deg, rgba(108,43,255,0.5) 7.02%, rgba(255,46,159,0.45) 97.21%)",
            }}
          >
            <span className="text-2xl font-black text-white">
              #{number}
            </span>

            <p className="mt-1.5 text-xs leading-5 text-[#c9bdf0] sm:text-sm">
              {desc}
            </p>
          </div>

        </div>
      </Link>
    </MotionCard>
  );
};


const WhyChooseCard = ({ item, index }) => {
  const number = String(index + 1).padStart(2, "0");

  return (
    <MotionCard delay={index * 0.06} className="why-item relative h-full">
      {/* MOBILE / TOUCH: poora content hamesha nazar aata hai */}
      <div
        className="flex h-full min-h-[130px] flex-col gap-2 rounded-[14px] border border-white/5 p-4 text-left [@media(hover:hover)]:hidden"
        style={{ background: item.bg ?? "#FFFFFF1A" }}
      >
       <div
  className={`flex gap-3 ${
    index === 2 || index === 3
      ? "flex-col items-start"
      : "items-center "
  }`}
>
  <div
    className="why-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
    style={{ boxShadow: "0 0 22px rgba(251, 64, 133, 0.35)" }}
  >
    <WhyIcon text={item.text} />
  </div>
          <h3 className="text-[10px] font-bold leading-5 tracking-wide text-white">
            {item.text}
          </h3>
        </div>

        <p className="text-[9px] font-normal leading-5 text-[#c9bdf0]  ">
          {item.description}
        </p>
      </div>

      {/* DESKTOP (mouse hover): flip card */}
      <div className="stat-flip hidden h-full [@media(hover:hover)]:block">
        <div className="stat-flip-inner">
          {/* Front */}
          <div
            className="stat-flip-side flex h-full min-h-[130px] flex-col justify-center gap-3 rounded-[14px] border border-white/5 p-4"
            style={{ background: item.bg ?? "#FFFFFF1A" }}
          >
            <div className="flex flex-col items-center gap-3">
              <div
                className="why-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                style={{ boxShadow: "0 0 22px rgba(224,64,251,0.35)" }}
              >
                <WhyIcon text={item.text} />
              </div>
              <h3 className="text-center text-base font-bold leading-6 tracking-wide text-white">
                <span>{index + 1}. </span>
                {item.text}
              </h3>
            </div>
          </div>

          {/* Back */}
          <div
            className="stat-flip-side stat-flip-back flex min-h-[130px] flex-col justify-center gap-2 rounded-[14px] border border-[#A855F7]/60 p-4"
            style={{
              background:
                "linear-gradient(209.07deg, rgba(108,43,255,0.5) 7.02%, rgba(255,46,159,0.45) 97.21%), #1a0d36",
            }}
          >
            <span className="text-2xl font-black text-white">#{number}</span>
            <p className="text-sm font-normal leading-5 text-[#c9bdf0]">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </MotionCard>
  );
};

function ServiceIcon({ index }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = [
    <><path d="m14 6 4 4" /><path d="m3 21 3.5-.8L18.5 8.2a2.8 2.8 0 0 0-4-4L2.5 16.2 2 20Z" /></>,
    <><circle cx="6" cy="12" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="18" cy="18" r="2" /><path d="m7.8 11 8.4-4M7.8 13l8.4 4" /></>,
    <><path d="M7 4h10M12 4v16M7 20h10" /></>,
    <><rect x="3" y="6" width="15" height="12" rx="2" /><path d="m18 10 3-2v8l-3-2" /></>,
    <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /><path d="M12 5v2M12 17v2M5 12h2M17 12h2" /></>,
    <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4 4" /></>,
  ];  

  return <svg {...common}>{paths[index % paths.length]}</svg>;
}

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
function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5 12H19M12 19L19 12L12 5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="white"/>
</svg>
  );
}

function AnimatedStat({ value, label, delay = 0 }) {
  const numericValue = Number.parseInt(value, 10) || 0;
  const suffix = value.replace(/^-?\d+/, "");
  const [displayValue, setDisplayValue] = useState(0);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }

    const duration = 1800;
    let rafId = null;
    let startTime = null;

    const tick = (timestamp) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(numericValue * easedProgress));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const timeoutId = window.setTimeout(() => {
      setDisplayValue(0);
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [numericValue, delay, prefersReducedMotion]);

  return (
    <div className="flex min-h-[88px] items-center justify-center gap-2 px-4 py-2 text-left sm:min-h-[98px] sm:text-center">
      <span className="mb-2">
        <svg width="26" height="27" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6L9 17L4 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#7B0043"/>
      </svg>  
      </span>
      <span className="text-sm sm:text-2xl font-black leading-none tracking-tight text-[#e8e0ff] mb-2">
        {prefersReducedMotion ? numericValue : displayValue}{suffix}
      </span>
      <span className="max-w-[220px]  sm:text-[16px] text-xs font-semibold leading-snug text-[#e8e0ff] mb-2">
        {label}
      </span>
    </div>
  );
}

function AnimatedResultValue({ value, delay = 0 }) {
  const numericText = value.match(/^-?\d+(?:\.\d+)?/)?.[0] || "0";
  const numericValue = Number.parseFloat(numericText);
  const suffix = value.slice(numericText.length);
  const decimalPlaces = numericText.includes(".") ? numericText.split(".")[1].length : 0;
  const [displayValue, setDisplayValue] = useState(0);
  const valueRef = useRef(null);
  const isInView = useInView(valueRef, { once: true, amount: 0.5 });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      return undefined;
    }

    const duration = 2800;
    let rafId = null;
    let startTime = null;

    const tick = (timestamp) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(numericValue * easedProgress);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const timeoutId = window.setTimeout(() => {
      setDisplayValue(0);
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [delay, isInView, numericValue, prefersReducedMotion]);

  const formattedValue = prefersReducedMotion
    ? numericText
    : displayValue.toFixed(decimalPlaces);

  return (
    <span ref={valueRef}>
      {formattedValue}
      {suffix}
    </span>
  );
}

const TestimonialCard = ({ image, initials, name, role, quote, featured = false }) => (
  <article
    className={`relative overflow-hidden border-2 border-gray-600 rounded-2xl px-5 py-5 transition-all duration-500 md:origin-center   ${
      featured
        ? "z-20 min-h-[196px] scale-100 opacity-100 md:px-6 md:py-6"
        : "z-10 min-h-[196px] scale-95 md:scale-95"
    }`}
    style={{
      background: "#281F3B",
      // border: "1px solid rgba(232,224,255,0.22)",
      boxShadow: featured ? "0 18px 42px rgba(0,0,0,0.22)" : "none",
    }}
  >
    <span className="absolute right-6 top-3 flex  text-[#423C63]">
  <img src={Quote1} alt="Quote1" className="h-12 w-12 sm:w-14 sm:h-14" />
  {/* <img src={Vector} alt="Vector" className="h-10 w-10" /> */}
</span>
    <div className="relative z-10 mb-4 flex items-center gap-3">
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
        <h3 className="text-sm  font-bold leading-tight text-[#e8e0ff]">{name}</h3>
        <p className="text-xs leading-tight text-[#e8e0ff]/80">{role}</p>
      </div>
    </div>
    <div className="relative z-10 mb-3 flex items-center gap-0.5 text-base leading-none text-[#7c3aed]">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>★</span>
      ))}
      <span className="ml-2 text-xs font-bold text-[#6C2BFF]">5.0</span>
    </div>
    <p className="relative z-10 line-clamp-3 text-[13px] leading-[1.45] text-[#F9FAFB]">
      {quote}
    </p>
  </article>
);

export default function Home() {
  const stats = [
    { value: "5+", label: "Years of Experience" },
    { value: "900+", label: "Scripts Created" },
    { value: "3.5x", label: "Brand Growth Delivered" },
    { value: "80%", label: "Organic Traffic Growth" },
  ];

  const services = [
    { title: "Content Strategy ", path: "/content-strategy", desc: "Data-driven content systems that align with your brand goals.", image: galleryBrandSprint },
    { title: "Social Media Growth ", path: "/social-media-management", desc: "End-to-end social presence planning, creation, engagement..", image: gallerySocialMedia },
    { title: "Copywriting", path: "/copywriting", desc: "High-converting copy for websites, ads, landing and social media that drives action. ", image: galleryContentScripts },
    { title: "Script writing", path: "/scriptwriting", desc: "Scripts and concepts engineered for retention and conversion.", image: galleryScriptwriting },
    { title: "Paid Advertising", path: "/paid-advertising", desc: "Meta, Google, and TikTok campaigns built for measurable ROI.", image: galleryAdCreative },
    { title: "SEO Content", path: "/seo-content", desc: "Search-optimized content that ranks, attracts, and converts.", image: gallerySeo },
  ];

  const results = [
    { value: "3.5x", label: "Strategic Insight Consulting", description: "Improved data-driven decision making" },
    { value: "80%", label: "Organic Traffic Increase" , description: "From 10k to 18k monthly visitors" },
    { value: "60%", label: "Engagement Boost", description: "From 1.2k to 2.0k monthly interactions" },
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

  // const [testimonialIndex, setTestimonialIndex] = useState(0);
  // const visibleTestimonials = [-1, 0, 1].map((offset) => (
  //   testimonials[(testimonialIndex + offset + testimonials.length) % testimonials.length]
  // ));

  // useEffect(() => {
  //   const timer = window.setInterval(() => {
  //     setTestimonialIndex((current) => (current + 1) % testimonials.length);
  //   }, 4000);

  //   return () => window.clearInterval(timer);
  // }, [testimonials.length]);

const marqueeItems = [...testimonials, ...testimonials];

const marqueeStyles = `
  @keyframes testimonialMarquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  .testimonial-track {
    animation: testimonialMarquee linear infinite;
    will-change: transform;
  }
  .testimonial-marquee:hover .testimonial-track {
    animation-play-state: paused;
  }
  @media (prefers-reduced-motion: reduce) {
    .testimonial-track { animation: none; }
  }
`;

 const whyItems = [
  {
    text: "Data-driven strategies",
    description:
      "Architecting roadmaps backed by granular market data, behavioral analytics, and validated user signals.",
       bg: "#6C2BFF1A",
  },
  {
    text: "Experience managing full creative teams",
    description:
      "Leading writers, designers, and video editors as one team, so every campaign ships on time and on brand.",
  },
  {
    text: "Focus on ROI, not vanity metrics",
    description:
      "Relentless focus on core bottom-line growth, lifetime customer value, and conversion velocity.",
  },
  {
    text: "Predictive analytics & testing",
    description:
      "Rigorous multivariant experiments and forecasting models that de-risk major strategic rollouts.",
       bg: "#6C2BFF1A",
  },
  {
    text: "Proven track record across industries",
    description:
      "Decade of delivering transformative digital products from seed-stage disrupters to enterprise leaders.",
       bg: "#6C2BFF1A",
  },
  {
    text: "Speed without technical debt",
    description:
      "Rapid execution frameworks that compress go-to-market timelines while preserving architectural integrity.",
  },
];
// Put this above your component (full class names so Tailwind doesn't purge them)
// Rows: 7/5, 5/7, 7/5
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

  return (
    <>
      <style>{globalStyles}</style>
      <main className="min-h-screen overflow-x-hidden" style={{ background: "#140730", color: "#e8e0ff" }}>

        {/* ══════════ HERO ══════════ */}
    <section
  className="relative overflow-hidden px-6  pb-16 pt-[120px] sm:px-6 sm:pb-20 sm:pt-[110px] lg:px-12 lg:pt-[136px] xl:px-[120px] "

        >
    <div className="relative z-10 mx-auto w-full max-w-[1199px]  lg:h-[499px]">
      <div className="grid w-full grid-cols-[42%_minmax(0,1fr)] items-center gap-x-5 sm:gap-x-8 lg:h-full lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-[118px]">
        {/* Image: left on mobile, right on desktop */}
       <div className="relative aspect-square w-full overflow-hidden rounded-full shadow-[0px_0px_100px_0px_#FF2E9F4D] lg:col-start-2 lg:row-start-1 lg:h-[460px] lg:w-[460px] lg:mb-4 lg:max-w-none lg:justify-self-start">
      <img
      src={heroImage}
      alt="Nuzhat Qureshi recording a podcast"
      className="absolute inset-0 h-full w-full object-cover object-fit"
    />
</div>

        {/* Text column: "contents" on mobile so each item joins the grid */}
        <div className="contents text-left lg:col-start-1 lg:row-start-1 lg:flex lg:min-w-0 lg:flex-col lg:justify-center">
          <h1 className="fade-up font-black leading-[0.92] tracking-tight text-white text-[clamp(2.5rem,9vw,4rem)] lg:text-[clamp(4rem,8vw,7rem)]">
            Nuzhat
            <br />
            <span className="bg-brand-gradient bg-clip-text text-transparent">Qureshi</span>
          </h1>

          <p className="col-span-2 mt-6 text-[11px] font-semibold text-white sm:text-xs lg:mt-4">
            <span className="mr-2 bg-brand-gradient bg-clip-text text-sm text-transparent">●</span>
            CEO &amp; Founder
            <span className="mx-3 bg-brand-gradient bg-clip-text text-sm text-transparent">●</span>
            Content &amp; Social Media Growth Agency
          </p>

          <p className="col-span-2 mt-4 max-w-[500px] text-base leading-6 text-white/70 lg:text-lg lg:text-white">
            I help brands scale from visibility to revenue through strategic content, storytelling, and through Content marketing.
          </p>

          <div className="col-span-2 mt-8 flex  gap-3 sm:gap-4 lg:mt-12">
            <Link to="/case-studies" className="btn-primary py-2 px-4 sm:px-8 sm:text-lg text-xs whitespace-nowrap rounded-full text-[11px]">
              View case studies <ArrowIcon className="ml-2" />
            </Link>
            <Link to="/contact" className="btn-ghost py-2 px-4 sm:px-8  sm:text-lg text-xs whitespace-nowrap">
              Book a consultation
            </Link>
          </div>
        </div>
      </div>
    </div>
</section>


        <div className="mt-0 grid grid-cols-2 border-[#7c3aed]/25 bg-transparent sm:bg-[#FFFFFF1F] md:grid-cols-4">
          {stats.map((s, index) => (
            <div key={s.label} className={`relative ${index > 0 ? "before:absolute before:left-0 before:top-1/2 before:h-[34px] before:w-[2px] before:-translate-y-1/2 before:bg-brand-gradient" : ""}`}>
              <AnimatedStat value={s.value} label={s.label} delay={index * 700} />
            </div>
          ))}
        </div>

        {/* ══════════ ABOUT SNIPPET ══════════ */}
       <section
  className="relative overflow-hidden px-6 pb-16 pt-8 sm:pb-2 sm:pt-10 xl:px-[118px]"
>
  <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-2 py-10 md:grid-cols-2 md:gap-12 lg:min-h-[660px] lg:grid-cols-[484px_minmax(0,591px)] lg:justify-between lg:gap-x-[125px] lg:py-20 xl:px-0">
    {/* Left: image */}
    <Motion.div
      initial={{ opacity: 0, x: -90 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="flex justify-center md:justify-start"
    >
      <div className="relative aspect-square w-full max-w-[150px] sm:mt-20 md:mt-0 rounded-full bg-brand-gradient  p-[7px] sm:max-w-[320px] md:max-w-[360px] lg:h-[497px] lg:w-[484px] lg:max-w-none lg:aspect-auto ">
        <div className="h-full w-full overflow-hidden rounded-full">
          <img
            src={nuzhatimage}
            alt="Nuzhat Qureshi portrait"
            className=" h-[160px] w-[160px] sm:h-[300px] sm:w-[300px]  md:h-[500px] md:w-[500px] object-cover "
          />
        </div>
      </div>
    </Motion.div>

    {/* Right: text */}
    <Motion.div
      initial={{ opacity: 0, x: 90 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full min-w-0 flex-col text-left lg:min-h-[500px] lg:w-[591px] lg:justify-center lg:gap-[32px]"
    >
      <div>
        <h2 className="mb-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:mb-3 lg:text-[50px]">
          About{" "}
          <span className="bg-brand-gradient bg-clip-text text-transparent">
            Me
          </span>
        </h2>
        <p className="text-base font-medium text-white sm:text-lg">
          Building brands that perform, not just exist
        </p>
      </div>

      <div>
        <h2 className="mb-6 bg-brand-gradient bg-clip-text text-4xl font-bold leading-tight text-transparent sm:text-5xl lg:mb-4 lg:text-[40px]">
          Hi, I’m Nuzhat Qureshi
        </h2>

        {[
          <span
            key="intro"
            className="text-lg font-semibold text-[#B8B8D0] sm:text-xl"
          >
            A Content Strategist and CEO helping businesses transform their
            digital presence into growth engines.
          </span>,
          "From leading marketing teams to executing high-performing campaigns, I specialize in turning ideas into measurable success.",
          "My approach combines creativity with analytics ensuring every piece of content serves a purpose.",
        ].map((p, i) => (
          <p
            key={i}
            className="mb-5 text-sm leading-7 text-[#c3b9d6] sm:text-base sm:leading-8 lg:mb-3"
          >
            {p}
          </p>
        ))}
      </div>

      <div className="mt-8 flex items-center lg:mt-0">
        <Link
          to="/about"
          className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-2 text-base"
        >
          Learn More About Me
          <ArrowIcon />
        </Link>
      </div>
    </Motion.div>
  </div>
</section>

        {/* ══════════ SERVICES ══════════ */}
        <section className="relative overflow-hidden px-7 py-0 pb-6  sm:py-20" >
          <div className="blob1 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 450, height: 450, background: "#1e1b3a", filter: "blur(100px)", top: 0, left: "-120px" }} />

          <div className="relative z-10 mx-auto max-w-6xl ">
            <Reveal className="mb-6 text-left sm:mb-8 sm:text-center">
              <SectionBadge>What We Do</SectionBadge>
              <h2 className="mb-2 text-3xl  leading-tight sm:text-4xl md:text-[48px]  font-extrabold bg-brand-gradient bg-clip-text text-transparent">
                What We Do
              </h2>
              <h3 className="mb-2 mt-4 text-lg font-medium text-white sm:text-xl">
                Services that drive growth
              </h3>
              <p className="text-sm font-semibold sm:text-base" style={{ color: "#B8B8D0" }}>
                A complete content + performance stack from strategy to scale.
              </p>
            </Reveal>



            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, index) => <ServiceCard key={s.title} {...s} index={index} />)}
            </div>

            <div className="mt-6 flex md:justify-center">
              <Link to="/services" className="btn-ghost py-2 px-4 sm:px-8 sm:text-lg font-bold text-xs whitespace-nowrap rounded-full text-[13px]">View All Services &rarr;</Link>
            </div>
          </div>
        </section>

        {/* ══════════ Case Study Section ══════════ */}
        <section className="relative overflow-hidden px-7 py-10 sm:py-18" >
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-10 text-left md:text-center sm:mb-14  ">
              <SectionBadge>Case Studies</SectionBadge>
              <h2 className="mb-2 text-3xl font-black leading-tight text-transparent sm:text-4xl md:text-5xl bg-brand-gradient bg-clip-text text-transparent">
                Case Studies
              </h2>
              <p className="text-[11px] font-semibold text-white sm:text-3xl">Real Results. Real Impact.</p>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:gap-[141px] md:grid-cols-3">
              {results.map((r) => (
               <MotionCard
            key={r.label}
            delay={results.indexOf(r) * 0.08}
            className="stat-card mx-auto flex min-h-[377px] w-full   max-w-[263px] flex-col items-center gap-[10px] rounded-[24px]  p-6 text-center sm:mx-0 sm:min-h-[406px] sm:max-w-none sm:rounded-xl  sm:px-6 sm:py-8 "
            style={{
              background:
                "linear-gradient(209.07deg, rgba(108, 43, 255, 0.2) 7.02%, rgba(255, 46, 159, 0.2) 97.21%)",
            }}
            >
        {/* Number with glowing circle behind it */}
        <div className="relative mb-8 mt-4 flex h-[100px] w-full items-center justify-center ">
          <div
            className="absolute left-1/2 top-1/2 h-[87px] w-[92px] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[#FF2E9FE5 shadow-lg]"
            style={{
              background:
                "linear-gradient(56.38deg, rgba(108, 43, 255, 0.5) 37.39%, rgba(255, 46, 159, 0.3) 80.32%)",
              boxShadow: "0 0 30px 10px rgba(255, 46, 159, 0.3)",
            }}
          />

          <p
            className="playfair relative z-10 bottom-2 text-5xl font-black italic leading-none text-white sm:text-6xl"
            style={{
              textShadow: "0 4px 5px rgba(0, 0, 0, 0.6)",
            }}
          >
            <AnimatedResultValue value={r.value} delay={results.indexOf(r) * 80} />
          </p>
          
        </div>

        {/* Card title */}
        <p className=" mt-8 text-xs font-extrabold uppercase leading-[1.7] tracking-[2px] text-white sm:text-lg">
          {r.label}
        </p>

        {/* Card description */}
        <p className="mt-3  text-base leading-relaxed text-[#a99bbf]">
          {r.description}
        </p>
      </MotionCard>
                    ))}
                  </div>
                  <div className="mt-8 flex justify-left md:justify-center mt-10">
                    <Link to="/case-studies" className="btn-ghost py-2 px-4 sm:px-8 sm:text-lg text-xs whitespace-nowrap rounded-full text-[13px]">View Case Studies &rarr;</Link>
                  </div>
                </div>
              </section>

        <section className="relative overflow-hidden px-7 py-8 sm:py-10">
          <div className="blob3 pointer-events-none absolute rounded-full opacity-20"
            style={{ width: 400, height: 400, background: "#7c3aed", filter: "blur(90px)", bottom: 80, right: "-80px" }} />

          <div className="relative z-10 mx-auto max-w-6xl ">
    
            <Reveal className="mb-6 text-left sm:mb-8 sm:text-center">
              <div className="pt-4">
                <SectionBadge>Why Choose Me</SectionBadge>
              </div>
              <h2 className="mb-2 text-3xl font-black leading-tight bg-brand-gradient bg-clip-text text-transparent text-left sm:text-center sm:text-4xl md:text-6xl">
                Why choose me
              </h2>
              <p className="text-xs text-[#94A3B8] sm:text-base max-w-[600px] mx-auto text-left md:text-center">
                Proven methodologies, cross-disciplinary creative leadership, and high-impact
                execution engineered for sustainable enterprise growth.</p>
            </Reveal>

         
   <div className="grid grid-cols-2 gap-3 lg:grid-cols-12">
  {whyItems.map((w, index) => {
    const full = mobileFull.includes(index);

    return (
      <div
        key={w.text}
        className={`${
          full ? "col-span-2" : "col-span-1"
        } sm:col-span-1 ${spans[index]}`}
      >
        <WhyChooseCard item={w} index={index} />
      </div>
    );
  })}
</div>
          </div>
        </section>


{/* Testimonials section with marquee effect */}
       <section className="relative overflow-hidden py-14 sm:py-24" >
  {/* Header stays inside the constrained container */}
  <div className="relative z-10 mx-auto max-w-6xl px-6 ">
    <Reveal className="relative mb-10 text-center sm:mb-14">
      <SectionBadge>Testimonials</SectionBadge>
      <h2 className="mx-auto max-w-xl text-3xl font-semibold leading-[1.15] text-white sm:text-4xl md:text-[44px]">
        Testimonials That
        <br />
        Speak to{" "}
        <span className="bg-brand-gradient bg-clip-text font-semibold text-transparent">
          My Results
        </span>
      </h2>
      {/* <p className="mx-auto mt-5 max-w-[620px] text-[11px] font-bold leading-[1.55] text-[#F9FAFB] sm:text-sm">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed lobortis orci elementum egestas lobortis.
      </p> */}
    </Reveal>
  </div>

  {/* Full-width row: outside the max-w container, no section padding */}
  {/* <div className="relative z-10 w-full py-3">
    <div className="flex justify-center gap-5 md:gap-3">
      {visibleTestimonials.map((testimonial, index) => (
        <div
          key={`${testimonial.name}-${testimonialIndex}-${index}`}
          className={`w-[88vw] max-w-[620px] shrink-0 md:w-[560px] lg:w-[620px]${
            index === 1 ? "" : "hidden md:block"
          }`}
        >
          <TestimonialCard {...testimonial} featured={index === 1} />
        </div>
      ))}
    </div>
  </div> */}

  <div className="testimonial-marquee relative z-10 w-full overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
  <style>{marqueeStyles}</style>

  <div
    className="testimonial-track flex w-max"
    style={{ animationDuration: `${testimonials.length * 7}s` }}
  >
    {marqueeItems.map((testimonial, index) => (
      <div
        key={`${testimonial.name}-${index}`}
        aria-hidden={index >= testimonials.length}
        className="w-[85vw] max-w-[620px] shrink-0 pr-5 md:w-[560px] md:pr-6 lg:w-[620px]"
      >
        <TestimonialCard {...testimonial} featured={false} />
      </div>
    ))}
  </div>
</div>

</section>

        {/* ══════════ WHY ME ══════════ */}
        <ScaleCta />

      </main>
    </>
  );
}
