import { Link } from "react-router-dom";
import logo from "../assets/portfolio/nuzhat-logo-clean.png";

/* ── Icon Components ── */
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);
const PinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const SendIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const YouTubeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m22 8-3.5-2.5a2 2 0 0 0-3.5 1.3v6.4a2 2 0 0 0 3.5 1.3L22 12"/>
    <rect x="2" y="6" width="14" height="12" rx="2"/>
  </svg>
);
const TikTokIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.6 2c.3 2.4 1.7 4.1 4.1 4.3v3.4a7.7 7.7 0 0 1-4-1.2v6.6c0 4.3-2.8 6.9-6.7 6.9-3.8 0-6.7-2.8-6.7-6.4 0-3.9 3-6.5 7.4-6.2v3.5c-2-.3-3.7.6-3.7 2.6 0 1.6 1.3 2.8 3 2.8 1.9 0 3-1.2 3-3.5V2h3.6Z"/>
  </svg>
);

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Contact", path: "/contact" },
];

const serviceLinks = [
  { label: "Content Strategy", path: "/content-strategy" },
  { label: "Social Media Management", path: "/social-media-management" },
  { label: "Copywriting", path: "/copywriting" },
  { label: "Scriptwriting", path: "/scriptwriting" },
  { label: "Paid Advertising", path: "/paid-advertising" },
  { label: "SEO Content", path: "/seo-content" },
  { label: "Web Development", path: "/web-development" },
  { label: "App Development", path: "/app-development" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nuzhat-rasheed967/", icon: LinkedInIcon },
  { label: "Twitter", href: "https://x.com/Nuzhat_Qureshii", icon: TwitterIcon },
  { label: "Instagram", href: "https://www.instagram.com/nuzhat_qureshii?igsh=a2k1bDk3dGhycXlr", icon: InstagramIcon },
  { label: "Facebook", href: "https://www.facebook.com/share/1Cc2wVqx8J/", icon: FacebookIcon },
  { label: "YouTube", href: "https://www.youtube.com/@nuzhat_qureshii", icon: YouTubeIcon },
  { label: "TikTok", href: "https://www.tiktok.com/@nuzhat_qureshii?_r=1&_t=ZS-9310UsTL9bI", icon: TikTokIcon },
];

const emailAddress = "ceo@nuzhatqureshi.com";
const gmailComposeLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;
export default function Footer() {
  return (
    <footer className="border-t border-[#1e1b3a] bg-[#0d0720] px-6 pt-16 text-[#9d8ec0] md:px-10">

      {/* Top Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.15fr] lg:gap-16">

        {/* Brand */}
        <div className="max-w-xs">
          <Link to="/" aria-label="Nuzhat Rasheed home" className="mb-5 inline-flex">
            <LogoMark />
          </Link>
          {/* <h2 className="text-[#e040fb] text-2xl font-extrabold mb-1 leading-tight">Nuzhat Rasheed</h2> */}
          <p className="text-[#f3ecff] text-sm font-semibold mb-5">CEO &amp; Founder</p>
          <p className="text-[#9d8ec0] text-sm leading-relaxed mb-6">
            Building brands through strategy, storytelling, and performance marketing. Built for brands that want to be known, not just seen.
          </p>

          {/* Social Icons */}
          <div className="flex flex-wrap gap-3 mt-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
                className="icon-theme flex h-10 w-10 items-center justify-center"
              >
                {link.icon()}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:pl-2">
          <h3 className="text-[#e8e0ff] font-bold text-base mb-5">Quick Links</h3>
          {quickLinks.map((link) => (
            <Link key={link.path} to={link.path} className="block text-[#9d8ec0] text-sm mb-4 hover:text-[#a855f7] transition-colors">{link.label}</Link>
          ))}
        </div>

        {/* Services */}
        <div>
          <h3 className="text-[#e8e0ff] font-bold text-base mb-5">Services</h3>
          {serviceLinks.map((link) => (
            <Link key={link.path} to={link.path} className="block text-[#9d8ec0] text-sm mb-4 hover:text-[#a855f7] transition-colors">
              {link.label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div className="lg:pl-4">
          <h3 className="text-[#e8e0ff] font-bold text-base mb-5">Contact</h3>
          <div className="flex flex-col gap-3 text-[#9d8ec0] text-sm">
            <a
              href={gmailComposeLink}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 transition-colors hover:text-[#a855f7]"
              aria-label={`Open Gmail to email ${emailAddress}`}
            >
              <span className="icon-theme flex h-8 w-8 shrink-0 items-center justify-center">
                <MailIcon />
              </span>
              {emailAddress}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-[#1e1b3a] py-6 md:flex-row">

        {/* Left Side */}
        <p className="text-[#9d8ec0] text-sm text-center md:text-left">
          © 2026 Nuzhat Qureshi. All Rights Reserved.
        </p>

        {/* Right Side */}
        <div className="flex flex-wrap justify-center md:justify-end gap-6">
          <Link to="/terms-of-service" className="text-[#9d8ec0] hover:text-[#a855f7] transition-colors text-sm">
            Terms of Service
          </Link>
          <Link to="/privacy-policy" className="text-[#9d8ec0] hover:text-[#a855f7] transition-colors text-sm">
            Privacy Policy
          </Link>
          <Link to="/cookie-policy" className="text-[#9d8ec0] hover:text-[#a855f7] transition-colors text-sm">
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

function LogoMark() {
  return (
    <span className="inline-flex h-28 w-28 items-center justify-start">
      <img src={logo} alt="Nuzhat Qureshi" className="h-24 w-24 object-contain" />
    </span>
  );
}
