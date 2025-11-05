// src/components/Welcome.tsx
import React from "react";

/**
 * Recommended: put your image at src/assets/Images/welcome.jpg
 * If you prefer the public folder, pass imageSrc="/assets/Images/welcome.jpg"
 */
// If you place the image in src, import it here (uncomment the line below)
import welcomeImg from "../assets/Images/5740648.jpg";

type WelcomeProps = {
  imageSrc?: string; // default uses imported image if available
  imageAlt?: string;
  // You can override any text via props if you want; defaults are the provided copy
  eyebrow?: string;
  title?: string;
  paragraph?: string;
  features?: string[];
};

const defaultFeatures = [
  "Learning program with after-school",
  "Positive learning environment",
  "Learning through play",
];

const Welcome: React.FC<WelcomeProps> = ({
  // If you imported the image above, change the default to welcomeImg
  imageSrc = welcomeImg,
  imageAlt = "Children learning together on campus",
  eyebrow = "WELCOME",
  title = "Quality Children Education",
  paragraph = `Education is not an end in itself. It is a means to an end- the making of a total, independent and self- sufficient man balanced in body, soul and spirit.

Such process should, by necessity, embrace true commitment and hardworking, transmit courtesy and cultural discipline and be guided by divine instructions.`,
  features = defaultFeatures,
}) => {
  return (
    <section aria-labelledby="welcome-title" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* LEFT: Image (fills left column) */}
          <div className="w-full h-64 md:h-[520px] rounded-lg overflow-hidden shadow-lg">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 group-hover:brightness-90"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* RIGHT: Content */}
          <div className="text-gray-900">
            <p className="text-sm font-semibold text-amber-600 tracking-wider mb-3">
              {eyebrow}
            </p>

            <h2
              id="welcome-title"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight mb-4"
            >
              {title}
            </h2>

            <div className="prose prose-sm sm:prose-base max-w-none text-gray-700">
              {/* Paragraph may contain line breaks; preserve them */}
              {paragraph.split("\n\n").map((para, idx) => (
                <p key={idx} className="mb-3">
                  {para}
                </p>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg
                    className="flex-shrink-0 h-5 w-5 text-amber-500 mt-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 00-1.414 0L9 11.586 6.707 9.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l7-7a1 1 0 000-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-gray-800">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
