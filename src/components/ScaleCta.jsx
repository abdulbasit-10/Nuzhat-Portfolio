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
   <Reveal as="section" className="relative overflow-hidden px-0 pb-16 sm:pb-30  sm:px-6  sm:py-16 ">
 <div className="relative mx-auto max-w-7xl  px-4 pt-10 sm:pt-14 md:pt-12">
  {/* Wrapper = card size */}
  <div className="relative mx-auto w-full max-w-[374px] sm:max-w-3xl md:max-w-5xl">
    {/* Image: 161 x 168 on the 374 design, bottom-aligned, sticks out above the card */}
    <Motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute bottom-0 left-[2.7%] z-20 h-[131%] w-[43%] overflow-hidden rounded-bl-[17px] sm:left-[4%] sm:h-[290px] sm:w-auto sm:overflow-visible sm:rounded-none md:h-[330px] lg:h-[350px]"
    >
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="block h-full w-full object-contain object-bottom sm:w-auto sm:max-w-none"
      />
    </Motion.div>

    {/* Card: 374 x 128 ratio, radius 30 */}
    <div
      className="relative aspect-[374/128] w-full  rounded-[30px] text-left sm:flex sm:aspect-auto sm:h-[240px] sm:items-center sm:rounded-[40px] sm:pl-[46%] sm:pr-8 md:h-[268px] md:pr-12"
      style={{
        background:
          "linear-gradient(94.52deg, rgba(255, 255, 255, 0.04) 0%, rgba(108, 43, 255, 0.12) 0.01%, rgba(255, 46, 159, 0.11) 97.9%)",
      }}
    >
      {/* Right content: starts at 52%, width 41.7%, vertically centered on mobile */}
      <div className="absolute left-[52%] top-1/2 z-10 flex w-[41.7%] -translate-y-1/2 flex-col gap-[12px] sm:static sm:w-full sm:max-w-xl sm:translate-y-0 sm:gap-6">
        <div>
          <h2 className="text-[9px] font-extrabold leading-[14px] tracking-wide text-white sm:text-xl sm:leading-tight md:text-[32px]">
            Ready to scale your brand?
          </h2>
          <p className="mt-1 text-[7px] leading-[10px] text-[#e8e0ff] sm:mt-3 sm:max-w-lg sm:text-sm sm:leading-6">
            Let's build a content system that drives real growth, not just likes.
          </p>
        </div>

        <div className="flex flex-row flex-nowrap items-center gap-1.5 sm:gap-4">
          <Link
            to="/contact"
            className="inline-flex h-[18px] items-center justify-center gap-1 whitespace-nowrap rounded-full bg-brand-gradient px-2 text-[7px] font-semibold leading-none text-white transition-colors hover:bg-brand-gradient-hover sm:h-auto sm:gap-3 sm:px-7 sm:py-3 sm:text-base"
          >
            Book a Call
            <span className="max-sm:[&>svg]:h-2 max-sm:[&>svg]:w-2">
              <ArrowIcon />
            </span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex rounded-full bg-brand-gradient p-[1px] sm:p-[2px]"
          >
            <span className="inline-flex h-[18px] items-center justify-center whitespace-nowrap rounded-full bg-[#1a0b3b] px-2 text-[7px] font-semibold leading-none text-white sm:h-auto sm:px-6 sm:py-3 sm:text-base">
              Contact Me
            </span>
          </Link>
        </div>
      </div>
    </div>
  </div>
</div>
</Reveal>
  );
}