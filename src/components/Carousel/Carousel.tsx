"use client";

import { useState, useEffect, ReactNode, CSSProperties } from "react";
import { CarouselProps } from "./Carousel.types";

export function Carousel({
  items,
  animation = "slide",
  indicatorType = "dots",
  dotStyle = "all",
  numberStyle = "current",
  arrowPosition = "sides",
  extraContent,
  colors = {},
  autoPlay = false,
  interval = 4000,
  className = "",
  style,
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const total = items.length;

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [autoPlay, interval, index]);

  // --- Sub-Components ---

  // 1. Sleeker Arrow Button
  const ArrowButton = ({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={`
        transition-all duration-200 hover:opacity-100 active:scale-90 hover:cursor-pointer
        ${arrowPosition === "sides"
          ? "absolute top-1/2 -translate-y-1/2 z-30 h-full w-14 flex items-center justify-center"
          : "p-1.5 opacity-80"
        } 
        ${arrowPosition === "sides" &&
        (dir === "left"
          ? "hover:bg-gradient-to-r hover:from-black/20 hover:to-black/0"
          : "hover:bg-gradient-to-l hover:from-black/20 hover:to-black/0")
        }
        ${dir === "left" ? "left-0" : "right-0"}
      `}
      style={{ color: colors.arrowColor || "white" }}
    >
      {dir === "left" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
      )}
    </button>
  );

  // 2. Tighter Indicators
  const Indicators = () => {
    if (indicatorType === "none") return null;

    const renderDots = () => {
      let dotsToRender = items.map((_, i) => i);
      if (dotStyle === "limited" && total > 5) {
        const start = Math.max(0, Math.min(index - 2, total - 5));
        dotsToRender = dotsToRender.slice(start, start + 5);
      }
      return (
        <div className="flex items-center gap-1.5 px-1"> {/* Reduced gap */}
          {dotsToRender.map((i) => {
            const isEdge = dotStyle === "limited" && (i === index - 2 || i === index + 2);
            return (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`rounded-full transition-all duration-300 hover:cursor-pointer
                  ${i === index ? "w-2 h-2 scale-110" : "w-1.5 h-1.5 opacity-40 hover:opacity-100"}
                  ${isEdge ? "scale-75 opacity-20" : ""}
                `}
                style={{ backgroundColor: i === index ? colors.dotActiveColor || "white" : colors.dotColor || "gray" }}
              />
            );
          })}
        </div>
      );
    };

    return (
      <div className="flex items-center justify-center">
        {indicatorType === "dots" && renderDots()}
        {indicatorType === "numbers" && (
          <span className="text-xs font-medium tracking-tighter opacity-90 px-1" style={{ color: colors.numberColor || "white" }}>
            {numberStyle === "current" ? index + 1 : `${index + 1}/${total}`}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className={`relative flex flex-col w-full overflow-hidden group ${className}`} style={style}>

      {/* --- Viewport --- */}
      <div className="relative w-full flex-1 overflow-hidden">

        {/* Overlay */}
        {colors.overlayColor && (
          <div className="absolute inset-0 z-10 pointer-events-none" style={{ backgroundColor: colors.overlayColor }} />
        )}

        {/* Extra Content Layer */}
        {extraContent && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
            <div className="pointer-events-auto">{extraContent}</div>
          </div>
        )}

        {/* --- CONTROLS LOGIC START --- */}

        {/* CASE 1: Arrows on Sides, Indicators separate at bottom */}
        {arrowPosition === "sides" && (
          <>
            <ArrowButton dir="left" onClick={prev} />
            <ArrowButton dir="right" onClick={next} />

            {indicatorType !== "none" && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
                <Indicators />
              </div>
            )}
          </>
        )}

        {/* CASE 2: Slim Bottom Controls */}
        {arrowPosition === "bottom" && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 bg-black/25 backdrop-blur-sm px-1.5 py-0.5 rounded-full border border-white/5 shadow-sm">
            <ArrowButton dir="left" onClick={prev} />
            {indicatorType !== "none" && <Indicators />}
            <ArrowButton dir="right" onClick={next} />
          </div>
        )}

        {/* CASE 3: No Arrows (Only Indicators) */}
        {arrowPosition === "none" && indicatorType !== "none" && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
            <Indicators />
          </div>
        )}

        {/* --- CONTROLS LOGIC END --- */}

        {/* Slides Track */}
        <div
          className={`relative w-full h-full ${animation === 'fade' ? '' : 'flex transition-transform duration-500 ease-out'}`}
          style={animation === 'slide' ? { transform: `translateX(-${index * 100}%)` } : {}}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className={`w-full min-w-full h-full flex-shrink-0 
                ${animation === 'fade'
                  ? `absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100 z-1' : 'opacity-0 z-0'}`
                  : ''
                }`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}