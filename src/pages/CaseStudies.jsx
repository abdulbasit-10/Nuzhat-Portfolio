import { useState } from "react";
import { motion as Motion } from "framer-motion";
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

function CaseCard({ study, index }) {
  const { tag, category, title, problem, strategy, execution, stats, imgGradient, image, images } = study;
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

  return (
    <Motion.article
      initial={{ opacity: 0, y: 34, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.58, delay: Math.min(index * 0.08, 0.26), ease: [0.22, 1, 0.36, 1] }}
      className="case-card relative overflow-hidden rounded-2xl"
      style={{
        background: "linear-gradient(135deg, rgba(30,27,58,.82), rgba(42,8,68,.72))",
        border: "1px solid rgba(124,58,237,.14)",
      }}
    >
      <span className="absolute left-3 top-5 hidden text-xs font-semibold text-[#7c3aed]/45 md:block">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex flex-col justify-center px-6 py-8 md:pl-12 md:pr-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a855f7]">
            <span className="mr-3 text-[#7c3aed]">-</span>{category}
          </p>
          <h2 className="mb-5 text-2xl font-bold leading-tight text-[#e8e0ff] md:text-3xl">
            {title}
          </h2>

          <div className="mb-6 space-y-3">
            {[
              { label: "Problem", text: problem },
              { label: "Strategy", text: strategy },
              { label: "Execution", text: execution },
            ].map(({ label, text }) => (
              <div key={label} className="grid grid-cols-1 gap-1 sm:grid-cols-[82px_1fr] sm:gap-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9d8ec0]">{label}</p>
                <p className="text-xs leading-relaxed text-[#9d8ec0]">{text}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#7c3aed]/20 sm:grid-cols-3">
            {stats.map((stat, statIndex) => {
              const { value, label } = splitStat(stat.text);
              return (
                <div
                  key={stat.text}
                  className={`px-5 py-3 ${statIndex > 0 ? "border-t border-[#7c3aed]/20 sm:border-l sm:border-t-0" : ""}`}
                >
                  <p className="text-xl font-black text-[#e8e0ff]">{value}</p>
                  <p className="mt-1 text-xs capitalize text-[#9d8ec0]">{label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[260px] p-5 md:min-h-full md:p-6">
          <div className="img-frame h-full min-h-[230px] rounded-xl border border-[#7c3aed]/15 bg-[#1e1b3a]/80">
            <span className="img-tag">{tag}</span>
            <div
              className="relative h-full w-full"
              style={{ background: imgGradient, minHeight: "230px" }}
            >
              {selectedImage && (
                <img
                  src={selectedImage}
                  alt={`${title} ${activeImage + 1}`}
                  className="absolute inset-0 h-full w-full object-contain p-3 pt-11"
                />
              )}
            </div>
          </div>
          {hasCarousel && (
            <div className="pointer-events-none absolute inset-x-1 top-1/2 z-30 flex -translate-y-1/2 items-center justify-between md:inset-x-2">
              <button
                type="button"
                onClick={showPreviousImage}
                aria-label="Previous case study image"
                className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#a855f7]/45 bg-[#0d0720]/85 text-[#e8e0ff] backdrop-blur transition-colors hover:bg-[#7c3aed]"
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next case study image"
                className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#a855f7]/45 bg-[#0d0720]/85 text-[#e8e0ff] backdrop-blur transition-colors hover:bg-[#7c3aed]"
              >
                <ArrowRightIcon />
              </button>
            </div>
          )}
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

export default function CaseStudies() {
  return (
    <>
      <style>{globalStyles}</style>
      <main className="min-h-screen overflow-x-hidden bg-[#0d0720] text-[#e8e0ff]">
        <section className="relative overflow-hidden px-6 pb-16 pt-24">
          <div
            className="blob1 pointer-events-none absolute rounded-full opacity-25"
            style={{ width: 500, height: 500, background: "#1e1b3a", filter: "blur(110px)", top: "-160px", left: "-160px" }}
          />
          <div
            className="blob2 pointer-events-none absolute rounded-full opacity-15"
            style={{ width: 320, height: 320, background: "#a855f7", filter: "blur(90px)", top: "40px", right: "-80px" }}
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center pt-5">
            <div className="fade-up mb-5 flex justify-center">
              <Badge>Case Studies</Badge>
            </div>
            <h1 className="fade-up d1 text-4xl font-semibold text-[#e8e0ff] md:text-5xl">
              Real Results. <span className="text-[#e040fb]">Real Impact</span>
            </h1>
            <p className="fade-up d2 mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#9d8ec0]">
              A look at how strategy, content, and execution come together to deliver real results.
            </p>
          </div>
        </section>

        <section className="relative px-6 pb-20">
          <div
            className="blob3 pointer-events-none absolute rounded-full opacity-15"
            style={{ width: 400, height: 400, background: "#7c3aed", filter: "blur(100px)", top: "30%", right: "-100px" }}
          />
          <div
            className="blob1 pointer-events-none absolute rounded-full opacity-10"
            style={{ width: 350, height: 350, background: "#7c3aed", filter: "blur(90px)", bottom: "10%", left: "-80px" }}
          />

          <div className="relative z-10 mx-auto max-w-6xl space-y-6">
            {caseStudies.map((study, index) => (
              <CaseCard key={`${study.title}-${index}`} study={study} index={index} />
            ))}
          </div>
        </section>

        <ScaleCta />
      </main>
    </>
  );
}
