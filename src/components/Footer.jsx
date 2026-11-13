import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/portfolio/nuzhat-logo-clean.png";

/* ── Icon Components ── */
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.113 18.0721C12.1447 18.151 12.1997 18.2184 12.2707 18.2651C12.3418 18.3118 12.4254 18.3357 12.5104 18.3335C12.5954 18.3313 12.6777 18.3032 12.7462 18.2529C12.8147 18.2026 12.8663 18.1325 12.8938 18.0521L18.3105 2.21879C18.3372 2.14495 18.3423 2.06504 18.3252 1.98842C18.3081 1.91179 18.2695 1.84161 18.214 1.7861C18.1585 1.73059 18.0883 1.69203 18.0117 1.67495C17.9351 1.65786 17.8552 1.66295 17.7813 1.68962L1.94801 7.10629C1.86759 7.13387 1.79753 7.18539 1.74723 7.25393C1.69694 7.32247 1.66882 7.40476 1.66664 7.48975C1.66446 7.57474 1.68834 7.65836 1.73506 7.72939C1.78178 7.80042 1.84911 7.85546 1.92801 7.88712L8.53634 10.5371C8.74525 10.6208 8.93505 10.7458 9.09431 10.9048C9.25357 11.0638 9.37899 11.2534 9.46301 11.4621L12.113 18.0721Z" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
<path d="M18.2124 1.78955L9.0957 10.9054" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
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
 <svg width="19" height="13" viewBox="0 0 19 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.53825 8.89731L7.53765 3.70414L12.6712 6.30969L7.53825 8.89731ZM18.81 2.80424C18.81 2.80424 18.6242 1.53064 18.0548 0.969791C17.3322 0.233354 16.5223 0.229881 16.1512 0.187139C13.4924 -2.71201e-06 9.50416 0 9.50416 0H9.49584C9.49584 0 5.50763 -2.71201e-06 2.84881 0.187139C2.47713 0.229881 1.66785 0.233354 0.944658 0.969791C0.375252 1.53064 0.189998 2.80424 0.189998 2.80424C0.189998 2.80424 0 4.30022 0 5.79562V7.19803C0 8.69401 0.189998 10.1894 0.189998 10.1894C0.189998 10.1894 0.375252 11.463 0.944658 12.0239C1.66785 12.7603 2.61725 12.7372 3.04 12.814C4.56 12.9561 9.5 13 9.5 13C9.5 13 13.4924 12.9942 16.1512 12.8071C16.5223 12.7638 17.3322 12.7603 18.0548 12.0239C18.6242 11.463 18.81 10.1894 18.81 10.1894C18.81 10.1894 19 8.69401 19 7.19803V5.79562C19 4.30022 18.81 2.80424 18.81 2.80424Z" fill-rule="evenodd" clip-rule="evenodd" fill="#B8B8D0"/>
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
  { label: "Paid Ads", path: "/paid-advertising" },
  { label: "Copywriting", path: "/copywriting" },
  // { label: "Scriptwriting", path: "/scriptwriting" },
  { label: "SEO Content", path: "/seo-content" },
  { label: "Web and Development", path: "/web-development" },
  // { label: "App Development", path: "/app-development" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/nuzhat_qureshii?igsh=a2k1bDk3dGhycXlr", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nuzhat-rasheed967/", icon: LinkedInIcon },
  { label: "Twitter", href: "https://x.com/Nuzhat_Qureshii", icon: TwitterIcon },
  { label: "Facebook", href: "https://www.facebook.com/share/1Cc2wVqx8J/", icon: FacebookIcon },
  { label: "TikTok", href: "https://www.tiktok.com/@nuzhat_qureshii?_r=1&_t=ZS-9310UsTL9bI", icon: TikTokIcon },
  { label: "YouTube", href: "https://www.youtube.com/@nuzhat_qureshii", icon: YouTubeIcon },
];

const emailAddress = "ceo@nuzhatqureshi.com";
// const phoneNumber = "+92 300 1234567";
// const address = "123 Main Street, City, Country";
const gmailComposeLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;
const searchableLinks = [
  ...quickLinks,
  ...serviceLinks,
  { label: "LinkedIn Authority Branding", path: "/linkedin-authority-branding" },
  { label: "Scriptwriting", path: "/scriptwriting" },
  { label: "App Development", path: "/app-development" },
];

