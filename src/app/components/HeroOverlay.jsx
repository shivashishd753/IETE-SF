"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroOverlay() {
  const [visible, setVisible] = useState(false);
  const [actionsVisible, setActionsVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className="hero-overlay"
      data-visible={visible}
      data-actions-visible={actionsVisible}
    >
      <div
        className="hero-logo-stage"
        aria-label="IETE Students’ Forum, BIT Sindri"
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && event.propertyName === "opacity") {
            setActionsVisible(true);
          }
        }}
      >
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

      <div className="hero-actions" aria-label="Featured links">
        <a
          className="hero-action hero-action-primary"
          href="https://techudbhav.ietebit.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="hero-action-indicator" aria-hidden="true" />
          <span>Tech Udbhav</span>
          <span className="hero-action-arrow" aria-hidden="true">↗</span>
        </a>
        <a
          className="hero-action"
          href="https://induction.ietebit.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="hero-action-indicator" aria-hidden="true" />
          <span>Induction Form</span>
          <span className="hero-action-arrow" aria-hidden="true">↗</span>
        </a>
      </div>

    </div>
  );
}

