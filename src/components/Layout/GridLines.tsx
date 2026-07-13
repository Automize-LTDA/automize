import React from "react";

export const GridLines: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle tech background grid pattern */}
      <div className="absolute inset-0 tech-grid-pattern opacity-[0.25]"></div>

      {/* Radiant glow overlays for ambient tech styling (Optimized for performance) */}
      <div 
        className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(182, 255, 59, 0.07) 0%, transparent 60%)" }}
      ></div>
      <div 
        className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(59, 130, 246, 0.07) 0%, transparent 60%)" }}
      ></div>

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
