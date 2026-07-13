import React from "react";

export const GridLines: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle tech background grid pattern */}
      <div className="absolute inset-0 tech-grid-pattern opacity-[0.25]"></div>

      {/* Radiant glow overlays for ambient tech styling */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px]"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-tech-blue/5 blur-[150px]"></div>

      {/* Structural technical vertical line markers */}
      <div className="absolute inset-0 flex justify-between max-w-7xl mx-auto px-4 md:px-8">
        <div className="w-[1px] h-full bg-grid-line"></div>
        <div className="w-[1px] h-full bg-grid-line hidden sm:block"></div>
        <div className="w-[1px] h-full bg-grid-line hidden md:block"></div>
        <div className="w-[1px] h-full bg-grid-line hidden lg:block"></div>
        <div className="w-[1px] h-full bg-grid-line"></div>
      </div>
    </div>
  );
};
