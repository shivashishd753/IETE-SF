
// "use client";

// import { useEffect, useRef, useState } from "react";

// const segments = [
//   {
//     number: "01",
//     eyebrow: "IETE STUDENTS’ FORUM",
//     title: "Ideas into impact.",
//     description:
//       "A space to explore technology, build skills, and turn curiosity into action.",
//     accent: "cyan",
//   },
//   {
//     number: "02",
//     eyebrow: "LEARN · BUILD · COLLABORATE",
//     title: "Make things happen.",
//     description:
//       "Work together on hands-on experiences, technical sessions, and ambitious projects.",
//     accent: "violet",
//   },
//   {
//     number: "03",
//     eyebrow: "YOUR NEXT CHAPTER",
//     title: "Build what’s next.",
//     description:
//       "Meet people, sharpen your skills, and bring your ideas into the real world.",
//     accent: "blue",
//   },
// ];

// export default function WeeklyCube() {
//   const sectionRef = useRef(null);
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     let frame = 0;

//     const updateProgress = () => {
//       cancelAnimationFrame(frame);

//       frame = requestAnimationFrame(() => {
//         const section = sectionRef.current;
//         if (!section) return;

//         const travel = section.offsetHeight - window.innerHeight;
//         const scrolled = -section.getBoundingClientRect().top;

//         const nextProgress =
//           travel > 0
//             ? Math.max(0, Math.min(1, scrolled / travel))
//             : 0;

//         setProgress(nextProgress);
//       });
//     };

//     window.addEventListener("scroll", updateProgress, {
//       passive: true,
//     });
//     window.addEventListener("resize", updateProgress);

//     updateProgress();

//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("scroll", updateProgress);
//       window.removeEventListener("resize", updateProgress);
//     };
//   }, []);

//   const angle = progress * 180;
//   const activeIndex = Math.min(
//     2,
//     Math.floor((angle + 0.001) / 90)
//   );

//   return (
//     <section
//       ref={sectionRef}
//       aria-label="Explore IETE Students’ Forum"
//       className="relative h-[260svh] bg-[#050A18] text-white"
//     >
// <div className="sticky top-[138px] flex h-[calc(100svh-138px)] flex-col items-center justify-center overflow-hidden px-5">        <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-[calc(50%-19rem)] top-1/2 h-[28rem] w-[22rem] -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[110px]"
//         />

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-[calc(50%+2rem)] top-1/2 h-[28rem] w-[22rem] -translate-y-1/2 rounded-full bg-violet-600/25 blur-[110px]"
//         />

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute bottom-[7%] left-1/2 w-max -translate-x-1/2 select-none whitespace-nowrap text-[clamp(4rem,14vw,12rem)] font-semibold tracking-[-0.08em] text-blue-400/[0.08]"
//         >
//           IETE-SF
//         </div>

//         <div className="relative z-10 mb-7 flex items-center gap-3 text-[10px] font-medium tracking-[0.32em] text-slate-300 sm:text-xs">
//           <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.9)]" />
//           EXPLORE THE FORUM
//         </div>

//         <div
//           className="relative z-10 w-full max-w-[560px]"
//           style={{ perspective: "1800px" }}
//         >
//           <div
//             className="relative aspect-square w-full"
//             style={{
//               transformStyle: "preserve-3d",
//               transform: `rotateX(${angle}deg)`,
//               willChange: "transform",
//             }}
//           >
//             {segments.map((segment, index) => (
//               <article
//                 key={segment.number}
//                 className="absolute inset-0 overflow-hidden border border-white/10 bg-[#070B18] text-center"
//                 style={{
//                   transform: `rotateX(${-index * 90}deg) translateZ(min(calc((100vw - 2.5rem) / 2), 280px))`,
//                   backfaceVisibility: "hidden",
//                   boxShadow:
//                     index === activeIndex
//                       ? "0 0 45px rgba(30,120,255,.16), inset 0 0 55px rgba(30,120,255,.08)"
//                       : "inset 0 0 35px rgba(30,120,255,.05)",
//                 }}
//               >
//                 <div className="flex h-full w-full flex-col items-center justify-center px-7 py-10 sm:px-12">
//                   <div
//                     className={`mb-8 grid h-[76px] w-[76px] place-items-center border border-white/10 bg-gradient-to-br ${
//                       segment.accent === "violet"
//                         ? "from-violet-500/25 to-fuchsia-500/5"
//                         : segment.accent === "blue"
//                           ? "from-blue-500/25 to-cyan-500/5"
//                           : "from-cyan-400/25 to-blue-500/5"
//                     }`}
//                   >
//                     <span className="text-2xl font-light tracking-widest">
//                       {segment.number}
//                     </span>
//                   </div>

