// // src/components/Hero.tsx
// import React from "react";
// import { Link } from "react-router-dom";

// type HeroProps = {
//   title?: string;
//   subtitle?: string;
//   ctaPrimaryHref?: string;
//   ctaPrimaryLabel?: string;
//   ctaSecondaryHref?: string;
//   ctaSecondaryLabel?: string;
//   // local image path; replace with your optimized image(s)
//   imageSrc?: string;
//   imageAlt?: string;
// };

// const Hero: React.FC<HeroProps> = ({
//   title = "Welcome to FirstClass Schools",
//   subtitle = "Where curious minds flourish — academic excellence, character formation and modern learning.",
//   ctaPrimaryHref = "/admissions/apply",
//   ctaPrimaryLabel = "Apply Now",
//   ctaSecondaryHref = "/academics",
//   ctaSecondaryLabel = "Our Programs",
//   imageSrc = "./assets/Images/school.jpg",
//   imageAlt = "Students collaborating outdoors",
// }) => {
//   return (
//     <section
//       aria-label="Hero"
//       className="relative isolate bg-white overflow-hidden"
//     >
//       {/* Background image: use <picture> with responsive sources if you have them */}
//       <div className="absolute inset-0 -z-10">
//         <picture>
//           {/* Add WebP / AVIF sources if you supply them */}
//           {/* <source srcSet="/assets/hero/hero.avif" type="image/avif" /> */}
//           {/* <source srcSet="/assets/hero/hero.webp" type="image/webp" /> */}
//           <img
//             src={imageSrc}
//             alt={imageAlt}
//             className="w-full h-full object-cover object-center filter saturate-105 brightness-95"
//             // For LCP choose eager; otherwise use lazy if hero is lower priority
//             loading="eager"
//             decoding="async"
//             // sizes can be tuned to your layout
//             // sizes="(min-width: 1024px) 1200px, 100vw"
//           />
//         </picture>

//         {/* subtle overlay for contrast */}
//         {/* <div aria-hidden className="absolute inset-0 bg-black" /> */}
//       </div>

//       <div className="mx-auto max-w-7xl px-6 py-24 lg:py-36">
//         <div className="mx-auto max-w-3xl text-center">
//           <p className="rounded-full bg-royalGold/10 text-royalGold inline-block px-3 py-1 text-sm font-semibold mb-4">
//             Open house • Admissions open for 2026
//           </p>

//           <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-black drop-shadow-md">
//             {title}
//           </h1>

//           <p className="mt-6 text-lg sm:text-xl text-black max-w-2xl mx-auto leading-relaxed">
//             {subtitle}
//           </p>

//           <div className="mt-10 flex items-center justify-center gap-4">
//             <Link
//               to={ctaPrimaryHref}
//               className="inline-flex items-center gap-2 rounded-md bg-royalBlue px-5 py-3 text-sm font-semibold text-black shadow-lg hover:bg-royalGold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold"
//             >
//               {ctaPrimaryLabel}
//             </Link>

//             <Link
//               to={ctaSecondaryHref}
//               className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm font-medium text-black hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
//             >
//               {ctaSecondaryLabel}
//             </Link>
//           </div>

//           {/* Small stats row */}
//           <div
//             className="mt-12 grid grid-cols-3 gap-6 sm:grid-cols-3 justify-center text-center"
//             role="list"
//             aria-label="School highlights"
//           >
//             <div role="listitem" className="space-y-1">
//               <div className="text-2xl font-bold text-black">1:8</div>
//               <div className="text-sm text-black">Student–teacher ratio</div>
//             </div>

//             <div role="listitem" className="space-y-1">
//               <div className="text-2xl font-bold text-black">98%</div>
//               <div className="text-sm text-black">
//                 University placement rate
//               </div>
//             </div>

//             <div role="listitem" className="space-y-1">
//               <div className="text-2xl font-bold text-black">30+</div>
//               <div className="text-sm text-black">Clubs & activities</div>
//             </div>
//           </div>

