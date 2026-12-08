import React, { useRef, useState } from "react";
import Image from "@/components/ui/Image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function BeforeAfterScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPosition, setSliderPosition] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Split percentage driven by scroll: holds at 50% initially, then slides to 100% After (0%)
  const scrollSplitPercent = useTransform(scrollYProgress, [0, 0.3, 1], [50, 50, 0]);

  const updateSlider = (clientX: number, currentTarget: HTMLDivElement) => {
    const rect = currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateSlider(e.clientX, e.currentTarget);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      updateSlider(e.touches[0].clientX, e.currentTarget);
    }
  };

  const handleMouseLeave = () => {
    setSliderPosition(null);
  };

  return (
    <section
      id="transformation"
      ref={containerRef}
      className="relative h-[160vh] sm:h-[190vh] lg:h-[220vh] bg-[#1C1B18] text-[#F9F8F3]"
    >
      <div className="sticky top-0 min-h-[100dvh] h-[100dvh] w-full flex flex-col justify-between pt-20 pb-5 sm:pt-24 sm:pb-8 lg:pt-28 lg:pb-10 px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <div className="mx-auto max-w-7xl w-full text-center z-20">
          <p className="eyebrow text-[#C5A880]">07 · Transformation Story</p>
          <h2 className="display-1 mt-1 sm:mt-2 text-[#F9F8F3]">From Blueprint to Living Space</h2>
          <p className="mt-2 sm:mt-3 text-[#F9F8F3]/70 max-w-xl mx-auto text-xs sm:text-base text-center leading-relaxed">
            Scroll to reveal the architectural transformation of a signature residence.
          </p>
        </div>

        {/* Before / After Viewport Container */}
        <div
          data-cursor="SLIDE"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchMove}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseLeave}
          className="relative flex-1 my-3 sm:my-8 w-full max-w-6xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[#C5A880]/30 select-none cursor-ew-resize touch-none"
        >
          {/* AFTER Image (Bottom Layer) */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/hero-living.jpg"
              alt="Completed luxury living room residence"
              fill
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-cover"
            />
            <div className="absolute top-3 right-3 sm:top-6 sm:right-6 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#1C1B18]/80 backdrop-blur-md border border-[#F9F8F3]/15 text-[9px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[#C5A880]">
              AFTER
            </div>
          </div>

          {/* BEFORE Blueprint/Structure Layer (Clipped Top Layer) */}
          <motion.div
            style={{
              clipPath: useTransform(
                scrollSplitPercent,
                (val) => `inset(0 ${100 - (sliderPosition ?? val)}% 0 0)`
              ),
            }}
            className="absolute inset-0 w-full h-full bg-[#141312]"
          >
            <Image
              src="/images/raw_structure.png"
              alt="Initial raw structure and joinery layout"
              fill
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-cover grayscale contrast-125 brightness-75"
            />
            {/* SVG Blueprint Grid Overlay */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `linear-gradient(to right, #C5A880 1px, transparent 1px), linear-gradient(to bottom, #C5A880 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute top-3 left-3 sm:top-6 sm:left-6 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#1C1B18]/80 backdrop-blur-md border border-[#F9F8F3]/15 text-[9px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[#F9F8F3]/80">
              <span className="hidden sm:inline">BEFORE · ARCHITECTURAL SCHEMATIC</span>
              <span className="sm:hidden">BEFORE</span>
            </div>
          </motion.div>

          {/* Split Slider Line Indicator */}
          <motion.div
            style={{
              left: useTransform(
                scrollSplitPercent,
                (val) => `${sliderPosition ?? val}%`
              ),
            }}
            className="absolute top-0 bottom-0 w-1 bg-[#C5A880] shadow-[0_0_15px_#C5A880] z-30 pointer-events-none -translate-x-1/2 flex items-center justify-center"
          >
            <div className="w-8 h-8 rounded-full bg-[#C5A880] text-[#1C1B18] flex items-center justify-center font-bold text-xs shadow-lg">
              ↔
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mx-auto max-w-6xl w-full flex justify-between items-center z-20 text-xs text-[#F9F8F3]/50">
          <span className="hidden sm:inline">0% · SCHEMATIC</span>
          <span className="uppercase tracking-wider sm:tracking-widest text-[#C5A880] text-center">
            <span className="hidden sm:inline">DRAG OR SCROLL TO COMPARE</span>
            <span className="sm:hidden">SWIPE OR SCROLL</span>
          </span>
          <span className="hidden sm:inline">100% · COMPLETED</span>
        </div>
      </div>
    </section>
  );
}