//                   <p className="text-[10px] font-medium tracking-[0.25em] text-cyan-200 sm:text-xs">
//                     {segment.eyebrow}
//                   </p>

//                   <h2 className="mt-5 max-w-[440px] text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
//                     {segment.title}
//                   </h2>

//                   <p className="mt-5 max-w-[380px] text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
//                     {segment.description}
//                   </p>

//                   <div className="mt-8 h-1 w-20 bg-gradient-to-r from-cyan-300 via-blue-500 to-violet-500" />
//                 </div>
//               </article>
//             ))}
//           </div>

//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -inset-x-1 top-0 h-2 bg-gradient-to-r from-cyan-300/60 via-slate-900 to-violet-500/60 blur-[1px]"
//           />

//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -inset-x-1 bottom-0 h-2 bg-gradient-to-r from-cyan-300/40 via-black to-violet-500/50 blur-[1px]"
//           />
//         </div>

//         <div className="relative z-10 mt-8 flex items-center gap-3">
//           {segments.map((segment, index) => (
//             <span
//               key={segment.number}
//               className={`h-1 rounded-full transition-all duration-300 ${
//                 index === activeIndex
//                   ? "w-9 bg-cyan-200"
//                   : "w-3 bg-white/25"
//               }`}
//             />
//           ))}
//         </div>

//         <p className="relative z-10 mt-4 text-[10px] tracking-[0.25em] text-slate-500 sm:text-xs">
//           SCROLL TO EXPLORE
//         </p>
//       </div>
//     </section>
//   );
// }


// "use client";

// import { useEffect, useRef, useState } from "react";

// const MEDIA = {
//   innoventure: "/weekly-media/inoventure.svg",
//   innotech: "/weekly-media/innotech.mp4",
//   tech: "/weekly-media/tech-in-action.svg",
// };

// const segments = [
//   {
//     number: "01",
//     eyebrow: "INNOVENTURE",
//     title: "Ideas into impact.",
//     description:
//       "A space to explore technology, build skills, and turn curiosity into action.",
//   },
//   {
//     number: "02",
//     eyebrow: "INNOTECH",
//     title: "Make things happen.",
//     description:
//       "Work together on hands-on experiences, technical sessions, and ambitious projects.",
//   },
//   {
//     number: "03",
//     eyebrow: "TECH IN ACTION",
//     title: "Build what's next.",
//     description:
//       "Meet people, sharpen your skills, and bring your ideas into the real world.",
//   },
// ];

// /* POSTERS: LARGER, MORE NATURAL DISTRIBUTION */
// const posterPositions = [
//   ["-3%", "3%", 185, -16],
//   ["16%", "7%", 165, 12],
//   ["37%", "-5%", 195, -9],
//   ["61%", "5%", 175, 15],
//   ["83%", "-3%", 190, -13],
//   ["96%", "21%", 165, 10],

//   ["-5%", "27%", 195, 11],
//   ["19%", "24%", 170, -14],
//   ["39%", "31%", 185, 8],
//   ["66%", "25%", 200, -12],
//   ["88%", "36%", 175, 16],

//   ["-2%", "53%", 175, -10],
//   ["17%", "48%", 205, 13],
//   ["43%", "54%", 165, -17],
//   ["64%", "49%", 185, 9],
//   ["91%", "57%", 200, -8],

//   ["-4%", "77%", 195, 14],
//   ["21%", "73%", 175, -11],
//   ["42%", "79%", 200, 10],
//   ["68%", "72%", 170, -15],
//   ["88%", "81%", 190, 12],

