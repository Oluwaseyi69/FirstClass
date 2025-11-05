import React, { JSX } from "react";
import { Link } from "react-router-dom";

export default function Header(): JSX.Element {
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/"
          aria-label="FirstClass Schools home"
          className="flex items-center gap-3"
        >
          <div className="h-10 w-10 rounded bg-yellow-400 flex items-center justify-center font-bold">
            FS
          </div>
          <span className="font-semibold">FirstClass Schools</span>
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex gap-4">
            <li>
              <Link to="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
