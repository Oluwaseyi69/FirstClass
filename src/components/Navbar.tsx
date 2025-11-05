// src/components/Navbar.tsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./Button";
import logo from "../assets/Images/firstclass.png";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/admissions", label: "Admissions" },
  //   { to: "/academics", label: "Academics" },
  { to: "/", label: "E-Portal" },

  { to: "/staff", label: "Staff" },
  { to: "/events", label: "Events" },
  { to: "/contact", label: "Contact" },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false); // mobile menu toggle
  const [q, setQ] = useState(""); // site search (navigates to /search)
  const navigate = useNavigate();

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = (q ?? "").trim();
    if (!trimmed) {
      navigate("/search");
      return;
    }
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <header className="bg-ivoryWhite shadow-sm">
      <div className="w-full px-6">
        <nav
          className="flex items-center justify-between h-16 w-full"
          aria-label="Primary"
        >
          {/* Logo (SPA Link) */}
          <Link
            to="/"
            aria-label="FirstClass Schools home"
            className="flex items-center gap-3 focus:outline-none"
          >
            <img
              src={logo}
              alt="FirstClass Schools logo"
              className="h-8 sm:h-10 md:h-12 w-auto object-contain -ml-2"
            />
            <span className="sr-only">FirstClass Schools</span>
          </Link>

          {/* Desktop search (hidden on small screens) */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center flex-1 max-w-xl mx-6"
            role="search"
            aria-label="Site search"
          >
            <label htmlFor="desktop-search" className="sr-only">
              Search
            </label>
            <div className="relative w-full">
              {/* <input
                id="desktop-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search news, staff, admissions..."
                className="w-full border border-royalBlue/10 rounded-full px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-royalGold/30 transition"
                aria-label="Search"
              /> */}
              {/* <svg
                className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-royalBlue/60 pointer-events-none"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M21 21l-4.35-4.35"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="11"
                  cy="11"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg> */}

              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-royalBlue text-white text-sm hover:bg-royalGold focus:outline-none focus:ring-2 focus:ring-royalGold/40"
                aria-label="Search"
              >
                Search
              </button>
            </div>
          </form>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center space-x-6 text-royalBlue">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-yellow-700 transition">
                  {link.label}
                </Link>
              </li>
            ))}

            {/* CTA: Apply */}
            <li>
              <Button
                onClick={() => navigate("/admissions/apply")}
                className="px-3 py-1 rounded-md bg-royalBlue text-white hover:bg-royalGold transition"
                title="Apply"
              >
                Apply
              </Button>
            </li>
          </ul>

          {/* Mobile actions */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((s) => !s)}
              className="p-2 rounded-lg mr-2 hover:bg-royalBlue/5 transition focus:outline-none focus:ring-2 focus:ring-royalBlue/30"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                className="text-royalBlue"
              >
                <path
                  d={open ? "M6 18L18 6M6 6l12 12" : "M3 6h18M3 12h18M3 18h18"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden ${
          open ? "block" : "hidden"
        } border-t border-royalBlue/10`}
      >
        <div className="px-6 py-4 space-y-3">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Mobile search"
            className="mb-2"
          >
            <label htmlFor="mobile-search" className="sr-only">
              Search the site
            </label>
            <div className="relative">
              <input
                id="mobile-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search news, staff, admissions..."
                className="w-full border border-royalBlue/10 rounded-full px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-royalGold/30 transition"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-royalBlue text-white text-sm hover:bg-royalGold focus:outline-none focus:ring-2 focus:ring-royalGold/40"
              >
                Search
              </button>
            </div>
          </form>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block py-2 hover:text-royalGold transition"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-2">
            <Button
              onClick={() => {
                setOpen(false);
                navigate("/admissions/apply");
              }}
              className="w-full"
            >
              Apply
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