//   ["8%", "94%", 175, -8],
//   ["32%", "91%", 190, 15],
//   ["57%", "95%", 175, -13],
//   ["81%", "92%", 205, 9],
// ];

// export default function WeeklyCube() {
//   const sectionRef = useRef(null);
//   const videoRef = useRef(null);

//   const [progress, setProgress] = useState(0);
//   const [hoveredIndex, setHoveredIndex] = useState(null);

//   /* SCROLL-BASED CUBE ROTATION */
//   useEffect(() => {
//     let frame = 0;

//     const updateProgress = () => {
//       cancelAnimationFrame(frame);

//       frame = requestAnimationFrame(() => {
//         const section = sectionRef.current;
//         if (!section) return;

//         const travel = section.offsetHeight - window.innerHeight;
//         const scrolled = -section.getBoundingClientRect().top;

//         setProgress(
//           travel > 0
//             ? Math.max(0, Math.min(1, scrolled / travel))
//             : 0
//         );
//       });
//     };

//     window.addEventListener("scroll", updateProgress, {
//       passive: true,
//     });

//     window.addEventListener("resize", updateProgress);
//     updateProgress();

//     return () => {
//       cancelAnimationFrame(frame);
//       window.removeEventListener("scroll", updateProgress);
//       window.removeEventListener("resize", updateProgress);
//     };
//   }, []);

//   /* CHANGE THE ENTIRE PAGE BACKGROUND ON HOVER */
//   useEffect(() => {
//     const html = document.documentElement;
//     const body = document.body;

//     const previousHtmlBackground = html.style.backgroundColor;
//     const previousBodyBackground = body.style.backgroundColor;

//     if (hoveredIndex !== null) {
//       html.style.backgroundColor = "#000000";
//       body.style.backgroundColor = "#000000";
//     } else {
//       html.style.backgroundColor = previousHtmlBackground;
//       body.style.backgroundColor = previousBodyBackground;
//     }

//     return () => {
//       html.style.backgroundColor = previousHtmlBackground;
//       body.style.backgroundColor = previousBodyBackground;
//     };
//   }, [hoveredIndex]);

//   /* INNOTECH VIDEO CONTROL */
//   useEffect(() => {
//     const video = videoRef.current;
//     if (!video) return;

//     if (hoveredIndex === 1) {
//       video.play().catch(() => {});
//     } else {
//       video.pause();
//       video.currentTime = 0;
//     }
//   }, [hoveredIndex]);

//   const angle = progress * 180;

//   const activeIndex = Math.min(
//     2,
//     Math.floor((angle + 0.001) / 90)
//   );

//   const showPosters =
//     hoveredIndex === 0 || hoveredIndex === 2;

//   const posterSource =
//     hoveredIndex === 0 ? MEDIA.innoventure : MEDIA.tech;

//   return (
//     <section
//       ref={sectionRef}
//       aria-label="Explore IETE Students' Forum"
//       className={`relative h-[260svh] text-white transition-colors duration-700 ${
//         hoveredIndex !== null ? "bg-black" : "bg-[#050A18]"
//       }`}
//     >
//       {/* STICKY CUBE STAGE */}
//       <div className="sticky top-[138px] flex h-[calc(100svh-138px)] flex-col items-center justify-center overflow-hidden bg-transparent px-5">

//         {/* BLACK HOVER BACKGROUND */}
//         <div
//           className={`pointer-events-none absolute inset-0 z-0 transition-colors duration-700 ${
//             hoveredIndex !== null ? "bg-black" : "bg-transparent"
//           }`}
//         />

//         {/* INNOTECH VIDEO */}
//         <video
//           ref={videoRef}
//           src={MEDIA.innotech}
//           muted
//           loop
//           playsInline
//           preload="metadata"
//           className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-700 ${
//             hoveredIndex === 1 ? "opacity-[0.18]" : "opacity-0"
//           }`}
//         />

