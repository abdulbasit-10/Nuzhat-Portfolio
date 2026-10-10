import galleryTikTokScript from "../assets/portfolio/gallery-tiktok-script.jpg";
import galleryYouTubeScript from "../assets/portfolio/gallery-youtube-script.jpg";
// import galleryReelsConcept from "../assets/portfolio/gallery-reels-concept.jpg";
import galleryInstagramCarousel from "../assets/portfolio/gallery-instagram-carousel.jpg";
// import galleryCaptionsLibrary from "../assets/portfolio/gallery-captions-library.jpg";
import galleryAdLifestyle from "../assets/portfolio/gallery-ad-lifestyle.jpg";
// import galleryBrandSprint from "../assets/portfolio/gallery-brand-sprint.jpg";
// import galleryWebsiteGrowth from "../assets/portfolio/gallery-website-growth.jpg";
// import galleryAdCreativeMeta from "../assets/portfolio/gallery-ad-creative-meta.jpg";
// import galleryPodcastClips from "../assets/portfolio/gallery-podcast-clips.jpg";
// import galleryGuestHighlights from "../assets/portfolio/gallery-guest-highlights.jpg";
// import galleryThumbnailsBts from "../assets/portfolio/gallery-thumbnails-bts.jpg";
import galleryBlogSamples from "../assets/portfolio/gallery-blog-samples.jpg";
import galleryWebsiteCopy from "../assets/portfolio/gallery-website-copy.jpg";
import galleryLandingPages from "../assets/portfolio/gallery-landing-pages.jpg";
import { motion as Motion } from "framer-motion";
import ScaleCta from "../components/ScaleCta";
import { Reveal } from "../components/MotionPrimitives";

