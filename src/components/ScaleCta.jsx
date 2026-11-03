import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
// import ctaFrame from "../assets/portfolio/testimonials-cta-frame.png";
import image from "../assets/portfolio/image.png";
import { Reveal } from "./MotionPrimitives";

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 12H19M12 19L19 12L12 5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </svg>
  );
}

export default function ScaleCta() {
  return (
   <Reveal as="section" className="relative overflow-hidden px-7 pb-30  sm:px-6 sm:py-20">
  <div className="relative mx-auto max-w-6xl pt-10 sm:pt-20 md:pt-12">
    {/* Wrapper: same size as the banner, so the image lines up with it */}
    <div className="relative mx-auto w-full max-w-[374px] sm:max-w-[none]">
      {/* Image */}
      <Motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-0 left-[2.7%] z-20 h-[168px] w-[43%] overflow-hidden rounded-bl-[17px] sm:left-6 sm:h-[240px] sm:w-[38%] sm:overflow-visible sm:rounded-none md:left-10 md:h-[285px] lg:left-20 lg:h-[390px]"
      >
              <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute  bottom-0 left-0 h-full w-full object-cover object-bottom sm:h-auto sm:max-h-full sm:w-auto sm:max-w-full sm:object-contain"
        />
      </Motion.div>

      {/* Banner */}
      <div
        className="relative block h-[168px]  overflow-hidden rounded-3xl text-left sm:flex sm:h-auto sm:min-h-[240px] sm:flex-col sm:justify-center sm:py-12 sm:pl-[44%] sm:pr-10 md:block md:min-h-[270px] md:pl-[46%] md:pr-12"
        style={{
          background:
            "linear-gradient(94.52deg, rgba(255, 255, 255, 0.04) 0%, rgba(108, 43, 255, 0.12) 0.01%, rgba(255, 46, 159, 0.11) 97.9%)",
        }}
      >
        {/* Right content */}
        <div className="absolute left-[52%] top-[41%] z-10 flex w-[41.7%] flex-col gap-3 sm:static sm:ml-auto sm:block sm:w-full sm:max-w-xl">
          <div>
            <h2 className="text-[14px] font-black leading-4 text-white sm:text-3xl sm:leading-tight md:text-4xl">
             Ready to scale your brand?
            </h2>
            <p className="mt-0.5 max-w-lg text-[8px] leading-[11px] text-[#e8e0ff] sm:mt-3 sm:text-sm sm:leading-6 md:text-base">
              Let's build a content system that drives real growth, not just likes.
            </p>
          </div>

          <div className="flex flex-row flex-nowrap gap-1.5 sm:mt-6 sm:flex-wrap sm:gap-3">
            <Link
              to="/contact"
              className="inline-flex h-5 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-brand-gradient px-2 text-[8px] font-bold leading-none text-white transition-colors hover:bg-brand-gradient-hover sm:h-auto sm:gap-2 sm:px-6 sm:py-2 sm:text-sm"
            >
              Book a Call{" "}
              <span className="max-sm:[&>svg]:h-2.5 max-sm:[&>svg]:w-2.5">
                <ArrowIcon />
              </span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-5 items-center justify-center whitespace-nowrap rounded-full border border-white bg-[#1e1b3a]/35 px-2 text-[8px] font-bold leading-none text-white transition-colors hover:border-white/80 sm:h-auto sm:px-6 sm:py-2.5 sm:text-sm"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
</Reveal>
  );
}