//         {/* POSTER LAYER - STRICTLY CONFINED TO STAGE */}
//         <div
//           className={`pointer-events-none absolute inset-0 z-[2] overflow-hidden transition-opacity duration-700 ${
//             showPosters ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           {showPosters &&
//             posterPositions.map(
//               ([x, y, width, rotation], index) => (
//                 <img
//                   key={`${hoveredIndex}-${index}`}
//                   src={posterSource}
//                   alt=""
//                   draggable="false"
//                   className="absolute h-auto max-w-none select-none object-contain"
//                   style={{
//                     left: x,
//                     top: y,
//                     width: `${width}px`,
//                     transform: `rotate(${rotation}deg)`,
//                     opacity: 0.43,
//                   }}
//                 />
//               )
//             )}
//         </div>

//         {/* FOREGROUND CONTENT */}
//         <div className="relative z-10 flex w-full flex-col items-center">

//           {/* SECTION LABEL */}
//           <div className="relative z-30 mb-7 flex items-center gap-3 text-[10px] font-medium tracking-[0.32em] text-slate-300 sm:text-xs">
//             <span className="h-1.5 w-1.5 rounded-full bg-white" />
//             EXPLORE THE FORUM
//           </div>

//           {/* OPAQUE 3D CUBE */}
//           <div
//             className="relative z-30 w-full max-w-[560px]"
//             style={{
//               perspective: "1800px",
//               isolation: "isolate",
//             }}
//           >
//             <div
//               className="relative aspect-square w-full"
//               style={{
//                 transformStyle: "preserve-3d",
//                 transform: `rotateX(${angle}deg)`,
//                 willChange: "transform",
//               }}
//             >
//               {segments.map((segment, index) => (
//                 <article
//                   key={segment.number}
//                   onMouseEnter={() => setHoveredIndex(index)}
//                   onMouseLeave={() => setHoveredIndex(null)}
//                   className="absolute inset-0 overflow-hidden border border-white/20 text-center"
//                   style={{
//                     transform: `rotateX(${-index * 90}deg) translateZ(min(calc((100vw - 2.5rem) / 2), 280px))`,
//                     backfaceVisibility: "hidden",
//                     backgroundColor: "#050810",
//                     opacity: 1,
//                     boxShadow:
//                       "0 20px 70px rgba(0,0,0,0.55)",
//                   }}
//                 >
//                   {/* SOLID CUBE FACE */}
//                   <div
//                     className="flex h-full w-full flex-col items-center justify-center px-7 py-10 sm:px-12"
//                     style={{
//                       backgroundColor: "#050810",
//                       opacity: 1,
//                     }}
//                   >
//                     <div className="mb-8 grid h-[76px] w-[76px] place-items-center border border-white/20 bg-[#080D18]">
//                       <span className="text-2xl font-light tracking-widest">
//                         {segment.number}
//                       </span>
//                     </div>

//                     <p className="text-[10px] font-medium tracking-[0.25em] text-slate-300 sm:text-xs">
//                       {segment.eyebrow}
//                     </p>

//                     <h2 className="mt-5 max-w-[440px] text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
//                       {segment.title}
//                     </h2>

//                     <p className="mt-5 max-w-[380px] text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
//                       {segment.description}
//                     </p>

//                     <div className="mt-8 h-px w-20 bg-white/60" />
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>

//           {/* SLIDE INDICATORS */}
//           <div className="relative z-30 mt-8 flex items-center gap-3">
//             {segments.map((segment, index) => (
//               <span
//                 key={segment.number}
//                 className={`h-1 rounded-full transition-all duration-300 ${
//                   index === activeIndex
//                     ? "w-9 bg-white"
//                     : "w-3 bg-white/25"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";

const MEDIA = {
  innoventure: "/weekly-media/inoventure.svg",
  innotech: "/weekly-media/innotech.mp4",
  tech: "/weekly-media/tech-in-action.svg",
};

const segments = [
  {
    number: "01",
    eyebrow: "INNOVENTURE",
    title: "Ideas into impact.",
    description:
      "A space to explore technology, build skills, and turn curiosity into action.",
    accent: "#38BDF8",
    art: "network",
  },
  {
    number: "02",
    eyebrow: "INNOTECH",
    title: "Make things happen.",
    description:
      "Work together on hands-on experiences, technical sessions, and ambitious projects.",
    accent: "#A78BFA",
    art: "chip",
  },
  {
    number: "03",
    eyebrow: "TECH IN ACTION",
    title: "Build what's next.",
    description:
      "Meet people, sharpen your skills, and bring your ideas into the real world.",
    accent: "#34D399",
    art: "code",
  },
];

