// components/SmoothScroll.jsx
"use client";

import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,        // Smoothness intensity (lower = smoother/slower)
        duration: 1.5,    // Scroll animation duration in seconds
        smoothWheel: true // Enables smooth scrolling for mouse wheels
      }}
    >
      {children}
    </ReactLenis>
  );
}
