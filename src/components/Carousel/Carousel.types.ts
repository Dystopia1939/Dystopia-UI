import { ReactNode, CSSProperties } from "react";


// --- Types (Inline for simplicity, or keep in Carousel.types.ts) ---
export type AnimationType = "slide" | "fade";
export type IndicatorType = "dots" | "numbers" | "none";
export type DotStyle = "all" | "limited";
export type NumberStyle = "current" | "fraction";
export type ArrowPosition = "sides" | "bottom" | "none";

export interface CarouselTheme {
  arrowColor?: string;
  dotColor?: string;
  dotActiveColor?: string;
  numberColor?: string;
  overlayColor?: string;
  backgroundColor?: string;
}

export interface CarouselProps {
  items: ReactNode[];
  animation?: AnimationType;
  indicatorType?: IndicatorType;
  dotStyle?: DotStyle;
  numberStyle?: NumberStyle;
  arrowPosition?: ArrowPosition;
  extraContent?: ReactNode;
  colors?: CarouselTheme;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
  style?: CSSProperties;
}