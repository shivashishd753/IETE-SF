"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="hero-overlay" data-visible={visible}>
      <div className="hero-logo-stage" aria-label="IETE Students’ Forum, BIT Sindri">
        <span className="hero-logo-orbit hero-logo-orbit-one" aria-hidden="true" />
        <span className="hero-logo-orbit hero-logo-orbit-two" aria-hidden="true" />
        <span className="hero-logo-platform" aria-hidden="true" />
        <span className="hero-logo-glow" aria-hidden="true" />
        <Image
          src="/iete-3d.svg"
          alt="IETE — The Institution of Electronics and Telecommunication Engineers"
          width={1500}
          height={1500}
          unoptimized
          draggable={false}
          className="hero-3d-logo"
        />
      </div>

      <a href="#who-we-are" className="hero-scroll-hint">
        <span>Scroll to explore</span>
        <span className="hero-scroll-arrow" aria-hidden="true">↓</span>
      </a>
    </div>
  );
}

