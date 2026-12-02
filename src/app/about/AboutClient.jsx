
"use client";

import {
  Layers3,
  UsersRound,
  Globe,
  Users,
  Award,
  Cpu,
  BookOpen,
  FileCheck,
  Lightbulb,
  AudioLines,
  Rocket,
} from "lucide-react";
import { Space_Grotesk, Manrope } from "next/font/google";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import NetworkBackground from "../components/NetworkBackground";
import { useEffect, useRef, useState } from "react";

/* ═══════════════════════════════════════════
   TYPOGRAPHY — matches the Members page
   Headings / labels: Space Grotesk
   Body copy: Manrope (light), slate-400
═══════════════════════════════════════════ */

const headingFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* ═══════════════════════════════════════════
   CONFIGURATION
═══════════════════════════════════════════ */


/* ═══════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════ */

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function RevealGroup({ children, className = "", delay = 0 }) {
  const [ref, visible] = useReveal(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════ */

function AnimatedCounter({ target, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const hasPlayed = useRef(false);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    let frame = 0;
    let startTime = null;
    let lastUpdate = 0;

    const animate = (time) => {
      if (startTime === null) startTime = time;

      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      if (time - lastUpdate >= 30 || progress === 1) {
        setCount(Math.round(target * eased));
        lastUpdate = time;
      }

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasPlayed.current) return;

        hasPlayed.current = true;
        observer.disconnect();

        if (
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          setCount(target);
          return;
        }

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return (
    <span ref={counterRef} className="tabular-nums">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ═══════════════════════════════════════════
   NATIONAL BODY INFORMATION
═══════════════════════════════════════════ */

// function NationalBodyPulseLine({ draw }) {
//   const path = "M 24 22 H 168 L 188 34 H 212 L 232 22 H 376";

//   return (
//     <svg
//       viewBox="0 0 400 44"
//       className="mx-auto mt-10 h-9 w-full max-w-md sm:max-w-lg"
//       fill="none"
//       aria-hidden="true"
//     >
//       <defs>
//         <linearGradient
//           id="nb-pulse-grad"
//           x1="0%"
//           y1="0%"
//           x2="100%"
//           y2="0%"
//         >
//           <stop offset="0%" stopColor="#64748b" stopOpacity="0.1" />
//           <stop offset="50%" stopColor="#a6c4ed" stopOpacity="0.8" />
//           <stop offset="100%" stopColor="#64748b" stopOpacity="0.1" />
//         </linearGradient>
//       </defs>

//       <path
//         d={SIGNAL_PATH}
//         stroke="url(#nb-pulse-grad)"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         pathLength="1"
//         style={{
//           strokeDasharray: 1,
//           strokeDashoffset: draw ? 0 : 1,
//           transition:
//             "stroke-dashoffset 2s cubic-bezier(0.22, 1, 0.36, 1)",
//         }}
//       />

//       {[128, 200, 232].map((cx) => (
//         <circle
//           key={cx}
//           cx={cx}
//           cy={cx === 200 ? 34 : 22}
//           r="2.5"
//           fill="#b8cceb"
//           opacity={draw ? 0.8 : 0}
//           style={{ transition: "opacity 0.6s ease" }}
//         />
//       ))}
//     </svg>
//   );
// }

function NationalBodyPulseLine({ draw }) {
  const path = "M 24 22 H 168 L 188 34 H 212 L 232 22 H 376";

  return (
    <svg
      viewBox="0 0 400 44"
      className="mx-auto mt-10 h-9 w-full max-w-md sm:max-w-lg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="nb-pulse-grad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#64748b" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#a6c4ed" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#64748b" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <path
        d={path}
        stroke="url(#nb-pulse-grad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        style={{
          strokeDasharray: 1,
          strokeDashoffset: draw ? 0 : 1,
          transition:
            "stroke-dashoffset 2s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />

      {[128, 200, 232].map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy={cx === 200 ? 34 : 22}
          r="2.5"
          fill="#b8cceb"
          opacity={draw ? 0.8 : 0}
          style={{ transition: "opacity 0.6s ease" }}
        />
      ))}
    </svg>
  );
}

function NationalBodyInfoCard() {
  const [ref, visible] = useReveal(0.14);

  return (
    <div
      ref={ref}
      className={`mx-auto mt-10 max-w-4xl transition-all duration-700 ease-out sm:mt-12 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0F16]/90 px-7 py-9 sm:px-11 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(145,174,216,0.035), transparent 55%)",
          }}
        />

        <p className="relative z-10 text-center text-lg font-light leading-relaxed text-slate-400 sm:text-xl">
          The Institution of Electronics and Telecommunication Engineers
          (IETE) stands as the{" "}
          <span className="font-semibold text-[#AFC8EA]">
            National Apex Professional Body
          </span>{" "}
          for electronics, telecommunication, and information technology
          professionals in India.
        </p>

        <p className="relative z-10 mt-8 text-center text-lg font-light leading-relaxed text-slate-400 sm:mt-9 sm:text-xl">
          With a prestigious legacy spanning seven decades, IETE has grown to
          encompass a thriving community of{" "}
          <span className="font-semibold text-[#AFC8EA]">
            over 1,25,000 members
          </span>{" "}
          across{" "}
          <span className="font-semibold text-[#AFC8EA]">
            64 centres
          </span>{" "}
          in India and abroad, driving technological advancement and
          professional excellence.
        </p>

        <NationalBodyPulseLine draw={visible} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   OBJECTIVE CARD
═══════════════════════════════════════════ */

function ObjectiveCard({ icon, title, desc, index }) {
  return (
    <div
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0F16]/90 p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#829FC7]/40 hover:bg-[#101722] sm:p-9"
      style={{ transitionDelay: `${index * 30}ms` }}
    >
      <div className="absolute inset-x-8 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#91AED8]/70 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#8FAED8]/20 bg-[#8FAED8]/[0.07] text-[#AFC8EA] transition-all duration-300 group-hover:border-[#AFC8EA]/45 group-hover:bg-[#8FAED8]/[0.12]">
        {icon}
      </div>

      <h3 className={`${headingFont.className} relative z-10 mt-6 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[1.4rem]`}>
        {title}
      </h3>

      <p className="relative z-10 mt-3 flex-1 text-[15px] font-light leading-7 text-slate-400">
        {desc}
      </p>

      <div className="relative z-10 mt-6 h-px w-full overflow-hidden bg-white/[0.07]">
        <div className="h-full w-8 bg-[#829FC7]/60 transition-all duration-700 group-hover:w-full" />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   STATISTICS CARD
═══════════════════════════════════════════ */

function InteractiveStatCard({
  Icon,
  target,
  suffix = "",
  label,
  sublabel,
}) {
  return (
    <div className="h-full">
      <div className="group relative flex h-full min-h-[292px] flex-col rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#111923] to-[#0B0F15] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#829FC7]/40 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#8FAED8]/20 bg-[#8FAED8]/[0.06] text-[#AFC8EA] transition-colors duration-300 group-hover:border-[#AFC8EA]/40 group-hover:bg-[#8FAED8]/[0.12]">
            <Icon size={21} strokeWidth={1.6} />
          </div>

          <p className={`${headingFont.className} text-sm font-medium tracking-wide text-[#B2C7E3]`}>
            {label}
          </p>
        </div>

        <div className="my-7">
          <p className={`${headingFont.className} text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl`}>
            <AnimatedCounter target={target} suffix={suffix} />
          </p>
        </div>

        <div className="mt-auto min-h-[52px] border-t border-white/[0.08] pt-4">
          <p className="text-sm font-light leading-6 text-slate-400">
            {sublabel}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ORIGINAL INDIA MAP — SVG IMAGE
═══════════════════════════════════════════ */

// function GlowingIndiaMap() {
//   const [loaded, setLoaded] = useState(false);
//   const [error, setError] = useState(false);

//   return (
//     <div className="relative mx-auto flex min-h-[360px] w-full max-w-[720px] items-center justify-center sm:min-h-[500px]">
//       {!loaded && !error && (
//         <div className="absolute inset-0 flex items-center justify-center">
//           <span className="text-xs uppercase tracking-[0.25em] text-slate-500">
//             Loading map
//           </span>
//         </div>
//       )}

//       {!error ? (
//         <img
//           src={INDIA_MAP_SRC}
//           alt="Glowing map of India showing IETE centres"
//           onLoad={() => setLoaded(true)}
//           onError={() => setError(true)}
//           className={`h-auto max-h-[650px] w-full object-contain transition-opacity duration-500 ${
//             loaded ? "opacity-100" : "opacity-0"
//           }`}
//         />
//       ) : (
//         <div className="flex min-h-[300px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#0B0F16] px-6 text-center">
//           <div>
//             <Globe className="mx-auto mb-4 text-[#91AED8]" size={34} />
//             <p className="text-sm font-medium text-slate-300">
//               Map image could not be loaded.
//             </p>
//             <p className="mt-2 text-xs text-slate-500">
//               Check the INDIA_MAP_SRC path at the top of this file.
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

const IETE_LOCATIONS = [
  { name: "Bengaluru", type: "Centre", coords: [77.5946, 12.9716], url: "https://www.ietebangalore.org/" },
  { name: "Bhopal", type: "Centre", coords: [77.4126, 23.2599], url: "https://ieteb.org/" },
  { name: "Chandigarh", type: "Centre", coords: [76.7794, 30.7333], url: "http://www.ietechandigarh.org/" },
  { name: "Chennai", type: "Centre", coords: [80.2707, 13.0827], mapCoords: [80.02, 13.16], url: "http://ietechennai.in/" },
  { name: "Delhi", type: "Centre", coords: [77.15, 28.65], url: "https://ietedelhi.com/" },
  { name: "Hyderabad", type: "Centre", coords: [78.4867, 17.385], url: "https://www.ietehyd.org/" },
  { name: "Kolkata", type: "Centre", coords: [88.3639, 22.5726], mapCoords: [88.2, 22.62] },
  { name: "Mumbai", type: "Centre", coords: [72.8777, 19.076], mapCoords: [73.12, 19.18] },
  { name: "Noida", type: "Centre", coords: [77.391, 28.5355], url: "http://ietenoida.org/" },
  { name: "Pune", type: "Centre", coords: [73.8567, 18.5204] },
  { name: "Ahmedabad", type: "Centre", coords: [72.5714, 23.0225] },
  { name: "Aligarh", type: "Centre", coords: [78.088, 27.8974] },
  { name: "Allahabad (Prayagraj)", type: "Centre", coords: [81.8463, 25.4358] },
  { name: "Amravati", type: "Centre", coords: [77.7523, 20.932], url: "http://www.ieteamravati.org/" },
  { name: "Aurangabad", type: "Centre", coords: [75.3433, 19.8762] },
  { name: "Bhubaneswar", type: "Centre", coords: [85.8245, 20.2961], mapCoords: [85.65, 20.38] },
  { name: "Coimbatore", type: "Centre", coords: [76.9558, 11.0168] },
  { name: "Dehradun", type: "Centre", coords: [78.0322, 30.3165] },
  { name: "Erode", type: "Centre", coords: [77.7172, 11.341] },
  { name: "Guwahati", type: "Centre", coords: [91.7362, 26.1445] },
  { name: "Kalaburagi (Gulbarga)", type: "Centre", coords: [76.8343, 17.3297], url: "http://ieteklb.org/" },
  { name: "Imphal", type: "Centre", coords: [93.9368, 24.817] },
  { name: "Jaipur", type: "Centre", coords: [75.7873, 26.9124] },
  { name: "Kanpur", type: "Centre", coords: [80.3319, 26.4499] },
  { name: "Kochi", type: "Centre", coords: [76.2673, 9.9312], mapCoords: [76.45, 10.1], url: "https://ietekochi.in/" },
  { name: "Kakinada", type: "Centre", coords: [82.2475, 16.9891], mapCoords: [81.98, 17.12] },
  { name: "Lucknow", type: "Centre", coords: [80.9462, 26.8467] },
  { name: "Mankapur", type: "Centre", coords: [82.23, 27.03] },
  { name: "Mysuru", type: "Centre", coords: [76.6394, 12.2958] },
  { name: "Nagpur", type: "Centre", coords: [79.0882, 21.1458] },
  { name: "Navi Mumbai", type: "Centre", coords: [73.0297, 19.033], mapCoords: [73.28, 19.13] },
  { name: "Palakkad", type: "Centre", coords: [76.6548, 10.7867] },
  { name: "Pilani", type: "Centre", coords: [75.6033, 28.367] },
  { name: "Rajkot", type: "Centre", coords: [70.8022, 22.3039], url: "http://www.ieterajkot.org/" },
  { name: "Ranchi", type: "Centre", coords: [85.3096, 23.3441] },
  { name: "Shivamogga", type: "Centre", coords: [75.5681, 13.9299] },
  { name: "Sivakasi", type: "Centre", coords: [77.795, 9.4533], url: "http://www.mepcoeng.ac.in/" },
  { name: "Thiruvananthapuram", type: "Centre", coords: [76.9366, 8.5241], mapCoords: [77.13, 8.7], url: "http://www.ietetvm.org/" },
  { name: "Tirupati", type: "Centre", coords: [79.4192, 13.6288], url: "https://www.ietetirupati.org/" },
  { name: "Vadodara", type: "Centre", coords: [73.1812, 22.3072] },
  { name: "Vijayawada", type: "Centre", coords: [80.648, 16.5062] },
  { name: "Visakhapatnam", type: "Centre", coords: [83.2185, 17.6868], mapCoords: [82.98, 17.85] },
  { name: "Warangal", type: "Centre", coords: [79.5941, 17.9689] },
  { name: "Patna", type: "Centre", coords: [85.1376, 25.5941], url: "http://www.ietepatna.in/" },
  { name: "BIT Sindri", type: "Home centre", coords: [86.4735, 23.6546], url: "https://www.bitsindri.ac.in/iete-students-forum/", isHome: true },
  { name: "Agra", type: "Sub-centre", coords: [78.0081, 27.1767] },
  { name: "Amity Noida", type: "Sub-centre", coords: [77.334, 28.544] },
  { name: "Burdwan", type: "Sub-centre", coords: [87.8615, 23.2324] },
  { name: "Dharwad", type: "Sub-centre", coords: [75.0078, 15.4589] },
  { name: "Goa", type: "Sub-centre", coords: [73.8278, 15.4909], mapCoords: [74.08, 15.43] },
  { name: "Gwalior", type: "Sub-centre", coords: [78.1828, 26.2183] },
  { name: "Indore", type: "Sub-centre", coords: [75.8577, 22.7196] },
  { name: "Jabalpur", type: "Sub-centre", coords: [79.9864, 23.1815] },
  { name: "Jalandhar", type: "Sub-centre", coords: [75.5762, 31.326] },
  { name: "Jammu", type: "Sub-centre", coords: [74.857, 32.7266] },
  { name: "Kolhapur", type: "Sub-centre", coords: [74.2433, 16.705] },
  { name: "Kozhikode", type: "Sub-centre", coords: [75.7804, 11.2588], mapCoords: [75.98, 11.32] },
  { name: "Mhow", type: "Sub-centre", coords: [75.7644, 22.5524] },
  { name: "Nashik", type: "Sub-centre", coords: [73.7898, 19.9975] },
  { name: "Shimla", type: "Sub-centre", coords: [77.1734, 31.1048] },
  { name: "Surat", type: "Sub-centre", coords: [72.8311, 21.1702], mapCoords: [73.02, 21.23] },
  { name: "Varanasi", type: "Sub-centre", coords: [82.9739, 25.3176] },
  { name: "Yavatmal", type: "Sub-centre", coords: [78.1204, 20.3888] },
];

const INDIA_MAP_BOUNDS = {
  minLon: 68.1766,
  maxLon: 97.4026,
  minLat: 8.0667,
  maxLat: 37.0841,
};

function getIndiaMapPosition([lon, lat]) {
  const { minLon, maxLon, minLat, maxLat } = INDIA_MAP_BOUNDS;
  const cosLat = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
  const spanX = (maxLon - minLon) * cosLat;
  const spanY = maxLat - minLat;
  const scale = Math.min(690 / spanX, 770 / spanY);
  const offsetX = (800 - spanX * scale) / 2;
  const offsetY = (880 - spanY * scale) / 2;

  return {
    left: `${(offsetX + (lon - minLon) * cosLat * scale) / 8}%`,
    top: `${(880 - (offsetY + (lat - minLat) * scale)) / 8.8}%`,
  };
}

function getLocationUrl(location) {
  if (location.url) return location.url;
  const query = encodeURIComponent(`IETE ${location.name} ${location.type}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function GlowingIndiaMap() {
  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <div className="relative aspect-[10/11] w-full">
        <img
          src="/india-glowing-map-v2.svg"
          alt="Glowing map of India with IETE centre locations"
          className="absolute inset-0 h-full w-full object-contain"
        />
        {IETE_LOCATIONS.map((location) => (
          <a
            key={`${location.type}-${location.name}`}
            href={getLocationUrl(location)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${location.type.toLowerCase()} details for ${location.name} in a new tab`}
            title={`${location.name} · ${location.type} · Open in new tab`}
            style={getIndiaMapPosition(location.mapCoords || location.coords)}
            className="group absolute z-10 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#080C12]"
          >
            <span
              className={`relative z-10 block rounded-full border border-white transition-transform group-hover:scale-150 group-focus-visible:scale-150 ${
                location.isHome
                  ? "h-3.5 w-3.5 bg-emerald-300 shadow-[0_0_15px_5px_rgba(52,211,153,0.9)]"
                  : location.type === "Centre"
                    ? "h-2.5 w-2.5 bg-cyan-300 shadow-[0_0_12px_3px_rgba(56,189,248,0.75)]"
                    : "h-2 w-2 bg-amber-200 shadow-[0_0_10px_2px_rgba(251,191,36,0.7)]"
              }`}
            />
            {location.isHome && (
              <span className="pointer-events-none absolute h-7 w-7 animate-ping rounded-full bg-emerald-300/25" />
            )}
            <span className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#080C12]/95 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {location.name}
            </span>
          </a>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-white bg-cyan-300 shadow-[0_0_8px_2px_rgba(56,189,248,0.65)]" />
          IETE Centres
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full border border-white bg-amber-200 shadow-[0_0_8px_2px_rgba(251,191,36,0.6)]" />
          IETE Sub-centres
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-white bg-emerald-300 shadow-[0_0_8px_3px_rgba(52,211,153,0.75)]" />
          BIT SINDRI
        </span>
      </div>
    </div>
  );
}


/* ═══════════════════════════════════════════
   FOUR PILLARS — CONTINUOUS SIGNAL
═══════════════════════════════════════════ */

const PILLARS = [
  {
    number: "01",
    title: "INNOVATION",
    stage: "GENERATE",
    Icon: Lightbulb,
  },
  {
    number: "02",
    title: "ELOQUENCE",
    stage: "TRANSMIT",
    Icon: AudioLines,
  },
  {
    number: "03",
    title: "TECHNOLOGY",
    stage: "BUILD",
    Icon: Cpu,
  },
  {
    number: "04",
    title: "ENTREPRENEURSHIP",
    stage: "LAUNCH",
    Icon: Rocket,
  },
];

// const SIGNAL_PATH =
//   "M0 72 H128 L144 72 L160 43 L176 101 L192 72 H448 L464 72 L480 43 L496 101 L512 72 H768 L784 72 L800 43 L816 101 L832 72 H1088 L1104 72 L1120 43 L1136 101 L1152 72 H1280";
// function SignalRun() {
//   return (
//     <div className="iete-signal-run">
//       <svg
//         viewBox="0 0 1280 160"
//         className="iete-signal-svg"
//         preserveAspectRatio="none"
//         fill="none"
//         aria-hidden="true"
//       >
//         <path
//           d="
//             M0 72 H128
//             L144 72 L160 43 L176 101 L192 72
//             H448
//             L464 72 L480 43 L496 101 L512 72
//             H768
//             L784 72 L800 43 L816 101 L832 72
//             H1088
//             L1104 72 L1120 43 L1136 101 L1152 72
//             H1280
//           "
//           className="iete-signal-base"
//         />

//         <path
//           pathLength="1"
//           d="
//             M0 72 H128
//             L144 72 L160 43 L176 101 L192 72
//             H448
//             L464 72 L480 43 L496 101 L512 72
//             H768
//             L784 72 L800 43 L816 101 L832 72
//             H1088
//             L1104 72 L1120 43 L1136 101 L1152 72
//             H1280
//           "
//           className="iete-signal-pulse"
//         />
//       </svg>

//       {PILLARS.map((pillar, index) => {
//         const Icon = pillar.Icon;

//         return (
//           <article
//             key={pillar.number}
//             className="iete-signal-node"
//             style={{ left: `${12.5 + index * 25}%` }}
//           >
//             <div className="iete-signal-marker">
//               <Icon size={25} strokeWidth={1.5} />
//             </div>

//             <span className="iete-signal-number">
//               {pillar.number}
//             </span>

//             <h3 className="iete-signal-title">
//               {pillar.title}
//             </h3>

//             <span className="iete-signal-stage">
//               {pillar.stage}
//             </span>
//           </article>
//         );
//       })}
//     </div>
//   );
// }


function SignalRun() {
  const signalPath =
    "M0 72 H128 L144 72 L160 43 L176 101 L192 72 H448 L464 72 L480 43 L496 101 L512 72 H768 L784 72 L800 43 L816 101 L832 72 H1088 L1104 72 L1120 43 L1136 101 L1152 72 H1280";

  return (
    <div className="iete-signal-run">
      <svg
        viewBox="0 0 1280 160"
        className="iete-signal-svg"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={signalPath}
          className="iete-signal-base"
        />

        <path
          d={signalPath}
          pathLength="1"
          className="iete-signal-pulse"
        />
      </svg>

      {PILLARS.map((pillar, index) => {
        const Icon = pillar.Icon;

        return (
          <article
            key={pillar.number}
            className="iete-signal-node"
            style={{ left: `${12.5 + index * 25}%` }}
          >
            <div className="iete-signal-marker">
              <Icon size={25} strokeWidth={1.5} />
            </div>

            <span className="iete-signal-number" style={headingFont.style}>
              {pillar.number}
            </span>

            <h3 className="iete-signal-title" style={headingFont.style}>
              {pillar.title}
            </h3>

            <span className="iete-signal-stage" style={bodyFont.style}>
              {pillar.stage}
            </span>
          </article>
        );
      })}
    </div>
  );
}


function PillarsSignal() {
  return (
    <section
      id="four-pillars"
      aria-label="The four pillars of IETE"
      className={`${bodyFont.className} relative overflow-hidden bg-[#080B10] py-16 sm:py-24`}
    >
      <div className="mx-auto mb-12 w-full px-5 text-center sm:mb-14">
  <p className={`${headingFont.className} text-xs font-semibold uppercase tracking-[0.3em] text-[#9CB5D8]`}>
    What Drives Us
  </p>

  <h2 className={`${headingFont.className} mt-4 text-4xl font-bold uppercase tracking-[-0.02em] text-white sm:text-5xl md:text-6xl`}>
    <span className="text-white">
      Four Pillars
    </span>
  </h2>

  <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#91B2DF] to-transparent" />
</div>
      

      <div className="iete-signal-window">
        <div className="iete-signal-track">
          <SignalRun />
          <SignalRun />
        </div>
      </div>

      <ul className="sr-only">
        {PILLARS.map((pillar) => (
          <li key={pillar.number}>
            {pillar.title} — {pillar.stage}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ═══════════════════════════════════════════
   ABOUT PAGE
═══════════════════════════════════════════ */

export default function AboutPage() {
  const objectives = [
    {
      icon: <Cpu size={23} strokeWidth={1.7} />,
      title: "Advancement of Technology",
      desc: "Promoting the advancement of Electronics, Telecommunications, and Information Technology sciences.",
    },
    {
      icon: <UsersRound size={23} strokeWidth={1.7} />,
      title: "Leadership & Development",
      desc: "Fostering professional excellence and contributing to national development through technological leadership.",
    },
    {
      icon: <BookOpen size={23} strokeWidth={1.7} />,
      title: "Knowledge Dissemination",
      desc: "Organizing conferences, publishing journals, and facilitating continuing education programs.",
    },
    {
      icon: <FileCheck size={23} strokeWidth={1.7} />,
      title: "Professional Examinations",
      desc: "Conducting AMIETE and DIPIETE examinations to certify professional competence in the field.",
    },
  ];

  const nationwideStats = [
    // {
    //   Icon: Globe,
    //   target: 64,
    //   suffix: "+",
    //   label: "Centres Across India",
    //   sublabel: "Active chapters & sub-centres",
    // },
    {
  Icon: Globe,
  target: 63,
  suffix: "",
  label: "IETE Centres",
  sublabel: "Across India",
},
    {
      Icon: Users,
      target: 125000,
      suffix: "+",
      label: "Members Nationwide",
      sublabel: "Students, researchers & engineers",
    },
    {
      Icon: Award,
      target: 70,
      suffix: "+",
      label: "Years of Excellence",
      sublabel: "Established legacy since 1953",
    },
  ];

const faculty = [
  {
    name: "Prof. (Dr.) Pankaj Rai",
    role: "Our Patron",
    image: "/support/pr.jpg",
    desc: "Guiding the institution with wisdom and vision towards excellence in technical education.",
  },
  {
    name: "Prof. Imteyaz Ahmed",
    role: "Professor In-Charge",
    image: "/support/imteyazsir.jpg",
    desc: "Leading day-to-day operations and ensuring the highest standards of academic excellence.",
  },
];

  return (
    <main className="min-h-screen overflow-hidden bg-[#080B10] text-white">
      <Navbar />

      {/* ═══ HERO ═══ */}
      <section className={`${bodyFont.className} relative flex min-h-[90svh] items-center justify-center overflow-hidden px-5 pb-16 pt-32`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(
                ellipse at 50% 45%,
                rgba(50, 75, 112, 0.17) 0%,
                transparent 65%
              ),
              linear-gradient(
                145deg,
                #10141B 0%,
                #090D14 54%,
                #070A0F 100%
              )
            `,
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(160, 183, 216, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(160, 183, 216, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
            maskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 76%)",
          }}
        />

        <NetworkBackground />

        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
          <RevealGroup delay={100}>
            <h1 className={`${headingFont.className} text-6xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-8xl md:text-[8.5rem]`}>
              <span className="text-white">About </span>
              <span className="bg-gradient-to-r from-white via-[#BBF2FF] to-[#00D6F4] bg-clip-text text-transparent">
                IETE
              </span>
            </h1>
          </RevealGroup>

          <RevealGroup delay={200}>
            <div className="mt-7 h-px w-20 bg-gradient-to-r from-transparent via-[#91B2DF] to-transparent sm:w-28" />
          </RevealGroup>

          <RevealGroup delay={300}>
            <p className="mt-8 max-w-3xl text-base font-light leading-relaxed text-slate-400 sm:text-xl sm:leading-relaxed">
              The Institution of Electronics and Telecommunication Engineers
              (IETE) is India&apos;s leading recognised professional society
              devoted to the advancement of science and technology of
              Electronics, Telecommunication &amp; IT.{" "}
              <span className="font-semibold text-[#B7CDED]">
                Founded in 1953.
              </span>
            </p>
          </RevealGroup>
        </div>
      </section>

      {/* ═══ NATIONAL BODY ═══ */}
      <section
        id="national-body"
        className={`${bodyFont.className} relative overflow-hidden bg-[#080B10] px-5 pt-16 pb-24 sm:pt-28 sm:pb-36`}
      >
        <div className="relative z-10 mx-auto max-w-6xl">
          <RevealGroup>
            <div className="flex justify-center">
              <span className={`${headingFont.className} inline-flex items-center gap-2 rounded-full border border-[#91B2DF]/25 bg-[#91B2DF]/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-[#B7CDED]`}>
                Our Parent Body
              </span>
            </div>
          </RevealGroup>

          <RevealGroup delay={100}>
            <h2 className={`${headingFont.className} mt-6 text-center text-4xl font-bold uppercase leading-tight tracking-[-0.02em] sm:text-5xl md:text-6xl`}>
              <span className="text-white">
                IETE National Body
              </span>
            </h2>
          </RevealGroup>

          <RevealGroup delay={160}>
            <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#91B2DF] to-transparent sm:w-36" />
          </RevealGroup>

          <NationalBodyInfoCard />
        </div>
      </section>

      {/* ═══ OBJECTIVES ═══ */}
      <section className={`${bodyFont.className} relative overflow-hidden bg-[#080B10] px-5 py-24 sm:py-32`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(160, 183, 216, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(160, 183, 216, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <RevealGroup>
            <div className="flex justify-center">
              <span className={`${headingFont.className} inline-flex items-center gap-2 rounded-full border border-[#91B2DF]/25 bg-[#91B2DF]/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-[#B7CDED]`}>
                <Layers3 size={14} />
                Our Mission
              </span>
            </div>
          </RevealGroup>

          <RevealGroup delay={100}>
            <h2 className={`${headingFont.className} mt-6 text-center text-4xl font-bold uppercase leading-tight tracking-[-0.02em] sm:text-5xl md:text-6xl`}>
              <span className="text-white">
                Objective of IETE
              </span>
            </h2>
          </RevealGroup>

          <RevealGroup delay={160}>
            <p className="mx-auto mt-5 max-w-2xl text-center text-lg font-light leading-relaxed text-slate-400 sm:text-xl">
              Driving excellence in electronics, telecommunications, and IT
              across the country.
            </p>
          </RevealGroup>

          <RevealGroup delay={200}>
            <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#91B2DF]/70 to-transparent sm:w-36" />
          </RevealGroup>

          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2">
            {objectives.map((obj, i) => (
              <RevealGroup key={obj.title} delay={280 + i * 100}>
                <ObjectiveCard
                  index={i}
                  icon={obj.icon}
                  title={obj.title}
                  desc={obj.desc}
                />
              </RevealGroup>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FOUR PILLARS — CONTINUOUS SIGNAL ═══ */}
      <PillarsSignal />

      {/* ═══ FACULTY / LEADERS ═══ */}
      <section className={`${bodyFont.className} relative overflow-hidden bg-[#080B10] px-5 py-20 sm:py-28`}>
        <div className="relative z-10 mx-auto max-w-5xl">
          <RevealGroup>
            <p className={`${headingFont.className} text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#9CB5D8]`}>
              Meet Our Support
            </p>
          </RevealGroup>

          <RevealGroup delay={100}>
            <h2 className={`${headingFont.className} mt-4 text-center text-3xl font-bold tracking-[-0.02em] sm:text-5xl`}>
              <span className="text-white">
                Our Support
              </span>
            </h2>
          </RevealGroup>

          <RevealGroup delay={150}>
            <div className="mx-auto mt-4 h-px w-20 bg-[#91B2DF]/60 sm:w-28" />
          </RevealGroup>

          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7">
            {faculty.map((person, i) => (
              <RevealGroup key={person.name} delay={250 + i * 150}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D121A] p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#91B2DF]/40 hover:bg-[#111720] sm:p-9">
                  <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#91B2DF]/60 to-transparent" />

                  {/* <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#91B2DF]/25 bg-gradient-to-br from-[#263A56] to-[#111A29] text-[#C2D6F3] transition-colors duration-300 group-hover:from-[#304967] group-hover:to-[#17263A]">
                    <Users size={36} />
                  </div> */}

                  <div className="relative mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full border border-[#91B2DF]/35 bg-[#111A29] shadow-lg shadow-black/20">
  <img
    src={person.image}
    alt={person.name}
    className="h-full w-full object-cover object-top"
  />
</div>

                  <p className={`${headingFont.className} text-xs font-semibold tracking-[0.12em] text-[#AFC8EA]`}>
                    {person.role}
                  </p>

                  <h3 className={`${headingFont.className} mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl`}>
                    {person.name}
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm font-light leading-relaxed text-slate-400">
                    {person.desc}
                  </p>
                </div>
              </RevealGroup>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NATIONWIDE PRESENCE ═══ */}
      <section className={`${bodyFont.className} relative overflow-hidden bg-[#080B10] px-5 py-24 sm:py-32`}>
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <RevealGroup delay={100}>
            <h2 className={`${headingFont.className} text-3xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-4xl md:text-5xl`}>
              <span className="text-white">
                IETE is All Around India
              </span>
            </h2>
          </RevealGroup>

          <RevealGroup delay={180}>
            <div className="mx-auto mt-5 h-px w-16 bg-[#91B2DF]/65 sm:w-20" />
          </RevealGroup>

          <RevealGroup delay={250}>
            <div className="mt-8 sm:mt-12">
              <GlowingIndiaMap />
            </div>
          </RevealGroup>

          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-3">
            {nationwideStats.map((item, i) => (
              <RevealGroup key={item.label} delay={380 + i * 110}>
                <InteractiveStatCard
                  Icon={item.Icon}
                  target={item.target}
                  suffix={item.suffix}
                  label={item.label}
                  sublabel={item.sublabel}
                />
              </RevealGroup>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}