//           {/* subtle scroll hint */}
//           <div className="mt-14 flex justify-center">
//             <a
//               href="#about"
//               className="flex items-center gap-2 text-sm text-black hover:text-black focus:outline-none"
//               aria-label="Scroll to about section"
//             >
//               <svg
//                 className="h-5 w-5 animate-bounce text-black"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 aria-hidden
//               >
//                 <path
//                   d="M12 5v14M5 12l7 7 7-7"
//                   stroke="currentColor"
//                   strokeWidth={1.5}
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//               Scroll to learn more
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// src/components/Hero.tsx
import React from "react";
import { Link } from "react-router-dom";
/*
  Recommended: import the image from src so the bundler (Vite/CRA) resolves it.
  Put your image at: src/assets/Images/school.jpg
*/
import heroImg from "../assets/Images/school.jpg";

type HeroProps = {
  title?: string;
  subtitle?: string;
  ctaPrimaryHref?: string;
  ctaPrimaryLabel?: string;
  ctaSecondaryHref?: string;
  ctaSecondaryLabel?: string;
  imageSrc?: string; // optional override
  imageAlt?: string;
  blur?: "none" | "sm" | "md" | "lg";
};

const blurClassMap: Record<NonNullable<HeroProps["blur"]>, string> = {
  none: "",
  sm: "blur-sm",
  md: "blur-md",
  lg: "blur-lg",
};

const Hero: React.FC<HeroProps> = ({
  title = "Welcome to FirstClass Schools",
  subtitle = "Where curious minds flourish — academic excellence, character formation and modern learning.",
  ctaPrimaryHref = "/admissions/apply",
  ctaPrimaryLabel = "Apply Now",
  ctaSecondaryHref = "/academics",
  ctaSecondaryLabel = "Our Programs",
  imageSrc = heroImg, // default to imported image
  imageAlt = "Students collaborating outdoors",
  blur = "sm",
}) => {
  const blurClass = blurClassMap[blur];

  return (
    <section aria-label="Hero" className="relative isolate overflow-hidden">
      {/* Background image (absolute) */}
      <div className="absolute inset-0 -z-10">
        {/* Option A: Bundler-resolved img (recommended) */}
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`w-full h-full object-left ${blurClass} brightness-75`}
          loading="eager" // prioritize for LCP
          decoding="async"
        />

        {/* overlay for stronger contrast */}
        <div className="absolute inset-0 bg-black/40" aria-hidden />
      </div>

      {/* Content (above the image) */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-36 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="rounded-full bg-amber-200/20 text-amber-300 inline-block px-3 py-1 text-sm font-semibold mb-4">
            Open house • Admissions open for 2026
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg">
            {title}
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              to={ctaPrimaryHref}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-yellow-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              {ctaPrimaryLabel}
            </Link>

            <Link
              to={ctaSecondaryHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-4 py-3 text-sm font-medium text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {ctaSecondaryLabel}
            </Link>
          </div>

          <div
            className="mt-12 grid grid-cols-3 gap-6 sm:grid-cols-3 justify-center text-center"
            role="list"
            aria-label="School highlights"
          >
            <div role="listitem" className="space-y-1">
              <div className="text-2xl font-bold text-white">1:8</div>
              <div className="text-sm text-white/90">Student–teacher ratio</div>
            </div>

            <div role="listitem" className="space-y-1">
              <div className="text-2xl font-bold text-white">98%</div>
              <div className="text-sm text-white/90">
                University placement rate
              </div>
            </div>

            <div role="listitem" className="space-y-1">
              <div className="text-2xl font-bold text-white">30+</div>
              <div className="text-sm text-white/90">Clubs & activities</div>
            </div>
          </div>

          <div className="mt-14 flex justify-center">
            <a
              href="#about"
              className="flex items-center gap-2 text-sm text-white/90 hover:text-white focus:outline-none"
              aria-label="Scroll to about section"
            >
              <svg
                className="h-5 w-5 animate-bounce text-white/90"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M12 5v14M5 12l7 7 7-7"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Scroll to learn more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
