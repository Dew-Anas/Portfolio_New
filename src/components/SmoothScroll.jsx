
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  useEffect(() => {
    // Respect user's accessibility preference
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (mediaQuery.matches) return;

    // Initialize premium smooth scrolling
    const lenis = new Lenis({
      autoRaf: true,

      // Smoothness
      lerp: 0.08,
      duration: 1.2,
      smoothWheel: true,

      // Keep native touch scrolling on mobile
      syncTouch: false,

      // Scroll behavior
      wheelMultiplier: 1,
      touchMultiplier: 1,

      // Accessibility and navigation
      anchors: {
        offset: -80,
      },
    });

    // Cleanup when component unmounts
    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