export default function Footer() {
  const [searchResults, setSearchResults] = useState(null);

  function handleSearch(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("query").trim().toLowerCase();
    const words = query.split(/\s+/);
    setSearchResults(query ? searchableLinks.filter(({ label, path }) => {
      const searchText = `${label} ${path.replaceAll("-", " ")}`.toLowerCase();
      return words.every((word) => searchText.includes(word));
    }) : null);
  }

  return (
    <footer className="border-t border-[#1e1b3a] bg-[#1A0D35] px-6 pt-16  md:px-10">

      {/* Top Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.15fr] lg:gap-16">

        {/* Brand */}
        <div className="max-w-xs">
          <div className="mb-6 flex items-center gap-4">
            <LogoMark />
            <span className="text-[#e8e0ff] text-2xl font-bold">Nuzhat Qureshi</span>
          </div>
          
          <p className="text-[#E4E4E4] text-base leading-relaxed mb-6">
            Building brands through strategy, <br /> storytelling, and performance, <br /> marketing.
             {/* Built for brands that want to be known, not just seen. */}
          </p>

          {/* Social Icons */}
          <div className="flex flex-wrap gap-3 mt-10 ">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
                className="icon-theme flex h-12 w-12  rounded-full items-center justify-center"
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
            <Link key={link.path} to={link.path} className="block text-[#B8B8D0] text-sm font-semibold mb-4 hover:text-[#a855f7] transition-colors">{link.label}</Link>
          ))}
        </div>

              {/* Services */}
            <div className="hidden md:block">
              <h3 className="text-[#e8e0ff] font-bold text-base mb-5">Services</h3>
              {serviceLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-[#B8B8D0] text-sm font-semibold mb-4 hover:text-[#a855f7] transition-colors"
                >
                    {link.label}
                  </Link>
                ))}
              </div>
              {/* <div >
          <h3 className="text-[#e8e0ff] font-bold text-base mb-5">Services</h3>
          {serviceLinks.map((link) => (
            <Link key={link.path} to={link.path} className="block text-[#B8B8D0] text-sm font-semibold mb-4 hover:text-[#a855f7] transition-colors">
              {link.label}
            </Link>
          ))}
        </div>  */}

        {/* Contact */}
        {/* <div className="lg:pl-4">
          <h3 className="text-[#e8e0ff] font-bold text-base mb-4">Contact</h3>
          <div className="mb-4 flex items-center gap-3">
  <span className="flex h-8 w-8 items-center justify-center text-red-400">
    <MailIcon />
  </span>

  <a
    href={gmailComposeLink}
    target="_blank"
    rel="noreferrer"
    className="transition-colors hover:text-[#a855f7]"
    aria-label={`Open Gmail to email ${emailAddress}`}
  >
    {emailAddress}
  </a>
</div>
        </div> */}

        <div className="lg:pl-4">
      <h3 className="mb-4 text-base font-bold text-[#e8e0ff]">
        Contact
      </h3>

  {/* Email */}
  <div className="mb-2 flex items-center gap-2">
    <span className="flex h-8 w-8 shrink-0 items-center justify-center text-red-400">
      <MailIcon />
    </span>

    <a
      href={gmailComposeLink}
      target="_blank"
      rel="noreferrer"
      className="transition-colors hover:text-[#a855f7]"
      aria-label={`Open Gmail to email ${emailAddress}`}
    >
      {emailAddress}
    </a>
  </div>

  {/* Phone */}
  <div className="mb-2 flex items-center gap-2">
    <span className="flex h-8 w-8 shrink-0 items-center justify-center text-green-400">
      {/* <MailIcon /> */}
    </span>

    <a
      // href={`tel:${phoneNumber}`}
      className="transition-colors hover:text-[#a855f7]"
    >
      {/* {phoneNumber} */}
    </a>
  </div>

<form
  onSubmit={handleSearch}
  role="search"
  aria-label="Site search"
  className="flex w-full max-w-xs items-center overflow-hidden rounded-full border-2 border-gray-800 bg-black/5 transition-colors focus-within:border-purple-400"
>
  <input
    type="search"
    name="query"
    aria-label="Search pages and services"
    placeholder="Search the site"
    onChange={() => setSearchResults(null)}
    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-gray-400"
  />

  {/* Search icon button */}
  <button
    type="submit"
    aria-label="Search"
    className="flex h-10 w-10 shrink-0 btn cursor-pointer items-center justify-center rounded-full text-purple-400 transition-colors hover:bg-purple-500 hover:text-white"
  >
    <ArrowIcon className="h-4 w-4" />
  </button>
</form>
<div aria-live="polite">
  {searchResults?.length === 0 && <p className="mt-3 text-sm">No matching pages or services.</p>}
  {searchResults?.length > 0 && (
    <ul className="mt-3 space-y-2 text-sm">
      {searchResults.map(({ label, path }) => (
        <li key={path}>
          <Link to={path} className="underline hover:text-[#a855f7]" onClick={() => setSearchResults(null)}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )}
</div>
</div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 border-t border-[#1e1b3a] py-6 text-center md:flex-row md:justify-between md:text-left">
  {/* Left Side */}
  <p className="text-xs text-[#9d8ec0] sm:text-sm">
    © 2026 Nuzhat Qureshi. All Rights Reserved.
  </p>

  {/* Right Side */}
  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-end">
    <Link
      to="/terms-of-service"
      className="text-xs text-[#9d8ec0] transition-colors hover:text-[#a855f7] sm:text-sm"
    >
      Terms of Service
    </Link>
    <Link
      to="/privacy-policy"
      className="text-xs text-[#9d8ec0] transition-colors hover:text-[#a855f7] sm:text-sm"
    >
      Privacy Policy
    </Link>
    <Link
      to="/cookie-policy"
      className="text-xs text-[#9d8ec0] transition-colors hover:text-[#a855f7] sm:text-sm"
    >
      Cookie Policy
    </Link>
  </div>
</div>
    </footer>
  );
}

function LogoMark() {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-start">
      <img src={logo} alt="Nuzhat Qureshi" className="h-24 w-24 object-contain" />
    </span>
  );
}
