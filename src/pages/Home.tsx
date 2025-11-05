import React, { JSX } from "react";
import Hero from "./Hero";

export default function Home(): JSX.Element {
  return (
    <section>
      {/* <h1 className="text-3xl font-semibold">Welcome — FirstClass Schools</h1>
      <p className="mt-4 text-yellow-700 ">This is the starter home page.</p> */}
      <Hero />
    </section>
  );
}
