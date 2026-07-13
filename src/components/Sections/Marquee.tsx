import React from "react";

export const Marquee: React.FC = () => {
  const words = [
    "SITES QUE VENDEM",
    "SISTEMAS QUE ORGANIZAM",
    "AUTOMAÇÕES QUE ECONOMIZAM TEMPO",
    "EXPERIÊNCIAS DIGITAIS SOB MEDIDA",
  ];

  // Repeat twice for smooth loop wrap
  const repeatedWords = [...words, ...words, ...words];

  return (
    <div className="w-full bg-bg-secondary border-b border-grid-line py-8 md:py-12 overflow-hidden relative z-10 select-none">
      {/* Decorative vertical bounds */}
      <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-grid-line"></div>
      <div className="absolute right-4 top-0 bottom-0 w-[1px] bg-grid-line"></div>

      <div className="flex whitespace-nowrap overflow-hidden">
        <div className="flex gap-16 animate-marquee">
          {repeatedWords.map((word, index) => (
            <div
              key={index}
              className="flex items-center gap-6 text-xl md:text-3xl font-display font-bold tracking-wider text-text-primary"
            >
              <span className={index % 2 === 0 ? "text-accent" : "text-text-primary"}>
                {word}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
