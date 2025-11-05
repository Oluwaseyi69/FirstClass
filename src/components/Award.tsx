// src/components/Awards.tsx
import React, { JSX } from "react";

export default function Awards(): JSX.Element {
  return (
    <section
      aria-labelledby="awards-heading"
      className="bg-white py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="awards-heading" className="sr-only">
          Awards & highlights
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12 items-start">
          {/* LEFT - National Awards (wider column) */}
          <div className="flex gap-6">
            {/* Icon (left) */}
            <div className="flex-shrink-0">
              <svg
                className="h-12 w-12 text-emerald-500"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M12 2l2.39 4.847L19 8.09l-3.5 3.41.826 5.33L12 15.99 7.674 16.83 8.5 11.5 5 8.09l4.61-1.243L12 2z"
                  fill="currentColor"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="opacity-30"
                />
              </svg>
            </div>

            {/* Text */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800">
                National Awards
              </h3>

              <p className="mt-3 text-sm md:text-base text-gray-700 font-medium">
                Outstanding School of the Year Award 2019 by W-Global Research
                Centre
              </p>

              <ul className="mt-4 space-y-2 text-sm text-gray-600 list-inside">
                <li>
                  * Winner as distinguished School for Holistic Education Award
                  in 2020 by Int'l Education Submit and Awards (India).
                </li>
                <li>
                  * Best school in Osun State by Kick Aids and Child’s Spacing
                  organization (2014).
                </li>
                <li>
                  * ISERH winner in 2014 & 2015 for “Aspiring the best”
                  competition.
                </li>
                <li>
                  * ISERH 2017 Spelling Bee, Nigeria — Meritorious awards and
                  national placements.
                </li>
                <li>
                  * Second runner up in Scripps National Spelling Bee 2017
                  (regional).
                </li>
                <li>* 3rd in Osun state inter-state Spelling Bee (2017).</li>
                <li>
                  * ISERH winner of 2018 in “Aspiring the best” competition
                  (Nigeria).
                </li>
                <li>
                  * Many other academic and co-curricular awards recognizing
                  excellence and community development.
                </li>
              </ul>
            </div>
          </div>

          {/* MIDDLE - Best Teachers */}
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              <svg
                className="h-12 w-12 text-slate-500"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M12 2L4 6v6c0 5 4 9 8 9s8-4 8-9V6l-8-4z"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="currentColor"
                />
                <path
                  d="M8 10h8"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800">
                Best Teachers
              </h4>
              <p className="mt-3 text-sm text-gray-600">
                Our vision is to employ sound educational experience as a tool
                for nurturing and developing talented young minds into highly
                competitive academic achievers across many fields. We recruit
                experienced educators and invest in continuous professional
                development.
              </p>
            </div>
          </div>

          {/* RIGHT - Many Courses */}
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0 -mt-1">
              <svg
                className="h-12 w-12 text-slate-500 mb-16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <rect
                  x="3"
                  y="6"
                  width="18"
                  height="12"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M7 10l3 3 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800">
                Many Courses
              </h4>
              <p className="mt-3 text-sm text-gray-600">
                Providing sound and qualitative experiences using the best
                available human and material resources — a broad curriculum with
                extra-curricular enrichment, computer science, STEM, arts and
                sports.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
