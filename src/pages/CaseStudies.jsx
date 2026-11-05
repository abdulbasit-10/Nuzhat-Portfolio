import { useEffect, useRef, useState } from "react";
import { motion as Motion, useInView, useReducedMotion } from "framer-motion";
import ScaleCta from "../components/ScaleCta";
import instagramViewsAnalytics from "../assets/portfolio/instagram-views-analytics.svg";
import instagramFollowersAnalytics from "../assets/portfolio/instagram-followers-analytics.svg";
import instagramViewsMarchAnalytics from "../assets/portfolio/instagram-views-march-analytics.svg";
import instagramFollowersMarchAnalytics from "../assets/portfolio/instagram-followers-march-analytics.svg";
import youtubeOverviewAnalytics from "../assets/portfolio/youtube-overview-analytics.svg";
import youtubeShortsAnalytics from "../assets/portfolio/youtube-shorts-analytics.svg";
import youtubeVideosAnalytics from "../assets/portfolio/youtube-videos-analytics.svg";
import youtubeLiveAnalytics from "../assets/portfolio/youtube-live-analytics.svg";
import youtubePostsAnalytics from "../assets/portfolio/youtube-posts-analytics.svg";
import youtubeAudienceAnalytics from "../assets/portfolio/youtube-audience-analytics.svg";
import youtubeMarchOverviewAnalytics from "../assets/portfolio/youtube-march-overview-analytics.svg";
import youtubeMarchShortsAnalytics from "../assets/portfolio/youtube-march-shorts-analytics.svg";
import youtubeMarchVideosAnalytics from "../assets/portfolio/youtube-march-videos-analytics.svg";
import youtubeMarchPostsAnalytics from "../assets/portfolio/youtube-march-posts-analytics.svg";
import youtubeMarchLiveAnalytics from "../assets/portfolio/youtube-march-live-analytics.svg";
import youtubeMarchAudienceAnalytics from "../assets/portfolio/youtube-march-audience-analytics.svg";
import metaViewsAnalytics from "../assets/portfolio/meta-views-analytics.svg";
import metaAudienceAnalytics from "../assets/portfolio/meta-audience-analytics.svg";
import metaEngagementAnalytics from "../assets/portfolio/meta-engagement-analytics.svg";
import metaBreakdownAnalytics from "../assets/portfolio/meta-breakdown-analytics.svg";
import metaViewsAprilAnalytics from "../assets/portfolio/meta-views-april-analytics.svg";
import metaViewsBreakdownAprilAnalytics from "../assets/portfolio/meta-views-breakdown-april-analytics.svg";
import metaReelsAprilAnalytics from "../assets/portfolio/meta-reels-april-analytics.svg";
import metaEngagementAprilAnalytics from "../assets/portfolio/meta-engagement-april-analytics.svg";
import metaBreakdownAprilAnalytics from "../assets/portfolio/meta-breakdown-april-analytics.svg";
import metaAudienceAprilAnalytics from "../assets/portfolio/meta-audience-april-analytics.svg";
import linkedinMarchEngagementAudience from "../assets/portfolio/linkedin-march-engagement-audience.svg";
import linkedinMarchFollowers from "../assets/portfolio/linkedin-march-followers.svg";
import linkedinMarchDemographics from "../assets/portfolio/linkedin-march-demographics.svg";
import linkedinAprilImpressions from "../assets/portfolio/linkedin-april-impressions.svg";
import linkedinAprilEngagement from "../assets/portfolio/linkedin-april-engagement.svg";
import linkedinAprilSocialEngagement from "../assets/portfolio/linkedin-april-social-engagement.svg";
import linkedinAprilFollowers from "../assets/portfolio/linkedin-april-followers.svg";
import linkedinAprilDemographics from "../assets/portfolio/linkedin-april-demographics.svg";
import tiktokMarchOverviewAnalytics from "../assets/portfolio/tiktok-march-overview-analytics.svg";
import tiktokMarchFollowersAnalytics from "../assets/portfolio/tiktok-march-followers-analytics.svg";
import tiktokAprilOverviewAnalytics from "../assets/portfolio/tiktok-april-overview-analytics.svg";
import tiktokAprilFollowersAnalytics from "../assets/portfolio/tiktok-april-followers-analytics.svg";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; font-family: 'DM Sans', sans-serif; background: #0d0720; }

  .playfair { font-family: 'Playfair Display', serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(26px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes blobFloat {
    0%,100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(10px,-12px) scale(1.06); }
  }
  @keyframes blobFloat2 {
    0%,100% { transform: translate(0,0) scale(1); }
    50% { transform: translate(-10px,10px) scale(1.05); }
  }

  .fade-up { animation: fadeUp 0.7s ease both; }
  .d1 { animation-delay: 0.1s; }
  .d2 { animation-delay: 0.22s; }
  .blob1 { animation: blobFloat 9s ease-in-out infinite; }
  .blob2 { animation: blobFloat2 13s ease-in-out infinite; }
  .blob3 { animation: blobFloat 11s ease-in-out infinite reverse; }

  .case-card { transition: border-color .3s, box-shadow .3s, transform .3s; }
  .case-card:hover {
    border-color: rgba(168,85,247,.55) !important;
    box-shadow: 0 22px 70px rgba(124,58,237,.2);
    transform: translateY(-5px);
  }
  .stat-pill { transition: border-color .25s, background .25s; }
  .stat-pill:hover {
    border-color: rgba(168,85,247,.6) !important;
    background: rgba(168,85,247,.18) !important;
  }
  .img-frame {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
  }
  .img-frame::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(13,7,32,.34) 0%, transparent 60%);
    pointer-events: none;
  }
  .img-tag {
    position: absolute;
    top: 14px;
    left: 14px;
    z-index: 10;
    background: rgba(13,7,32,.76);
    border: 1px solid rgba(124,58,237,.3);
    color: #a855f7;
    font-size: 11px;
    font-weight: 500;
    padding: 4px 12px;
    border-radius: 100px;
    backdrop-filter: blur(8px);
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
`;

function Badge({ children }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest"
      style={{
        background: "rgba(168,85,247,.10)",
        border: "1px solid rgba(168,85,247,.35)",
        color: "#a855f7",
        letterSpacing: "0.12em",
      }}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
      {children}
    </span>
  );
}

const caseStudies = [
  {
    tag: "Instagram Growth",
    category: "INSTAGRAM INSIGHTS - MARCH & APRIL",
    title: "65K+ Views Across March and April",
    problem:
      "The account needed stronger visibility across two months, better reach beyond existing followers, and a clearer read on follower growth from Instagram content.",
    strategy:
      "Compared March and April Instagram insights across views, accounts reached, follower split, and monthly growth to identify which content direction created the strongest reach.",
    execution:
      "Tracked views, accounts reached, follower activity, follows, and unfollows, then used March's reach spike and April's follower growth to guide the next content cycle.",
    stats: [
      { icon: "+", text: "40,698 March views" },
      { icon: "+", text: "24,643 April views" },
      { icon: "+", text: "922 April followers" },
    ],
    imgGradient: "linear-gradient(135deg,#0d0720 0%,#1e1b3a 50%,#0d0720 100%)",
    images: [instagramViewsMarchAnalytics, instagramFollowersMarchAnalytics, instagramViewsAnalytics, instagramFollowersAnalytics],
    fillImage: true,
    reverse: false,
  },
  {
    tag: "YouTube Analytics",
    category: "YOUTUBE CHANNEL - MARCH & APRIL CONTENT PERFORMANCE",
    title: "51K+ Views Across March and April",
    problem:
      "The channel needed clearer visibility into which content formats were creating views, watch time, subscriber growth, and repeat audience momentum across two reporting months.",
    strategy:
      "Compared March and April YouTube Studio analytics across overview, shorts, videos, live, posts, and audience tabs to identify the strongest formats and traffic spikes.",
    execution:
      "Tracked month-by-month views, watch time, subscribers, format-level performance, and audience movement, then used those insights to guide the next publishing plan.",
    stats: [
      { icon: "+", text: "44,186 March views" },
      { icon: "+", text: "6,979 April views" },
      { icon: "+", text: "+181 March subscribers" },
    ],
    imgGradient: "linear-gradient(135deg,#0d0720 0%,#1e1b3a 50%,#1e1b3a 100%)",
    images: [
      youtubeMarchOverviewAnalytics,
      youtubeMarchShortsAnalytics,
      youtubeMarchVideosAnalytics,
      youtubeMarchPostsAnalytics,
      youtubeMarchLiveAnalytics,
      youtubeMarchAudienceAnalytics,
      youtubeOverviewAnalytics,
      youtubeShortsAnalytics,
      youtubeVideosAnalytics,
      youtubeLiveAnalytics,
      youtubePostsAnalytics,
      youtubeAudienceAnalytics,
    ],
    fillImage: true,
    reverse: true,
  },
  {
    tag: "Meta Analytics",
    category: "FACEBOOK / META PAGE - MARCH & APRIL",
    title: "22,389 Views and 2,431 Engagements",
    problem:
      "The page needed stronger month-over-month visibility, follower growth, and a clearer view of what formats were driving reach and engagement.",
    strategy:
      "Analyzed Meta performance across March and April, comparing views, reels, audience growth, engagement, and content-type breakdown.",
    execution:
      "Tracked reporting across views, reels, audience, and engagement tabs, then used follower vs non-follower behavior and interaction mix to shape the next content cycle.",
    stats: [
      { icon: "+", text: "22,389 views" },
      { icon: "+", text: "2,431 engagements" },
      { icon: "+", text: "3,085 total followers" },
    ],
    imgGradient: "linear-gradient(135deg,#0d0720 0%,#7c3aed 50%,#1e1b3a 100%)",
    images: [
      metaViewsAnalytics,
      metaAudienceAnalytics,
      metaEngagementAnalytics,
      metaBreakdownAnalytics,
      metaViewsAprilAnalytics,
      metaViewsBreakdownAprilAnalytics,
      metaReelsAprilAnalytics,
      metaEngagementAprilAnalytics,
      metaBreakdownAprilAnalytics,
      metaAudienceAprilAnalytics,
    ],
    fillImage: true,
    reverse: false,
  },
  {
    tag: "LinkedIn Analytics",
    category: "LINKEDIN PAGE - MARCH & APRIL",
    title: "12,915 Impressions and 917 Engagements",
    problem:
      "The LinkedIn page needed a clearer view of post performance, audience growth, and which professional segments were engaging across March and April.",
    strategy:
      "Reviewed LinkedIn analytics across posts, audience, social engagement, follower growth, and demographics to understand what content was attracting the right audience.",
    execution:
      "Tracked March audience growth and April post performance, then used impressions, engagement spikes, reactions, comments, and follower demographics to guide the next content plan.",
    stats: [
      { icon: "+", text: "12,915 impressions" },
      { icon: "+", text: "917 engagements" },
      { icon: "+", text: "2,793 followers" },
    ],
    imgGradient: "linear-gradient(135deg,#1e1b3a 0%,#7c3aed 50%,#1e1b3a 100%)",
    images: [
      linkedinMarchEngagementAudience,
      linkedinMarchFollowers,
      linkedinMarchDemographics,
      linkedinAprilImpressions,
      linkedinAprilEngagement,
      linkedinAprilSocialEngagement,
      linkedinAprilFollowers,
      linkedinAprilDemographics,
    ],
    fillImage: true,
    reverse: true,
  },
  {
    tag: "TikTok Analytics",
    category: "TIKTOK ACCOUNT - MARCH & APRIL",
    title: "19K Video Views and Follower Growth",
    problem:
      "The TikTok account needed a clearer two-month view of video views, profile visits, engagement, and follower movement so content decisions could be based on real performance.",
    strategy:
      "Compared March and April TikTok analytics across overview and follower tabs, focusing on views, likes, comments, shares, profile visits, and net follower growth.",
    execution:
      "Tracked spikes across both months, reviewed engagement quality from likes, comments, and shares, and used follower growth patterns to guide the next short-form content cycle.",
    stats: [
      { icon: "+", text: "12K April video views" },
      { icon: "+", text: "7K March video views" },
      { icon: "+", text: "131 total followers" },
    ],
    imgGradient: "linear-gradient(135deg,#0d0720 0%,#1e1b3a 48%,#7c3aed 100%)",
    images: [
      tiktokMarchOverviewAnalytics,
      tiktokMarchFollowersAnalytics,
      tiktokAprilOverviewAnalytics,
      tiktokAprilFollowersAnalytics,
    ],
    fillImage: true,
    reverse: false,
  },
];

function AnimatedStatValue({ value, delay = 0 }) {
  const valueRef = useRef(null);
  const isInView = useInView(valueRef, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const match = value.match(/^([+-]?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  const prefix = match?.[1] || "";
  const numericText = match?.[2] || "0";
  const suffix = match?.[3] || "";
  const numericValue = Number.parseFloat(numericText.replaceAll(",", ""));
  const decimalPlaces = numericText.includes(".") ? numericText.split(".")[1].length : 0;
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (reduceMotion || !isInView) {
      return undefined;
    }

    const duration = 1800;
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
  }, [delay, isInView, numericValue, reduceMotion]);

  const formattedValue = reduceMotion
    ? numericText
    : displayValue.toLocaleString("en-US", {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      });

  return (
    <span ref={valueRef}>
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
}

function CaseCard({ study, index }) {
  const { tag, category, title, problem, strategy, execution, stats, image, images, wide } = study;
  const [activeImage, setActiveImage] = useState(0);
  const displayImages = images || (image ? [image] : []);
  const selectedImage = displayImages[activeImage % Math.max(displayImages.length, 1)];
  const hasCarousel = displayImages.length > 1;

  const showPreviousImage = () => {
    setActiveImage((current) => (current === 0 ? displayImages.length - 1 : current - 1));
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % displayImages.length);
  };

  const splitStat = (text) => {
    const [value, ...label] = text.split(" ");
    return { value, label: label.join(" ") };
  };

  const details = [
    { n: 1, heading: "Problem", text: problem },
    { n: 2, heading: "Strategy", text: strategy },
    { n: 3, heading: "Execution", text: execution },
  ];

  return (
    <Motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, delay: Math.min(index * 0.08, 0.26), ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-[#6C2BFF1A] overflow-hidden rounded-3xl py-6 px-10 sm:px-12 "
      // style={{ background: "linear-gradient(180deg, #2a1260 0%, #1d0c45 100%)" }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-6 ">
        <div>
          <p className="flex items-center gap-2 text-[8px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#a855f7]">
            <span className="h-px w-3 bg-[#a855f7]" />
            {category}
          </p>
          <h2 className="mt-3 font-[Poppins,sans-serif] text-[12px] sm:text-xl font-semibold text-white sm:text-2xl">
            {title}
          </h2>
        </div>
        <span className="font-[Poppins,sans-serif]  text-[12px] sm:text-lg md:text-3xl font-medium text-[#FFFFFF80]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Body */}
      <div
        className={`mt-8 grid grid-cols-1 items-start gap-10  ${
          wide
            ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-x-12"
            : "lg:grid-cols-[390px_1fr] lg:gap-x-16"
        }`}
      >
        {/* Image frame */}
        <div className={`relative mx-auto w-full ${wide ? "" : "max-w-[420px]"}`}>
          <div className="rounded-[2rem] bg-[#342358] p-5">
            <span className="mb-4 inline-block rounded-full bg-[#FFFFFF33] border border-[#A855F780] px-3 py-1 text-[10px] font-medium text-[#A855F7E5]">
              {tag}
            </span>

            <div className="overflow-hidden rounded-2xl bg-[#1a1a1a]">
              {selectedImage && (
                <img
                  src={selectedImage}
                  alt={`${title} ${activeImage + 1}`}
                  className="block h-auto w-full"
                />
              )}
            </div>
          </div>

          {hasCarousel && (
            <>
              <button
                type="button"
                onClick={showPreviousImage}
                aria-label="Previous case study image"
                className="absolute -left-1 top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer"
              >
                {/* <ArrowLeftIcon /> */}
                <svg width="27" height="27" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.25 7.75L7.75 12.25L12.25 16.75M7.75 12.25H16.75M1 12.25C1 18.4632 6.0368 23.5 12.25 23.5C18.4632 23.5 23.5 18.4632 23.5 12.25C23.5 6.0368 18.4632 1 12.25 1C6.0368 1 1 6.0368 1 12.25Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#A855F7" stroke-opacity="0.7"/>
              </svg>
              </button>
              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next case study image"
                className="absolute -right-1 top-1/2  -translate-y-1/2 translate-x-1/2 cursor-pointer"
              >
                {/* <ArrowRightIcon /> */}
                {/* <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.25 7.75L7.75 12.25L12.25 16.75M7.75 12.25H16.75M1 12.25C1 18.4632 6.0368 23.5 12.25 23.5C18.4632 23.5 23.5 18.4632 23.5 12.25C23.5 6.0368 18.4632 1 12.25 1C6.0368 1 1 6.0368 1 12.25Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#A855F7" stroke-opacity="0.7"/>
              </svg> */}
              <svg width="27" height="27" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.25 7.75L16.75 12.25L12.25 16.75M16.75 12.25H7.75M23.5 12.25C23.5 18.4632 18.4632 23.5 12.25 23.5C6.0368 23.5 1 18.4632 1 12.25C1 6.0368 6.0368 1 12.25 1C18.4632 1 23.5 6.0368 23.5 12.25Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#A855F7" stroke-opacity="0.7"/>
              </svg>
              </button>
            </>
          )}
        </div>

        {/* Right column */}
        <div className={wide ? "lg:pt-6" : "lg:pt-14"}>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 border-y border-white/30 py-6">
            {stats.map((stat, statIndex) => {
              const { value, label } = splitStat(stat.text);
              return (
                <div key={stat.text}>
                  <p className="font-[Poppins,sans-serif] text-[12px] sm:text-lg md:text-xl font-semibold  bg-gradient-to-b from-[#FF2E9F] to-[#6C2BFF] bg-clip-text text-transparent sm:text-2xl">
                    <AnimatedStatValue value={value} delay={statIndex * 80} />
                  </p>
                  <p className="mt-1 text-[11px] capitalize text-[#FFFFFFB2] sm:text-xs">{label}</p>
                </div>
              );
            })}
          </div>

          {/* Problem / Strategy / Execution */}
          <div className="mt-12 space-y-7">
            {details.map((item) => (
              <div key={item.heading}>
                <h3 className="font-[Poppins,sans-serif] text-[12px] md:text-lg font-semibold text-white">
                  {item.n}. {item.heading}
                </h3>
                <p className="mt-2 max-w-md text-[11px] font-medium sm:text-[14px] leading-relaxed text-[#FFFFFF99]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Motion.article>
  );
}

function ArrowLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M15 18 9 12l6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CaseStudiesPagination({ currentPage, totalPages, onPageChange, onPrevious, onNext }) {
  if (totalPages <= 1) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrevious = () => {
    onPrevious();
    scrollToTop();
  };

  const handlePageChange = (page) => {
    onPageChange(page);
    scrollToTop();
  };

  const handleNext = () => {
    onNext();
    scrollToTop();
  };

  return (
    <nav className="flex items-center justify-center  gap-8 mt-20" aria-label="Case studies pagination ">
      <button
        type="button"
        onClick={handlePrevious}
        disabled={currentPage === 0}
        aria-label="Previous case studies page"
        className="flex w-6 h-6 md:h-8 md:w-8 cursor-pointer items-center justify-center rounded-full border border-[#A855F7 ] text-[#8b3dff] transition-colors hover:bg-[#8b3dff] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowLeftIcon />
      </button>

      <div className="flex items-center gap-8 " aria-live="polite">
        {Array.from({ length: totalPages }, (_, page) => (
          <button
            key={page}
            type="button"
            onClick={() => handlePageChange(page)}
            aria-label={`Go to case studies page ${page + 1}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={`font-[Poppins,sans-serif] text-[12px] font-bold sm:text-[14px] md:text-3xl ${
              page === currentPage
                ? "flex w-[46px] h-[40px] md:h-[50px] md:w-[56px] cursor-default items-center justify-center rounded-2xl bg-brand-gradient font-medium text-white"
                : "cursor-pointer font-normal text-white transition-colors hover:text-[#a855f7]"
            }`}
          >
            {String(page + 1).padStart(2, "0")}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={handleNext}
        disabled={currentPage === totalPages - 1}
        aria-label="Next case studies page"
        className="flex w-6 h-6 md:h-8 md:w-8  cursor-pointer items-center justify-center rounded-full border border-[#8b3dff] text-[#8b3dff] transition-colors hover:bg-[#8b3dff] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowRightIcon />
      </button>
    </nav>
  );
}