const sections = [
  {
    label: "Content Type 01",
    title: "Video & Scriptwriting",
    description: "High-performing scripts designed for engagement, retention, and conversions across TikTok, YouTube, and Reels.",
    cards: [
      { title: "TikTok - SA Consultants", meta: "https://www.tiktok.com/@sa.consultants", image: galleryTikTokScript, tone: "from-[#0d0720] via-[#1e1b3a] to-[#0d0720]", href: "https://www.tiktok.com/@sa.consultants" },
      { title: "YouTube Shorts - Makkaan Official", meta: "https://www.youtube.com/@makkaanofficial/shorts", image: galleryYouTubeScript, tone: "from-[#0d0720] via-[#1e1b3a] to-[#0d0720]", href: "https://www.youtube.com/@makkaanofficial/shorts" },
      { title: "Instagram - Shehnoor Ahmed", meta: "https://www.instagram.com/shehnoorahmed/", image: galleryInstagramCarousel, tone: "from-[#e8e0ff] via-[#a855f7] to-[#7c3aed]", href: "https://www.instagram.com/shehnoorahmed/" },
    ],
  },
  {
    label: "Content Type 02",
    title: "Social Media Content",
    description: "Strategic social media content built to grow engagement and brand visibility.",
    cards: [
      { title: "Instagram - Gloria Esoi Meme", meta: "https://www.instagram.com/gloriaesoimeme/", image: galleryInstagramCarousel, tone: "from-[#1e1b3a] via-[#7c3aed] to-[#a855f7]", href: "https://www.instagram.com/gloriaesoimeme/" },
      { title: "LinkedIn - Nuzhat Rasheed", meta: "https://www.linkedin.com/in/nuzhat-rasheed967/", image: galleryAdLifestyle, tone: "from-[#1e1b3a] via-[#7c3aed] to-[#e040fb]", href: "https://www.linkedin.com/in/nuzhat-rasheed967/" },
      { title: "Instagram - Imaan Healthcare", meta: "https://www.instagram.com/imaanhealthcare/", image: galleryInstagramCarousel, tone: "from-[#1e1b3a] via-[#7c3aed] to-[#e040fb]", href: "https://www.instagram.com/imaanhealthcare/" },
    ],
  },
  // {
  //   label: "Content Type 03",
  //   title: "Campaigns & Strategy Work",
  //   description: "End-to-end campaign planning and execution focused on performance and ROI.",
  //   cards: [
  //     { title: "Podcast Media Production - Dr Gloria Esoimeme", meta: "https://www.youtube.com/@DrGloriaEsoimeme/podcasts", image: galleryBrandSprint, tone: "from-[#0d0720] via-[#7c3aed] to-[#a855f7]", href: "https://www.youtube.com/@DrGloriaEsoimeme/podcasts" },
  //     { title: "Podcast Media Production - Shehnoor Ahmed", meta: "https://www.youtube.com/@Shehnoorahmedofficial/podcasts", image: galleryWebsiteGrowth, tone: "from-[#1e1b3a] via-[#7c3aed] to-[#a855f7]", href: "https://www.youtube.com/@Shehnoorahmedofficial/podcasts" },
  //     { title: "Instagram - Gloria Esoi Meme", meta: "https://www.instagram.com/gloriaesoimeme/", image: galleryAdCreativeMeta, tone: "from-[#0d0720] via-[#7c3aed] to-[#a855f7]", href: "https://www.instagram.com/gloriaesoimeme/" },
  //   ],
  // },
  {
    label: "Content Type 03",
    title: "Podcast & Media Projects",
    description: "Podcast production, hosting, and content distribution strategies.",
    cards: [
       { title: "Podcast Media Production - Dr Gloria Esoimeme", meta: "https://www.youtube.com/@DrGloriaEsoimeme/podcasts", image: galleryYouTubeScript, tone: "from-[#0d0720] via-[#7c3aed] to-[#a855f7]", href: "https://www.youtube.com/@DrGloriaEsoimeme/podcasts" },
       { title: "Podcast Media Production - Shehnoor Ahmed", meta: "https://www.youtube.com/@Shehnoorahmedofficial/podcasts", image: galleryYouTubeScript, tone: "from-[#1e1b3a] via-[#7c3aed] to-[#a855f7]", href: "https://www.youtube.com/@Shehnoorahmedofficial/podcasts" },
       { title: "Instagram - Gloria Esoi Meme", meta: "https://www.instagram.com/gloriaesoimeme/", image: galleryInstagramCarousel, tone: "from-[#0d0720] via-[#7c3aed] to-[#a855f7]", href: "https://www.instagram.com/gloriaesoimeme/" },
     ],
    },
  {
    label: "Content Type 04",
    title: "SEO & Website Content",
    description: "Search-optimized content designed to rank, attract, and convert.",
    cards: [
      { title: "Makkaan Blog", meta: "https://makkaan.com/blogs", image: galleryBlogSamples, tone: "from-[#1e1b3a] via-[#7c3aed] to-[#a855f7]", href: "https://makkaan.com/blogs" },
      { title: "Shehnoor Ahmed Website", meta: "https://shehnoorahmed.com/", image: galleryWebsiteCopy, tone: "from-[#1e1b3a] via-[#7c3aed] to-[#a855f7]", href: "https://shehnoorahmed.com/" },
      { title: "SA Consultants UAE", meta: "https://saconsultantsuae.com/", image: galleryLandingPages, tone: "from-[#0d0720] via-[#1e1b3a] to-[#0d0720]", href: "https://saconsultantsuae.com/" },
    ],
  },
];

const pageStyles = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes glowFloat {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(12px, -12px) scale(1.06); }
  }
  @keyframes glowFloatReverse {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(-12px, 10px) scale(1.05); }
  }
  @keyframes tileFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
  .fade-up { animation: fadeUp .72s ease both; }
  .delay-1 { animation-delay: .08s; }
  .delay-2 { animation-delay: .16s; }
  .delay-3 { animation-delay: .24s; }
  .delay-4 { animation-delay: .32s; }
  .delay-5 { animation-delay: .4s; }
  .glow-float { animation: glowFloat 10s ease-in-out infinite; }
  .glow-float-reverse { animation: glowFloatReverse 13s ease-in-out infinite; }
  .portfolio-card { transition: border-color .3s, box-shadow .3s, transform .3s; }
  .portfolio-card:hover {
    border-color: rgba(168,85,247,.55);
    box-shadow: 0 22px 70px rgba(124,58,237,.2);
    transform: translateY(-5px);
  }
  .portfolio-card:hover .visual-float { animation: tileFloat 1.8s ease-in-out infinite; }