/* Scattered posters: [left %, top %, width factor, rotation deg] */
const POSTERS = [
  [-2, 2, 1.0, -16], [16, 6, 0.9, 12], [37, -4, 1.05, -9], [61, 4, 0.95, 15], [83, -2, 1.0, -13], [95, 20, 0.9, 10],
  [-4, 27, 1.05, 11], [19, 24, 0.92, -14], [40, 32, 1.0, 8], [66, 25, 1.08, -12], [88, 37, 0.95, 16],
  [-2, 53, 0.95, -10], [17, 48, 1.1, 13], [43, 55, 0.9, -17], [64, 49, 1.0, 9], [91, 57, 1.08, -8],
  [-4, 77, 1.05, 14], [21, 73, 0.95, -11], [42, 79, 1.08, 10], [68, 72, 0.92, -15], [88, 81, 1.02, 12],
  [8, 93, 0.95, -8], [32, 91, 1.02, 15], [57, 95, 0.95, -13], [81, 92, 1.1, 9],
  /* extra posters ONLY in the empty side margins */
  [-5, 13, 0.95, 9], [-6, 40, 1.0, -8], [-5, 65, 0.95, 12],
  [97, 8, 0.95, -11], [98, 40, 1.0, 9], [97, 68, 0.95, -12], [96, 92, 0.9, 10],
  /* fill the black bands between the edge posters and the cube */
  [11, 2, 1.0, -9], [12, 27, 0.95, 11], [10, 52, 1.0, -11], [12, 76, 0.95, 9], [11, 94, 0.9, -7],
  [74, 1, 0.95, 12], [78, 20, 0.95, -10], [75, 44, 0.9, 11], [77, 66, 0.95, -9], [74, 88, 0.95, 10],
];

/* ------------------------------------------------------------------ */
/* STATIC TECH BACKGROUND: no JS, no animation -> zero scroll cost.     */
/* memo() means it never re-renders while the cube rotates.             */
/* ------------------------------------------------------------------ */
const TechBackground = memo(function TechBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 45%, #0B1630 0%, #050A18 60%, #03060F 100%)",
        }}
      />

      {/* blueprint grid: small + large cells, faded toward the edges */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(#9CC9FF 1px, transparent 1px), linear-gradient(90deg, #9CC9FF 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 80%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(#9CC9FF 1px, transparent 1px), linear-gradient(90deg, #9CC9FF 1px, transparent 1px)",
          backgroundSize: "160px 160px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 15%, transparent 78%)",
        }}
      />

      {/* a few faint circuit traces, static */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="#9CC9FF"
        strokeOpacity="0.12"
        strokeWidth="1"
      >
        <path d="M0 160 H170 L220 210 H360" />
        <path d="M1200 240 H1030 L980 290 H850" />
        <path d="M0 560 H140 L190 510 H330" />
        <path d="M1200 620 H1050 L1000 670 H880" />
        <g fill="#9CC9FF" fillOpacity="0.35" stroke="none">
          <circle cx="360" cy="210" r="2.5" />
          <circle cx="850" cy="290" r="2.5" />
          <circle cx="330" cy="510" r="2.5" />
          <circle cx="880" cy="670" r="2.5" />
        </g>
      </svg>

      {/* top / bottom fade into the page */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #050A18 0%, transparent 14%, transparent 86%, #050A18 100%)",
        }}
      />
    </div>
  );
});

const PosterScatter = memo(function PosterScatter({ src, visible }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {POSTERS.map(([x, y, scale, rotation], i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `calc(clamp(105px, 13vw, 195px) * ${scale})`,
            transform: `rotate(${rotation}deg)`,
          }}
        >
          <img
            src={src}
            alt=""
            draggable="false"
            loading="lazy"
            className={`${
              visible ? "poster-float" : ""
            } h-auto w-full select-none rounded-md object-contain opacity-[0.5] ring-1 ring-white/10`}
            style={{
              animationDelay: `${(i % 7) * -1.3}s`,
              animationDuration: `${7 + (i % 5)}s`,
            }}
          />
        </div>
      ))}
    </div>
  );
});