export default function CaseStudies() {
  const cardsPerPage = 3;
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(caseStudies.length / cardsPerPage);
  const firstCardIndex = currentPage * cardsPerPage;
  const visibleCaseStudies = caseStudies.slice(firstCardIndex, firstCardIndex + cardsPerPage);

  const showPreviousPage = () => {
    setCurrentPage((page) => Math.max(page - 1, 0));
  };

  const showNextPage = () => {
    setCurrentPage((page) => Math.min(page + 1, totalPages - 1));
  };

  return (
    <>
      <style>{globalStyles}</style>
     <main className="min-h-screen overflow-x-hidden bg-[#150a31] pt-[50px] text-[#e8e0ff]">
  {/* Header */}
  <section className="relative overflow-hidden px-7 pb-12 pt-24 ">
    {/* <div
      className="blob1 pointer-events-none absolute rounded-full opacity-25"
      style={{ width: 500, height: 500, background: "#1e1b3a", filter: "blur(110px)", top: "-160px", left: "-160px" }}
    />
    <div
      className="blob2 pointer-events-none absolute rounded-full opacity-15"
      style={{ width: 320, height: 320, background: "#a855f7", filter: "blur(90px)", top: "40px", right: "-80px" }}
    /> */}

    <div className="relative z-10 mx-auto max-w-6xl pt-5  ">
       <div className="mb-4 flex">
      <span className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gray-700 bg-white/[0.04] px-3.5 py-2 text-[12px] sm:text-[14px] uppercase tracking-[0.2em] text-[#FFFFFF80]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#7B0043]" />
        case studies
      </span>
    </div>
      <h1 className="fade-up d1 font-[Poppins,sans-serif] text-2xl sm:text-3xl md:text-4xl font-semibold text-white md:text-5xl">
        Real Results.{" "}
        <span className="bg-brand-gradient bg-clip-text text-transparent">
          Real Impact
        </span>
      </h1>

      <p className="fade-up d2 mt-4 max-w-xl text-[13px] sm:text-lg leading-relaxed text-[#FFFFFFB2]">
        A look at how strategy, content, and execution come together to deliver real results.
      </p>
    </div>
  </section>

  {/* Cards */}
  <section className="relative px-0 pb-20 sm:px-6 ">
    <div
      className="blob3 pointer-events-none absolute rounded-full opacity-15"
      style={{ width: 400, height: 400, background: "#A855F7", filter: "blur(100px)", top: "30%", right: "-100px" }}
    />
    <div
      className="blob1 pointer-events-none absolute rounded-full opacity-10"
      style={{ width: 350, height: 350, background: "#7c3aed", filter: "blur(90px)", bottom: "10%", left: "-80px" }}
    />

    <div className="relative z-10 mx-auto max-w-6xl space-y-12 ">
      <div className="flex items-center justify-between border-t border-white/10 px-4 py-6 text-lg font-bold text-[#A855F7CC] sm:px-0">
        <span>
          {String(firstCardIndex + 1).padStart(2, "0")} -{" "}
         <span className="text-sm">
          {String(firstCardIndex + visibleCaseStudies.length).padStart(2, "0")}
        </span> </span>
        <span className="text-sm sm:text-lg">
          Page {String(currentPage + 1).padStart(2, "0")} of{" "}
          {String(totalPages).padStart(2, "0")}
        </span>
      </div>

      {visibleCaseStudies.map((study, index) => (
        <CaseCard
          key={`${study.title}-${firstCardIndex + index}`}
          study={study}
          index={firstCardIndex + index}
        />
      ))}

      <CaseStudiesPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onPrevious={showPreviousPage}
        onNext={showNextPage}
      />
    </div>
  </section>

  <ScaleCta />
</main>
    </>
  );
}
