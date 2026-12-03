
"use client";

import dynamic from "next/dynamic";

import HeroOverlay from "./components/HeroOverlay";
import IntroLoader from "./components/introloader";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import WeeklyCube from "./components/weeklycube";

const TechWorld = dynamic(() => import("./components/TechWorld"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <IntroLoader />

      <main
        id="home"
        className="min-h-screen w-full overflow-x-clip bg-[#070B18] text-white"
      >
        <Navbar />

        {/* TECHWORLD HERO */}
        <section
          className="techworld-hero"
          aria-label="IETE technology road"
        >
          <TechWorld />
          <HeroOverlay />
          <div
            className="techworld-fade"
            aria-hidden="true"
          />
        </section>

        
        {/* WHO WE ARE */}
        {/* <section
          id="who-we-are"
          className="relative z-10 -mt-px bg-[#070B18] px-6 pb-16 pt-12 text-center sm:px-12 md:px-20"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-cyan-300/80">
            Who We Are
          </p>

          <h2 className="mt-5 font-[var(--font-heading)] text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            Advancing Technology.
            <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              Inspiring Innovation.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            The Institution of Electronics and Telecommunication Engineers
            (IETE), established in 1953, is a national professional body
            promoting excellence in Electronics, Telecommunication and
            Information Technology. At BIT Sindri, the IETE Students&apos;
            Forum was established in 2007 to connect learning with hands-on
            experience, collaboration and innovation.
          </p>

          <a
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-white sm:text-base"
          >
            Discover Our Story
            <span aria-hidden="true">→</span>
          </a>
        </section> */}

        {/* WEEKLY SEGMENT INTRO */}
        <section
          id="weekly-segment"
          className="relative overflow-hidden bg-[#050812] px-6 pb-14 pt-24 sm:pb-20 sm:pt-32"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-blue-400/60" />

                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-blue-300 sm:text-xs">
                  Discover · Learn · Grow
                </p>

                <span className="h-px w-7 bg-blue-400/60" />
              </div>

              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Weekly Segment
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                Fresh ideas, technology insights, and knowledge worth sharing.
                Explore what keeps our community learning and creating.
              </p>
            </div>
          </div>
        </section>

        {/* WEEKLY CUBE */}
        <WeeklyCube />

        {/* FOOTER */}
        <Footer />
      </main>
    </>
  );
}