export default function WeeklyCube() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const rotorRef = useRef(null);
  const shadeRefs = useRef([]);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const prevBgRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [showHint, setShowHint] = useState(true);
  const [hovered, setHovered] = useState(false);

  /* SMOOTHED SCROLL.
     The rotation and face shading are written straight to the DOM every
     frame (no React re-render). State only changes when the active face or
     the scroll hint actually flips, so the page stays smooth. */
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let raf = 0;
    let lastActive = 0;
    let lastHint = true;

    const apply = (p) => {
      const angle = p * 180;
      if (rotorRef.current) {
        rotorRef.current.style.transform = `rotateX(${angle}deg)`;
      }
      shadeRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = Math.min(1, Math.abs(angle - i * 90) / 90);
        el.style.opacity = String(d * 0.75);
      });
      const idx = Math.max(0, Math.min(2, Math.round(angle / 90)));
      if (idx !== lastActive) {
        lastActive = idx;
        setActiveIndex(idx);
      }
      const hint = p < 0.04;
      if (hint !== lastHint) {
        lastHint = hint;
        setShowHint(hint);
      }
    };

    const readTarget = () => {
      const section = sectionRef.current;
      if (!section) return;
      const travel = section.offsetHeight - window.innerHeight;
      const scrolled = -section.getBoundingClientRect().top;
      targetRef.current =
        travel > 0 ? Math.max(0, Math.min(1, scrolled / travel)) : 0;
    };

    const tick = () => {
      const diff = targetRef.current - currentRef.current;
      currentRef.current =
        reduceMotion || Math.abs(diff) < 0.0004
          ? targetRef.current
          : currentRef.current + diff * 0.14;

      apply(currentRef.current);

      raf =
        currentRef.current !== targetRef.current
          ? requestAnimationFrame(tick)
          : 0;
    };

    const onScroll = () => {
      readTarget();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const hoveredIndex = hovered ? activeIndex : null;

  /* WHOLE-PAGE BACKGROUND -> BLACK WHILE HOVERING THE CUBE */
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (prevBgRef.current === null) {
      prevBgRef.current = {
        html: html.style.backgroundColor,
        body: body.style.backgroundColor,
      };
    }

    html.style.backgroundColor = hovered ? "#000000" : prevBgRef.current.html;
    body.style.backgroundColor = hovered ? "#000000" : prevBgRef.current.body;

    return () => {
      if (prevBgRef.current) {
        html.style.backgroundColor = prevBgRef.current.html;
        body.style.backgroundColor = prevBgRef.current.body;
      }
    };
  }, [hovered]);

  /* INNOTECH VIDEO: plays only while the section is on screen */
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  const goToFace = useCallback((index) => {
    const section = sectionRef.current;
    if (!section) return;
    const travel = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + travel * (index / 2), behavior: "smooth" });
  }, []);

  const accent = segments[activeIndex].accent;

  return (
    <section
      ref={sectionRef}
      aria-label="Explore IETE Students' Forum"
      className={`relative h-[260svh] text-white transition-colors duration-700 ${
        hovered ? "bg-black" : "bg-[#050A18]"
      }`}
    >
      <style>{`
        @keyframes poster-float { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(0,-14px,0); } }
        .poster-float { animation: poster-float 8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .poster-float { animation: none !important; } }
      `}</style>

      {/* STICKY STAGE */}
      <div className="sticky top-[138px] flex h-[calc(100svh-138px)] flex-col items-center justify-center overflow-hidden px-5">
        <TechBackground />

        {/* soft accent glow behind the cube (three layers cross-fade; cheap) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {segments.map((s, i) => (
            <div
              key={s.number}
              className="absolute inset-0 transition-opacity duration-700"
              style={{
                opacity: i === activeIndex ? 1 : 0,
                background: `radial-gradient(ellipse 45% 42% at 50% 50%, ${s.accent}1F 0%, transparent 70%)`,
              }}
            />
          ))}
        </div>

        {/* ---------- HOVER BACKDROP (confined to the stage) ---------- */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          }}
        >
          <div
            className={`absolute inset-0 bg-black transition-opacity duration-700 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />

          <PosterScatter src={MEDIA.innoventure} visible={hoveredIndex === 0} />

          <video
            ref={videoRef}
            src={MEDIA.innotech}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
              hoveredIndex === 1 ? "opacity-40" : "opacity-0"
            }`}
          />

          <PosterScatter src={MEDIA.tech} visible={hoveredIndex === 2} />

          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse 38% 62% at 50% 50%, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 100%)",
            }}
          />
        </div>

        {/* ---------- FOREGROUND ---------- */}
        <div className="relative z-10 flex w-full flex-col items-center">
          <div className="mb-7 flex items-center gap-3 text-[10px] font-medium tracking-[0.32em] text-slate-300 sm:text-xs">
            <span
              className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
              style={{ backgroundColor: accent }}
            />
            EXPLORE THE FORUM
          </div>

          {/* CUBE */}
          <div
            tabIndex={0}
            aria-label="Forum segments cube. Scroll to rotate."
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            className="relative outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            style={{
              "--s": "min(calc(100vw - 2.5rem), 540px)",
              width: "var(--s)",
              height: "var(--s)",
              perspective: "2000px",
              perspectiveOrigin: "50% 50%",
            }}
          >
            {/* ground shadow */}
            <div
              aria-hidden="true"
              className="absolute -bottom-7 left-1/2 h-8 w-[78%] -translate-x-1/2 rounded-[50%]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.75) 0%, transparent 70%)",
              }}
            />

            <div
              ref={rotorRef}
              className="relative h-full w-full"
              style={{ transformStyle: "preserve-3d", willChange: "transform" }}
            >
              {segments.map((segment, index) => (
                <article
                  key={segment.number}
                  aria-hidden={index !== activeIndex}
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    transform: `rotateX(${-index * 90}deg) translateZ(calc(var(--s) / 2))`,
                    backfaceVisibility: "hidden",
                    background:
                      "linear-gradient(165deg, #0E1731 0%, #080C1B 60%, #05070F 100%)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow: `inset 0 1px 0 ${segment.accent}66`,
                  }}
                >
                  {/* accent wash from the top edge */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(ellipse 70% 45% at 50% 0%, ${segment.accent}26 0%, transparent 70%)`,
                    }}
                  />

                  {/* blended line-art (SVG only): fades out toward the text */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      opacity: 0.22,
                      maskImage:
                        "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 30%, #000 100%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 30%, #000 100%)",
                    }}
                  >
                    <svg
                      className="h-full w-full"
                      viewBox="0 0 400 400"
                      preserveAspectRatio="xMidYMid slice"
                      fill="none"
                      stroke={segment.accent}
                      strokeWidth="1"
                    >
                      {segment.art === "network" && (
                        <>
                          <path d="M60 90L140 60L230 100L330 70M60 90L100 190L200 170L230 100M200 170L300 200L330 70M100 190L70 300L180 330L200 170M300 200L340 320L180 330" />
                          <g fill={segment.accent} stroke="none">
                            {[[60,90],[140,60],[230,100],[330,70],[100,190],[200,170],[300,200],[70,300],[180,330],[340,320]].map(([x, y]) => (
                              <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" />
                            ))}
                          </g>
                        </>
                      )}
                      {segment.art === "chip" && (
                        <>
                          <rect x="130" y="130" width="140" height="140" rx="6" />
                          <rect x="160" y="160" width="80" height="80" rx="3" />
                          <path d="M150 130V90h-60M200 130V70M250 130V90h60M150 270v40h-60M200 270v60M250 270v40h60M130 150H90v-50M130 250H70M270 150h40v-50M270 250h60" />
                          <g fill={segment.accent} stroke="none">
                            {[[90,90],[200,70],[310,90],[90,310],[200,330],[310,310]].map(([x, y]) => (
                              <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
                            ))}
                          </g>
                        </>
                      )}
                      {segment.art === "code" && (
                        <>
                          <path d="M120 140L70 200l50 60M280 140l50 60-50 60M225 120l-50 160" />
                          <path d="M40 60h320M40 340h320" strokeDasharray="2 8" />
                          <path d="M60 90h60M280 90h60M60 310h90M250 310h90" />
                        </>
                      )}
                    </svg>
                  </div>

                  {/* subtle grid texture */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                      backgroundSize: "36px 36px",
                      maskImage:
                        "radial-gradient(ellipse at center, #000 20%, transparent 75%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse at center, #000 20%, transparent 75%)",
                    }}
                  />

                  {/* corner ticks */}
                  {[
                    "left-4 top-4 border-l border-t",
                    "right-4 top-4 border-r border-t",
                    "bottom-4 left-4 border-b border-l",
                    "bottom-4 right-4 border-b border-r",
                  ].map((pos) => (
                    <span
                      key={pos}
                      aria-hidden="true"
                      className={`absolute h-3 w-3 border-white/30 ${pos}`}
                    />
                  ))}

                  {/* content */}
                  <div className="relative flex h-full w-full flex-col items-center justify-center px-7 py-10 text-center sm:px-12">
                    <div
                      className="mb-7 grid h-[56px] w-[56px] place-items-center rounded-md border bg-white/[0.03]"
                      style={{
                        borderColor: `${segment.accent}55`,
                        boxShadow: `inset 0 0 16px ${segment.accent}1A`,
                      }}
                    >
                      <span
                        className="text-lg font-medium tabular-nums tracking-wider"
                        style={{ color: segment.accent }}
                      >
                        {segment.number}
                      </span>
                    </div>

                    <p
                      className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.3em] sm:text-xs"
                      style={{ color: segment.accent }}
                    >
                      <span
                        className="h-px w-6"
                        style={{ background: `linear-gradient(90deg, transparent, ${segment.accent})` }}
                      />
                      {segment.eyebrow}
                      <span
                        className="h-px w-6"
                        style={{ background: `linear-gradient(270deg, transparent, ${segment.accent})` }}
                      />
                    </p>

                    <h2
                      className="mt-5 max-w-[460px] text-balance bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-transparent sm:text-[3.4rem]"
                      style={{ WebkitTextFillColor: "transparent" }}
                    >
                      {segment.title}
                    </h2>

                    <p className="mt-6 max-w-[360px] text-pretty text-sm font-normal leading-6 tracking-[0.005em] text-slate-300/85 sm:text-[15px] sm:leading-7">
                      {segment.description}
                    </p>

                    <div
                      className="mt-8 h-px w-20"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${segment.accent}, transparent)`,
                      }}
                    />
                  </div>

                  {/* depth shading as the face rotates away (updated via ref) */}
                  <div
                    ref={(el) => (shadeRefs.current[index] = el)}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black"
                    style={{ opacity: index === 0 ? 0 : 0.75 }}
                  />
                </article>
              ))}
            </div>
          </div>

          {/* INDICATORS (clickable) */}
          <div className="mt-10 flex items-center gap-3">
            {segments.map((segment, index) => (
              <button
                key={segment.number}
                type="button"
                onClick={() => goToFace(index)}
                aria-label={`Go to ${segment.eyebrow}`}
                aria-current={index === activeIndex}
                className="group py-2"
              >
                <span
                  className="block h-1 rounded-full transition-all duration-500"
                  style={{
                    width: index === activeIndex ? 36 : 12,
                    backgroundColor:
                      index === activeIndex
                        ? segment.accent
                        : "rgba(255,255,255,0.25)",
                  }}
                />
              </button>
            ))}
          </div>

          {/* SCROLL HINT */}
          <p
            className={`mt-3 text-[10px] tracking-[0.3em] text-slate-400 transition-opacity duration-500 ${
              showHint ? "opacity-100" : "opacity-0"
            }`}
          >
            SCROLL TO ROTATE
          </p>
        </div>
      </div>
    </section>
  );
}
