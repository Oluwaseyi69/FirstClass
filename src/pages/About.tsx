// src/pages/About.tsx
import React, { JSX } from "react";
import { Link } from "react-router-dom";
// Recommended: place images in src/assets/Images and import them
// import aboutHero from "../assets/Images/about-hero.jpg";
// import teacherImg from "../assets/Images/teacher.jpg";

const values = [
  {
    title: "Respect",
    desc: "We cultivate mutual respect, kindness and dignity across our community.",
  },
  {
    title: "Excellence",
    desc: "We pursue high standards in teaching, learning and character formation.",
  },
  {
    title: "Integrity",
    desc: "We act honestly and responsibly in all our relationships.",
  },
  {
    title: "Creativity",
    desc: "We encourage curiosity, problem solving and creative expression.",
  },
  {
    title: "Community",
    desc: "We partner with families to nurture every child’s potential.",
  },
  {
    title: "Resilience",
    desc: "We teach grit, persistence and a growth mindset.",
  },
];

export default function About(): JSX.Element {
  return (
    <main className="bg-white text-slate-900">
      {/* HERO / BANNER */}
      <header
        role="banner"
        className="relative overflow-hidden bg-gray-50"
        aria-labelledby="about-hero-title"
      >
        {/* Full-bleed background image technique: centered w-screen */}
        <div className="absolute inset-0 left-1/2 transform -translate-x-1/2 w-screen h-full -z-10">
          {/* Option A: imported image */}
          {/* <img src={aboutHero} alt="School campus" className="w-full h-full object-cover object-center brightness-75" /> */}

          {/* Option B: public image path (uncomment if used) */}
          {/* <img src="/assets/Images/about-hero.jpg" alt="School campus" className="w-full h-full object-cover object-center brightness-75" /> */}

          {/* If you don't want an image, the background stays neutral */}
          <div className="hidden" />
          <div
            className="absolute inset-0 bg-gradient-to-b from-white/80 to-white/90"
            aria-hidden
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <p className="inline-block rounded-full bg-amber-100 text-amber-700 px-3 py-1 text-sm font-semibold mb-4">
              About FirstClass Schools
            </p>

            <h1
              id="about-hero-title"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
            >
              An education that forms the whole child — intellectually, morally
              and spiritually
            </h1>

            <p className="mt-6 text-lg text-slate-700">
              At FirstClass Schools we believe education is more than knowledge
              — it’s the deliberate shaping of character, competence and
              compassion. We combine strong academics with a warm community and
              a rich co-curricular program to prepare young people for a life of
              purpose.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400"
              >
                Admissions & Visits
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* MISSION + VISION */}
      <section
        aria-labelledby="mission-vision-title"
        className="mx-auto max-w-7xl px-6 py-12 md:py-16"
      >
        <h2 id="mission-vision-title" className="sr-only">
          Mission and Vision
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <article className="rounded-lg bg-white/80 p-6 shadow-sm border border-slate-100">
            <h3 className="text-xl font-semibold text-slate-900">
              Our Mission
            </h3>
            <p className="mt-3 text-slate-700 leading-relaxed">
              Education is not an end in itself. It is a means to an end- the
              making of a total, independent and self- sufficient man balanced
              in body, soul and spirit. Such process should, by necessity,
              embrace true commitment and hardworking, transmit courtesy and
              cultural discipline and be guided by divine instructions.
            </p>

            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              <li>• Foster a love of learning and critical thinking</li>
              <li>• Encourage moral character and civic responsibility</li>
              <li>• Provide a safe, stimulating and supportive environment</li>
              <li>
                • Support each child’s unique talents through individualized
                care
              </li>
            </ul>
          </article>

          <article className="rounded-lg bg-white/80 p-6 shadow-sm border border-slate-100">
            <h3 className="text-xl font-semibold text-slate-900">Our Vision</h3>
            <p className="mt-3 text-slate-700 leading-relaxed">
              Our vision is to employ sound educational experience as a tool for
              nurturing and developing talented young minds into highly
              competitive academic giants in various fields of human endeavor.
            </p>

            <p className="mt-4 text-sm text-slate-600">
              We envision graduates who are innovative, ethically-grounded and
              equipped to pursue lifelong learning.
            </p>
          </article>
        </div>
      </section>

      {/* CORE VALUES */}
      <section
        aria-labelledby="values-title"
        className="bg-slate-50 py-10 md:py-16"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2
            id="values-title"
            className="text-2xl font-extrabold text-slate-900"
          >
            Core Values
          </h2>
          <p className="mt-2 text-slate-600 max-w-2xl">
            These principles guide everything we do — in classrooms, sports and
            community life.
          </p>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {values.map((v) => (
              <li
                key={v.title}
                className="rounded-lg border border-slate-100 bg-white p-4 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{v.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HISTORY / TIMELINE */}
      <section
        aria-labelledby="history-title"
        className="mx-auto max-w-7xl px-6 py-12 md:py-16"
      >
        <h2
          id="history-title"
          className="text-2xl font-extrabold text-slate-900"
        >
          Our Story
        </h2>
        <p className="mt-3 text-slate-600 max-w-3xl">
          Founded with a conviction that children flourish when given love,
          discipline and opportunity, FirstClass Schools has grown from a small
          community school to a respected institution known for pedagogical
          excellence and strong pastoral care.
        </p>

        <ol className="mt-8 space-y-6 border-l border-slate-200 pl-4">
          <li>
            <div className="text-sm font-semibold text-amber-600">2009</div>
            <div className="mt-1 text-sm text-slate-700">
              Founded by a group of educators committed to child-centred
              learning.
            </div>
          </li>
          <li>
            <div className="text-sm font-semibold text-amber-600">2014</div>
            <div className="mt-1 text-sm text-slate-700">
              Recognized for excellence in student welfare and community
              engagement.
            </div>
          </li>
          <li>
            <div className="text-sm font-semibold text-amber-600">2019</div>
            <div className="mt-1 text-sm text-slate-700">
              Awarded Outstanding School of the Year by W-Global Research
              Centre.
            </div>
          </li>
          <li>
            <div className="text-sm font-semibold text-amber-600">2022</div>
            <div className="mt-1 text-sm text-slate-700">
              Expanded programs to include STEM labs and after-school
              enrichment.
            </div>
          </li>
        </ol>
      </section>

      {/* STATS */}
      <section
        aria-labelledby="impact-title"
        className="bg-amber-50 py-10 md:py-16"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2
            id="impact-title"
            className="text-2xl font-extrabold text-slate-900"
          >
            Impact & Key Metrics
          </h2>

          <dl className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="rounded-lg bg-white p-6 text-center shadow-sm">
              <dt className="text-3xl font-extrabold text-amber-600">1:8</dt>
              <dd className="mt-1 text-sm text-slate-600">
                Student–teacher ratio
              </dd>
            </div>

            <div className="rounded-lg bg-white p-6 text-center shadow-sm">
              <dt className="text-3xl font-extrabold text-amber-600">98%</dt>
              <dd className="mt-1 text-sm text-slate-600">
                University placement rate
              </dd>
            </div>

            <div className="rounded-lg bg-white p-6 text-center shadow-sm">
              <dt className="text-3xl font-extrabold text-amber-600">30+</dt>
              <dd className="mt-1 text-sm text-slate-600">
                Clubs & activities
              </dd>
            </div>

            <div className="rounded-lg bg-white p-6 text-center shadow-sm">
              <dt className="text-3xl font-extrabold text-amber-600">20+</dt>
              <dd className="mt-1 text-sm text-slate-600">Years of service</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* LEADERS / CTA */}
      <section
        aria-labelledby="leadership-title"
        className="mx-auto max-w-7xl px-6 py-12 md:py-16"
      >
        <h2
          id="leadership-title"
          className="text-2xl font-extrabold text-slate-900"
        >
          Leadership & Team
        </h2>
        <p className="mt-3 text-slate-600 max-w-3xl">
          Our team brings deep experience in education and student development.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Simple team cards — replace images if available */}
          {["Headteacher", "Academic Lead", "Pastoral Lead", "Admissions"].map(
            (role, i) => (
              <div
                key={role}
                className="rounded-lg bg-white p-4 shadow-sm text-center"
              >
                {/* Uncomment and replace with imported image if available */}
                {/* <img src={teacherImg} alt={`${role} photo`} className="mx-auto h-24 w-24 object-cover rounded-full" /> */}
                <div className="mx-auto h-24 w-24 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-semibold text-lg">
                  {role
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>

                <div className="mt-3 font-semibold text-slate-900">
                  {role === "Headteacher" ? "Mrs. A. Example" : role}
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Short bio or credential highlights go here.
                </div>
              </div>
            )
          )}
        </div>

        <div className="mt-8 flex items-center gap-4">
          <Link
            to="/admissions"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Visit Admissions
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none"
          >
            Contact the team
          </Link>
        </div>
      </section>
    </main>
  );
}
