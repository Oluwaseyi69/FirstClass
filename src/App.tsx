// import React, { JSX } from "react";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import NotFound from "./pages/NotFound";
// import Header from "./components/Header";
// import Navbar from "./components/Navbar";
// import Hero from "./pages/Hero";
// import Welcome from "./components/Welcome";
// import Awards from "./components/Award";
// import Footer from "./components/Footer";
// import Contact from "./pages/Contact";

// export default function App(): JSX.Element {
//   return (
//     <div className="min-h-screen bg-white text-gray-900">
//       <Navbar />
//       <Hero />

//       <main id="index" className="max-w-6xl mx-auto p-4">
//         <Routes>
//           <Route path="/" element={<Welcome />} />

//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />

//           <Route path="*" element={<NotFound />} />
//         </Routes>
//         <Awards />
//         <About />
//       </main>
//       <Footer />
//     </div>
//   );
// }

// src/App.tsx
import React, { JSX } from "react";
import { Routes, Route } from "react-router-dom";
import Welcome from "./components/Welcome";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Hero from "./pages/Home"; // or ../pages/Hero if that's where yours is
import Awards from "./components/Award";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";

export default function App(): JSX.Element {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navbar />

      {/* Routes control which page content appears between Navbar and Footer */}
      <main className="flex-grow">
        <Routes>
          {/* Home page: render Hero + Welcome + Awards (only on home) */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <div className="max-w-6xl mx-auto p-4">
                  <Welcome />
                  <Awards />
                  <About />
                </div>
              </>
            }
          />

          {/* About page */}
          <Route
            path="/about"
            element={
              <div className="max-w-6xl mx-auto p-4">
                <About />
              </div>
            }
          />

          {/* Contact page: only Navbar + Contact + Footer */}
          <Route
            path="/contact"
            element={
              <div className="max-w-6xl mx-auto p-4">
                <Contact />
              </div>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="max-w-6xl mx-auto p-4">
                <NotFound />
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