`;

export default function Gallery() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0d0720] text-[#e8e0ff] pt-5">
      <style>{pageStyles}</style>
      <Reveal as="section" className="relative px-4 pb-20 pt-12 sm:px-6">
        <div className="glow-float pointer-events-none absolute left-1/2 top-[-170px] h-[360px] w-[420px] -translate-x-1/2 rounded-full bg-[#7c3aed] opacity-25 blur-[95px]" />
        <div className="glow-float-reverse pointer-events-none absolute left-[-120px] top-16 h-[320px] w-[320px] rounded-full bg-[#7c3aed] opacity-20 blur-[90px]" />
        <div className="glow-float pointer-events-none absolute right-[-130px] bottom-10 h-[360px] w-[360px] rounded-full bg-[#7c3aed] opacity-20 blur-[90px]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="fade-up mx-auto mb-12 max-w-2xl text-center">
            <Badge>Portfolio</Badge>
            <h1 className="mt-5 text-4xl font-semibold text-[#e8e0ff] md:text-5xl">
              A curated <span className="text-[#e040fb]">Selection</span>
            </h1>
            <p className="mt-4 text-sm leading-6 text-[#9d8ec0]">
              A curated selection of my work across content, campaigns, and digital platforms showcasing creativity, strategy, and execution.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((section, sectionIndex) => (
              <Reveal as="section" key={`${section.label}-${sectionIndex}`} delay={sectionIndex * 0.06} className={`fade-up delay-${Math.min(sectionIndex + 1, 5)}`}>
                <div className="mb-5 flex items-start gap-4">
                  <div className="icon-theme mt-1 flex h-9 w-9 shrink-0 items-center justify-center">
                    <FolderIcon />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a855f7]">{section.label}</p>
                    <h2 className="mt-1 text-lg font-semibold text-[#e8e0ff]">{section.title}</h2>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-[#9d8ec0]">{section.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {section.cards.map((card, cardIndex) => {
                    const cardContent = (
                      <article className="portfolio-card h-full overflow-hidden rounded-2xl border border-[#7c3aed]/40 bg-[#1e1b3a]/95 p-3">
                        <VisualCard image={card.image} title={card.title} tone={card.tone} />
                        <div className="px-2 pb-2 pt-4">
                          <h3 className="text-sm font-semibold text-[#e8e0ff]">{card.title}</h3>
                          <p className="mt-1 text-xs text-[#a855f7] break-all">{card.meta}</p>
                        </div>
                      </article>
                    );

                    return (
                      <Motion.div
                        key={`${card.title}-${cardIndex}`}
                        initial={{ opacity: 0, y: 34, scale: 0.92 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.28 }}
                        transition={{ duration: 0.68, delay: cardIndex * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full"
                      >
                        {card.href ? (
                          <a href={card.href} target="_blank" rel="noreferrer" className="block h-full">
                            {cardContent}
                          </a>
                        ) : (
                          cardContent
                        )}
                      </Motion.div>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
      <ScaleCta />
    </main>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#a855f7]/35 bg-[#a855f7]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a855f7]">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#a855f7]" />
      {children}
    </span>
  );
}

function VisualCard({ image, title, tone }) {
  return (
    <div className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${tone}`}>
      {image && <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0720]/75 via-[#0d0720]/15 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(168,85,247,0.18),transparent_32%),linear-gradient(135deg,rgba(168,85,247,0.08),transparent)]" />
      <div className="visual-float absolute bottom-3 right-3 rounded-full border border-[#9d8ec0]/20 bg-[#0d0720]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e8e0ff] backdrop-blur">
        View work
      </div>
    </div>
  );
}

function FolderIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  );
}
