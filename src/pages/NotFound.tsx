import React, { JSX } from "react";
import { Link } from "react-router-dom";

export default function NotFound(): JSX.Element {
  return (
    <section>
      <h1 className="text-2xl font-semibold">404 — Page not found</h1>
      <p className="mt-2">
        Return{" "}
        <Link to="/" className="text-blue-600 underline">
          home
        </Link>
        .
      </p>
    </section>
  );
}
