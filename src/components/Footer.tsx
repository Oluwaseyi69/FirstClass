// src/components/Footer.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

type FooterProps = {
  schoolName?: string;
  address?: string;
  phone?: string;
  email?: string;
  year?: number;
};

const Footer: React.FC<FooterProps> = ({
  schoolName = "FirstClass Schools",
  address = "Plot 12, Education Drive, YourCity, YourState",
  phone = "+234 800 000 0000",
  email = "info@firstclassschools.edu",
  year = new Date().getFullYear(),
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault();
    // NOTE: no network calls here (as requested).
    // This is a local-only stub — replace with API call later if needed.
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  }

  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand + short */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-amber-400 flex items-center justify-center font-bold text-slate-900">
                FC
              </div>
              <div>
                <div className="font-semibold text-lg">{schoolName}</div>
                <div className="text-sm text-slate-300">
                  Committed to excellent education
                </div>
              </div>
            </div>

            <address className="not-italic text-sm text-slate-300 leading-relaxed">
              {address}
              <div className="mt-2">
                Phone:{" "}
                <a
                  className="text-amber-300 hover:underline"
                  href={`tel:${phone}`}
                >
                  {phone}
                </a>
              </div>
              <div>
                Email:{" "}
                <a
                  className="text-amber-300 hover:underline"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              </div>
            </address>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links" className="text-sm">
            <h3 className="text-slate-200 font-semibold mb-3">Quick links</h3>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-white">
                  Admissions
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-white">
                  Academics
                </Link>
              </li>
              <li>
                <Link to="/staff" className="hover:text-white">
                  Staff
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Sitemap / Resources */}
          <div className="text-sm">
            <h3 className="text-slate-200 font-semibold mb-3">Resources</h3>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link to="/news" className="hover:text-white">
                  News & Announcements
                </Link>
              </li>
              <li>
                <Link to="/calendar" className="hover:text-white">
                  Academic Calendar
                </Link>
              </li>
              <li>
                <Link to="/policies" className="hover:text-white">
                  Policies
                </Link>
              </li>
              <li>
                <Link to="/downloads" className="hover:text-white">
                  Downloads
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Social */}
          <div>
            <h3 className="text-slate-200 font-semibold mb-3">Stay informed</h3>

            {!subscribed ? (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <label htmlFor="newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter"
                  type="email"
                  inputMode="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-3 py-2 rounded-md bg-slate-800 placeholder:text-slate-400 text-slate-100 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-amber-400 text-slate-900 font-semibold hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <div className="text-sm text-amber-300">
                Thanks — you’re subscribed (local-only).
              </div>
            )}

            <div className="mt-6">
              <h4 className="text-slate-200 font-semibold mb-2">Follow us</h4>
              <div className="flex items-center gap-3">
                {/* Social icons (links left as #; replace with real URLs) */}
                <a
                  href="#"
                  aria-label="Follow on Facebook"
                  className="text-slate-300 hover:text-white"
                >
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-2.9h2.2V9.1c0-2.2 1.3-3.4 3.3-3.4.96 0 1.97.17 1.97.17v2.2h-1.12c-1.1 0-1.44.68-1.44 1.38v1.65h2.45l-.39 2.9h-2.06v7A10 10 0 0022 12z" />
                  </svg>
                </a>

                <a
                  href="#"
                  aria-label="Follow on Twitter/X"
                  className="text-slate-300 hover:text-white"
                >
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M8.29 20.25c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36 0-.54A8.36 8.36 0 0022 5.92a8.19 8.19 0 01-2.36.65 4.14 4.14 0 001.82-2.28 8.27 8.27 0 01-2.6.99 4.13 4.13 0 00-7.03 3.76A11.72 11.72 0 013 4.79a4.13 4.13 0 001.28 5.51 4.07 4.07 0 01-1.87-.52v.05a4.13 4.13 0 003.31 4.05 4.1 4.1 0 01-1.86.07 4.13 4.13 0 003.85 2.86A8.29 8.29 0 012 18.58a11.68 11.68 0 006.29 1.84" />
                  </svg>
                </a>

                <a
                  href="#"
                  aria-label="Follow on Instagram"
                  className="text-slate-300 hover:text-white"
                >
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.2A3.8 3.8 0 1015.8 12 3.8 3.8 0 0012 8.2zM17.5 6.1a.9.9 0 11-.9-.9.9.9 0 01.9.9z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* bottom row */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © {year} {schoolName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-slate-300">
            <Link to="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link to="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
