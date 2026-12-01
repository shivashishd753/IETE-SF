
// "use client";

// import { useState, useEffect } from "react";
// import IntroLoader from "./components/introloader"


// import Navbar from "./components/navbar";
// import Footer from "./components/footer";


// import IetePyramid from "./components/Ietepyramid";


// import {
//   HomeIcon,
//   Info,
//   UsersRound,
//   GraduationCap,
//   CalendarDays,
//   Layers3,
//   Mail,
//   LogIn,
// } from "lucide-react";


// export default function Home() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [logoOpacity, setLogoOpacity] = useState(1);
// useEffect(() => {
//   const handleScroll = () => {
//     const fadeStart = 80;
//     const fadeDistance = 400;

//     const progress = Math.min(
//       Math.max((window.scrollY - fadeStart) / fadeDistance, 0),
//       1
//     );

//     setLogoOpacity(1 - progress);
//   };

//   window.addEventListener("scroll", handleScroll, {
//     passive: true,
//   });

//   handleScroll();

//   return () => window.removeEventListener("scroll", handleScroll);
// }, []);

//   return (
//     <>
//   <IntroLoader />
//     <main id="home" className="min-h-screen overflow-x-clip bg-[#070B18] text-white">


// <Navbar />


// {/* Tech Udbhav + Join Us buttons
// <div className="fixed left-1/2 top-[125px] z-40 flex
//   -translate-x-1/2 items-center justify-center gap-3 sm:gap-5">

//   {[
//     {
//       label: "Tech Udbhav",
//       href: "https://techudbhav.ietebit.com/",
//     },
//     {
//       label: "Join Us",
//       href: "https://iete-induction-26.vercel.app/",
//     },
//   ].map((item) => (
//     <a
//       key={item.label}
//       href={item.href}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="group relative inline-flex items-center gap-3
//         overflow-hidden rounded-full border border-violet-300/30
//         bg-gradient-to-r from-[#24104f]/95 via-[#17152f]/95
//         to-[#071c35]/95 px-5 py-3 text-sm font-semibold
//         tracking-wide text-white shadow-[0_0_22px_rgba(124,58,237,0.18)]
//         backdrop-blur-xl transition-all duration-300
//         hover:-translate-y-0.5 hover:border-cyan-300/70
//         hover:shadow-[0_0_28px_rgba(34,211,238,0.25)]
//         sm:px-7"
//     >
//       <span className="absolute inset-0 -translate-x-full
//         bg-gradient-to-r from-transparent via-white/10 to-transparent
//         transition-transform duration-700 group-hover:translate-x-full" />

//       <span className="relative">{item.label}</span>

//       <span className="relative flex h-6 w-6 items-center
//         justify-center rounded-full border border-white/20
//         bg-white/[0.08] text-cyan-200 transition-all duration-300
//         group-hover:border-cyan-300/50 group-hover:bg-cyan-300/10
//         group-hover:translate-x-0.5">
//         ↗
//       </span>
//     </a>
//   ))}
// </div> */}



// {/* Tech Udbhav + Join Us */}
// <div className="mt-5 absolute left-1/2 top-[125px] z-40 flex -translate-x-1/2 items-center gap-3 sm:gap-5">
//   {[
//     {
//       label: "Tech Udbhav",
//       href: "https://techudbhav.ietebit.com/",
//     },
//     {
//       label: "Join Us",
//       href: "https://iete-induction-26.vercel.app/",
//     },
//   ].map((item) => (
//     <a
//       key={item.label}
//       href={item.href}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="group relative flex items-center gap-4 rounded-xl border border-violet-400/40 bg-[#0B0B19]/85 px-4 py-3 shadow-[0_0_18px_rgba(139,92,246,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/70 hover:shadow-[0_0_24px_rgba(34,211,238,0.18)] sm:px-5"
//     >
//       <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)] transition-shadow group-hover:shadow-[0_0_15px_rgba(103,232,249,1)]" />

//       <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-white transition-colors group-hover:text-cyan-200">
//         {item.label}
//       </span>

//       <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-base text-violet-200 transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-cyan-300/40 group-hover:bg-cyan-300/10 group-hover:text-cyan-200">
//         ↗
//       </span>
//     </a>
//   ))}
// </div>





// <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-20 pt-36">
//   {/* Simple dark background */}
  

// {/* Layer 1: Navy base and blue ambient lighting */}
// <div
//   className="pointer-events-none absolute inset-0 z-0"
//   style={{
//     background: `
//       radial-gradient(
//         ellipse at 50% 43%,
//         rgba(15, 91, 220, 0.20) 0%,
//         rgba(12, 39, 91, 0.13) 30%,
//         transparent 62%
//       ),
//       radial-gradient(
//         ellipse at 50% 100%,
//         rgba(13, 53, 115, 0.14) 0%,
//         transparent 55%
//       ),
//       linear-gradient(
//         135deg,
//         #0b1020 0%,
//         #070b17 48%,
//         #03050b 100%
//       )
//     `,
//   }}
// />

// {/* Layer 2: Faint technical grid */}
// <div
//   className="pointer-events-none absolute inset-0 z-0"
//   style={{
//     backgroundImage: `
//       linear-gradient(rgba(82, 137, 220, 0.035) 1px, transparent 1px),
//       linear-gradient(90deg, rgba(82, 137, 220, 0.035) 1px, transparent 1px)
//     `,
//     backgroundSize: "64px 64px",
//     maskImage:
//       "radial-gradient(ellipse at center, black 0%, transparent 78%)",
//     WebkitMaskImage:
//       "radial-gradient(ellipse at center, black 0%, transparent 78%)",
//   }}
// />





//   <div className="flex w-full max-w-5xl flex-col items-center text-center">
  

// {/* <div className="relative z-30 mb-7 flex flex-col items-center sm:mb-8">
//   <h1 className="flex items-center gap-2 text-2xl font-black uppercase tracking-[0.18em] sm:gap-3 sm:text-4xl sm:tracking-[0.24em]">
//     <span className="bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
//       IETE
//     </span>

//     <span className="h-6 w-px bg-gradient-to-b from-transparent via-cyan-400 to-transparent sm:h-8" />

//     <span className="bg-gradient-to-b from-cyan-200 via-blue-400 to-blue-600 bg-clip-text text-transparent">
//       SF
//     </span>
//   </h1>

//   <div className="mt-3 h-px w-20 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent sm:w-28" />

//   <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.28em] text-slate-400 sm:text-[10px] sm:tracking-[0.4em]">
//     Students’ Forum
//   </p>
// </div> */}





// {/* Fixed rotating pyramid */}
// <div
//   className="pointer-events-none fixed left-1/2 top-[17vh] z-20
//     w-full max-w-[min(76vw,520px)] -translate-x-1/2"
//   style={{
//     opacity: logoOpacity,
//     transition: "opacity 80ms linear",
//     willChange: "opacity",
//   }}
// >
//   <div className="relative">
//     {/* Blue glow */}
//     <div
//       className="absolute left-1/2 top-1/2 -z-10
//         h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2
//         rounded-full bg-blue-500/20 blur-[90px]
//         sm:h-[420px] sm:w-[420px]"
//     />

//     <IetePyramid />
//   </div>
// </div>
// {/* Keeps the original hero layout spacing */}
// <div
//   className="h-[460px] w-full max-w-[min(76vw,520px)]"
//   aria-hidden="true"
// />




//     {/* <div className="relative z-10 mt-7 sm:mt-10">
//       <p className="text-sm font-medium tracking-[0.32em] text-slate-200 sm:text-base">
//         LEARN <span className="mx-2 text-blue-400">/</span>
//         BUILD <span className="mx-2 text-blue-400">/</span>
//         GROW
//       </p>

//       <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-slate-500 sm:text-xs sm:tracking-[0.4em]">
//         Technology · Innovation · Community
//       </p>
//     </div> */}




// {/* Who We Are */}
// <section className="relative z-30 -mt-3 w-full px-6 pb-16 text-center sm:-mt-5 sm:px-24 md:px-20 lg:px-28" >
//   <p className="text-xs font-semibold uppercase tracking-[0.7em] text-cyan-300 sm:text-2xl">
//     Who We Are
//   </p>

//   <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
//     Advancing Technology.
//     <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">
//       Inspiring Innovation.
//     </span>
//   </h2>

//   <p className="mt-6 w-full text-left text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 md:text-lg">
//     The Institution of Electronics and Telecommunication Engineers
//     (IETE), established in 1953, is a national professional body
//     promoting excellence in Electronics, Telecommunication and
//     Information Technology. At BIT Sindri, the IETE Students’ Forum
//     was established in 2007 to connect learning with hands-on
//     experience, collaboration and innovation.
//   </p>

//   <a
//     href="/about"
//     className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-white sm:text-base"
//   >
//     Discover Our Story <span aria-hidden="true">→</span>
//   </a>
// </section>


//   </div>
// </section>



// {/* THE IETEVERSE */}

// {/* THE IETEVERSE */}
// <section
//   id="ieteverse"
//   className="relative w-full overflow-visible bg-transparent px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
// >
//   <div className="mx-auto max-w-[1700px]">
//     <div className="mb-12 text-center sm:mb-16">

// <h2
//   className="text-5xl font-semibold tracking-[0.04em] text-transparent sm:text-7xl md:text-8xl lg:text-9xl"
//   style={{
//     WebkitTextStroke: "1.2px #C4D9E8",
//     textShadow: "0 0 18px rgba(103,232,249,0.22)",
//   }}
// >
//   The IETEverse
// </h2>


//       <p className="mt-4 text-sm text-slate-400 sm:text-base">
//         Ideas, experiences, and moments that bring us together.
//       </p>
//     </div>


//     {/* Horizontally scrollable event posters */}
//     <div className="overflow-x-auto overflow-y-hidden pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//       <div className="flex w-max items-center gap-5 px-1 py-3 sm:gap-7">
        
// {[
//   { title: "Vibe-a-thon", image: "/events/vibe-a-thon.jpg" },
//   { title: "Clue-e-minati", image: "/events/clue-e-minati.jpg" },
//   { title: "Nexus 3.0", image: "/events/nexus-3.jpg" },
//   { title: "BGMI Campus Combat", image: "/events/bgmi.jpg" },
//   { title: "Tech Talks", image: "/events/tech-talks.jpg" },
//   { title: "Codeathon", image: "/events/codeathon.jpg" },
//   { title: "Ideathon", image: "/events/ideathon.jpg" },
//   { title: "Project Expo", image: "/events/project-expo.jpg" },
//   { title: "Workshop", image: "/events/workshop.jpg" },
//   { title: "Tech Udbhav", image: "/events/tech-udbhav.jpg" },
// ].map((event) => (
//           <article
//             key={event.title}
//            className="group relative h-[340px] w-[245px] shrink-0 overflow-hidden rounded-xl border border-white/10 transition-all duration-300 ease-out hover:z-10 hover:scale-105 hover:border-cyan-300/40 sm:h-[420px] sm:w-[300px]"
//           >
//             <img
//               src={event.image}
//               alt={`${event.title} event poster`}
//               className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
//             />

//             <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-5 pt-16">
//               <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
//                 {event.title}
//               </h3>
//             </div>
//           </article>
//         ))}
//       </div>
//     </div>
//   </div>
// </section>

//     {/* <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-slate-500 sm:text-xs sm:tracking-[0.4em]">
//         Technology · Innovation · Community
//       </p> */}
      
// <Footer />
//     </main>
//     </>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import IntroLoader from "./components/introloader";
// import Navbar from "./components/navbar";
// import Footer from "./components/footer";
// import WeeklyCube from "./components/weeklycube";

// export default function Home() {
//   const [logoOpacity, setLogoOpacity] = useState(1);

//   useEffect(() => {
//     const handleScroll = () => {
//       const fadeStart = 80;
//       const fadeDistance = 400;

//       const progress = Math.min(
//         Math.max((window.scrollY - fadeStart) / fadeDistance, 0),
//         1
//       );

//       setLogoOpacity(1 - progress);
//     };

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     handleScroll();

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       <IntroLoader />

//       <main
//         id="home"
//         className="min-h-screen overflow-x-clip bg-[#070B18] text-white"
//       >
//         <Navbar />

//         {/* Tech Udbhav + Join Us buttons */}
//         <div className="absolute left-1/2 top-[125px] z-40 mt-5 flex -translate-x-1/2 items-center gap-3 sm:gap-5">
//           {[
//             {
//               label: "Tech Udbhav",
//               href: "https://techudbhav.ietebit.com/",
//             },
//             {
//               label: "Join Us",
//               href: "https://iete-induction-26.vercel.app/",
//             },
//           ].map((item) => (
//             <a
//               key={item.label}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group relative flex items-center gap-4 rounded-xl border border-violet-400/40 bg-[#0B0B19]/85 px-4 py-3 shadow-[0_0_18px_rgba(139,92,246,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/70 hover:shadow-[0_0_24px_rgba(34,211,238,0.18)] sm:px-5"
//             >
//               <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)] transition-shadow group-hover:shadow-[0_0_15px_rgba(103,232,249,1)]" />

//               <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-white transition-colors group-hover:text-cyan-200">
//                 {item.label}
//               </span>

//               <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-base text-violet-200 transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-cyan-300/40 group-hover:bg-cyan-300/10 group-hover:text-cyan-200">
//                 ↗
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* Hero Section */}
//         <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-12 pt-36">
//           {/* Dark navy background with subtle blue lighting */}
//           <div
//             className="pointer-events-none absolute inset-0 z-0"
//             style={{
//               background: `
//                 radial-gradient(
//                   ellipse at 50% 43%,
//                   rgba(15, 91, 220, 0.20) 0%,
//                   rgba(12, 39, 91, 0.13) 30%,
//                   transparent 62%
//                 ),
//                 radial-gradient(
//                   ellipse at 50% 100%,
//                   rgba(13, 53, 115, 0.14) 0%,
//                   transparent 55%
//                 ),
//                 linear-gradient(
//                   135deg,
//                   #0b1020 0%,
//                   #070b17 48%,
//                   #03050b 100%
//                 )
//               `,
//             }}
//           />

//           {/* Subtle technical grid */}
//           <div
//             className="pointer-events-none absolute inset-0 z-0"
//             style={{
//               backgroundImage: `
//                 linear-gradient(rgba(82, 137, 220, 0.035) 1px, transparent 1px),
//                 linear-gradient(90deg, rgba(82, 137, 220, 0.035) 1px, transparent 1px)
//               `,
//               backgroundSize: "64px 64px",
//               maskImage:
//                 "radial-gradient(ellipse at center, black 0%, transparent 78%)",
//               WebkitMaskImage:
//                 "radial-gradient(ellipse at center, black 0%, transparent 78%)",
//             }}
//           />

//           {/* Existing rotating pyramid */}
//           <div
//             className="pointer-events-none fixed left-1/2 top-[17vh] z-20 w-full max-w-[min(76vw,520px)] -translate-x-1/2"
//             style={{
//               opacity: logoOpacity,
//               transition: "opacity 80ms linear",
//               willChange: "opacity",
//             }}
//           >
//             <div className="relative">
//               <div className="absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[90px] sm:h-[420px] sm:w-[420px]" />

//               {/* <IetePyramid /> */}
//             </div>
//           </div>

//           {/* Keeps space for the pyramid */}
//           <div
//             className="h-[460px] w-full max-w-[min(76vw,520px)]"
//             aria-hidden="true"
//           />

//           {/* IETE-SF title */}
//           <div className="relative z-30 -mt-5 text-center sm:-mt-8">
//             <h1 className="text-4xl font-black uppercase tracking-[0.18em] text-white sm:text-6xl sm:tracking-[0.24em]">
//               IETE-SF
//             </h1>

//             <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-cyan-400 to-transparent sm:w-32" />

//             <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.3em] text-slate-400 sm:text-xs sm:tracking-[0.4em]">
//               Students’ Forum · BIT Sindri
//             </p>
//           </div>
//         </section>

//         {/* Weekly Segment */}
        
//         <section
//           id="weekly-segment"
//           className="relative z-30 mx-auto w-full max-w-6xl px-6 py-20 sm:py-28"
//         >
//           <div className="text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-300">
//               Discover · Learn · Grow
//             </p>

//             <h2 className="mt-5 text-3xl font-semibold tracking-wide text-white sm:text-5xl">
//               Weekly Segment
//             </h2>

//             <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

//             <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
//               Fresh ideas, technology insights, and knowledge worth sharing.
//             </p>
//           </div>

//           {/* Weekly segment content can be added here */}
//         </section>
// <WeeklyCube />

//         {/* Footer */}
//         <Footer />
//       </main>
//     </>
//   );
// }


// "use client";

// import IntroLoader from "./components/introloader";
// import Navbar from "./components/navbar";
// import Footer from "./components/footer";
// import WeeklyCube from "./components/weeklycube";

// export default function Home() {
//   return (
//     <>
//       <IntroLoader />

//       <main
//         id="home"
//         className="min-h-screen overflow-x-clip bg-[#070B18] text-white"
//       >
//         <Navbar />

//         {/* Tech Udbhav + Join Us buttons */}
//         <div className="absolute left-1/2 top-[125px] z-40 mt-5 flex -translate-x-1/2 items-center gap-3 sm:gap-5">
//           {[
//             {
//               label: "Tech Udbhav",
//               href: "https://techudbhav.ietebit.com/",
//             },
//             {
//               label: "Join Us",
//               href: "https://iete-induction-26.vercel.app/",
//             },
//           ].map((item) => (
//             <a
//               key={item.label}
//               href={item.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-white/15 bg-[#10131b] px-4 py-3 shadow-sm shadow-black/20 transition-[transform,border-color,background-color,box-shadow] duration-200 before:absolute before:left-4 before:right-4 before:top-0 before:h-px before:origin-left before:scale-x-0 before:bg-gradient-to-r before:from-transparent before:via-sky-400/80 before:to-transparent before:transition-transform before:duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#151923] hover:shadow-md hover:shadow-black/30 hover:before:scale-x-100 active:translate-y-0 sm:px-5"
//             >
//               <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-sky-300 shadow-[0_0_4px_rgba(125,211,252,0.35)] [animation-duration:2.4s]" />

//               <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-white">
//                 {item.label}
//               </span>

//               <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-base text-slate-300 transition-[transform,color,border-color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white/20 group-hover:text-white">
//                 ↗
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* Hero Section */}
//         <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-48 text-center">

//           {/* Background */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0 -z-10"
//             style={{
//               background: `
//                 radial-gradient(
//                   ellipse at 50% 45%,
//                   rgba(30, 48, 80, 0.20) 0%,
//                   transparent 65%
//                 ),
//                 linear-gradient(
//                   145deg,
//                   #0b0e16 0%,
//                   #080b13 55%,
//                   #05070c 100%
//                 )
//               `,
//             }}
//           />

//           {/* Subtle technical grid */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
//             style={{
//               backgroundImage: `
//                 linear-gradient(rgba(148, 163, 184, 0.07) 1px, transparent 1px),
//                 linear-gradient(90deg, rgba(148, 163, 184, 0.07) 1px, transparent 1px)
//               `,
//               backgroundSize: "72px 72px",
//               maskImage:
//                 "radial-gradient(ellipse at center, black, transparent 75%)",
//               WebkitMaskImage:
//                 "radial-gradient(ellipse at center, black, transparent 75%)",
//             }}
//           />

//           <div className="relative z-10 mx-auto max-w-5xl">

//             {/* Forum identity */}
//             <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.025] px-4 py-2">
//               <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />

//               <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-slate-400 sm:text-xs">
//                 IETE Students’ Forum · BIT Sindri
//               </span>
//             </div>

//             {/* Main heading */}
//             <h1 className="mt-9 text-[clamp(3.5rem,11vw,8rem)] font-semibold leading-[0.95] tracking-[-0.075em] text-white">
//               IETE<span className="text-slate-500">-</span>SF
//             </h1>

//             <div className="mx-auto mt-7 h-px w-20 bg-gradient-to-r from-transparent via-slate-400/60 to-transparent" />

//             {/* Introduction */}
//             <p className="mx-auto mt-7 max-w-2xl text-lg font-medium leading-relaxed text-slate-200 sm:text-2xl">
//               A community driven by technology, ideas, and innovation.
//             </p>

//             <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
//               Explore new possibilities, learn together, and turn curiosity
//               into meaningful experiences.
//             </p>
//           </div>

//           {/* Scroll indicator */}
//           <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[9px] font-medium uppercase tracking-[0.3em] text-slate-500">
//             <span>Scroll to explore</span>
//             <span className="text-base">↓</span>
//           </div>
//         </section>

//         {/* Weekly Segment */}
//         <section
//           id="weekly-segment"
//           className="relative z-30 mx-auto w-full max-w-6xl px-6 py-20 sm:py-28"
//         >
//           <div className="text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-300">
//               Discover · Learn · Grow
//             </p>

//             <h2 className="mt-5 text-3xl font-semibold tracking-wide text-white sm:text-5xl">
//               Weekly Segment
//             </h2>

//             <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

//             <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
//               Fresh ideas, technology insights, and knowledge worth sharing.
//             </p>
//           </div>

//           {/* Weekly segment content can be added here */}
//         </section>

//         <WeeklyCube />

//         <Footer />
//       </main>
//     </>
//   );
// }




// "use client";
// import dynamic from "next/dynamic";
// import HeroOverlay from "./components/HeroOverlay";

// const TechWorld = dynamic(() => import("./components/TechWorld"), {
//   ssr: false,
// });


// import IntroLoader from "./components/introloader";
// import Navbar from "./components/navbar";
// import Footer from "./components/footer";
// import WeeklyCube from "./components/weeklycube";

// // console.log("IMPORT CHECK", {
// //   IntroLoader,
// //   Navbar,
// //   Footer,
// //   WeeklyCube,
// //   Image,
// // });

// export default function Home() {
// //   console.log("COMPONENT CHECK:", {
// //   IntroLoader,
// //   Navbar,
// //   Footer,
// //   WeeklyCube,
// //   Image,
// // });
//   return (
//     <>
//       <IntroLoader />

//       <main
//         id="home"
//         className="min-h-screen w-full overflow-x-clip bg-[#070B18] text-white"
//       >
//         <Navbar />


//         <section className="techworld-hero" aria-label="IETE technology road">
//           <TechWorld />
//           <HeroOverlay />
//           <div className="techworld-fade" aria-hidden="true" />
//         </section>

//         <section id="who-we-are" className="relative z-10 -mt-px bg-[#070B18] px-6 pb-16 pt-12 text-center sm:px-12 md:px-20">
//           <p className="text-xs font-semibold uppercase tracking-[0.5em] text-cyan-300/80">
//             Who We Are
//           </p>
//           <h2 className="mt-5 font-[var(--font-heading)] text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
//             Advancing Technology.
//             <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">
//               Inspiring Innovation.
//             </span>
//           </h2>
//           <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
//             The Institution of Electronics and Telecommunication Engineers
//             (IETE), established in 1953, is a national professional body
//             promoting excellence in Electronics, Telecommunication and
//             Information Technology. At BIT Sindri, the IETE Students&apos; Forum
//             was established in 2007 to connect learning with hands-on
//             experience, collaboration and innovation.
//           </p>
//           <a
//             href="/about"
//             className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-white sm:text-base"
//           >
//             Discover Our Story <span aria-hidden="true">→</span>
// =======
//         {/* HERO */}
//         <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-40">

//           {/* Restrained background lighting */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute left-1/2 top-[43%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.055] blur-[130px] sm:h-[680px] sm:w-[680px]"
//           />

//           {/* Action buttons */}
//           <div className="absolute left-1/2 top-[112px] z-40 flex -translate-x-1/2 items-center gap-2.5 sm:gap-4">
//             {[
//               {
//                 label: "Tech Udbhav",
//                 href: "https://techudbhav.ietebit.com/",
//               },
//               {
//                 label: "Join Us",
//                 href: "https://induction.ietebit.com/",
//               },
//             ].map((item) => (
//               <a
//                 key={item.label}
//                 href={item.href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group flex items-center gap-3 rounded-lg border border-white/[0.12] bg-[#0B1222]/90 px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-[#101B30] sm:px-5 sm:py-3"
//               >
//                 <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />

//                 <span className="whitespace-nowrap text-xs font-medium tracking-wide text-slate-100 sm:text-sm">
//                   {item.label}
//                 </span>

//                 <span className="text-sm text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300">
//                   ↗
//                 </span>
//               </a>
//             ))}
//           </div>

//           {/* Brand identity */}
//           <div className="relative z-10 flex w-full flex-col items-center">
//             <Image
//               src="/iete-3d.svg"
//               alt="IETE Students' Forum 3D emblem"
//               width={700}
//               height={700}
//               priority
//               className="h-auto w-[min(76vw,340px)] object-contain sm:w-[min(58vw,440px)] lg:w-[min(42vw,490px)]"
//             />

//             <div className="mt-[-12px] flex w-full flex-col items-center sm:mt-[-20px]">
//               <Image
//                 src="/iete-sf.svg"
//                 alt="IETE Students' Forum"
//                 width={1000}
//                 height={300}
//                 priority
//                 className="h-auto w-[min(86vw,480px)] object-contain sm:w-[min(72vw,560px)] lg:w-[min(48vw,610px)]"
//               />

//               <div className="mt-5 flex items-center gap-3">
//                 <span className="h-px w-8 bg-blue-400/40 sm:w-12" />
//                 <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-slate-400 sm:text-[11px] sm:tracking-[0.42em]">
//                   BIT Sindri
//                 </p>
//                 <span className="h-px w-8 bg-blue-400/40 sm:w-12" />
//               </div>
//             </div>
//           </div>

//           {/* Scroll indicator */}
//           <a
//             href="#weekly-segment"
//             className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-medium uppercase tracking-[0.3em] text-slate-500 transition-colors hover:text-slate-300"
//           >
//             Explore
//             <span className="h-8 w-px bg-gradient-to-b from-blue-400/70 to-transparent" />

//           </a>
//         </section>

//         {/* WEEKLY SEGMENT INTRO */}
//         <section
//           id="weekly-segment"
//           className="relative overflow-hidden px-6 pb-14 pt-24 sm:pb-20 sm:pt-32"
//         >
//           <div className="mx-auto max-w-6xl">
//             <div className="flex flex-col items-center text-center">
//               <div className="mb-5 flex items-center gap-3">
//                 <span className="h-px w-7 bg-blue-400/60" />
//                 <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-blue-300 sm:text-xs">
//                   Discover · Learn · Grow
//                 </p>
//                 <span className="h-px w-7 bg-blue-400/60" />
//               </div>

//               <h1 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
//                 Weekly Segment
//               </h1>

//               <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
//                 Fresh ideas, technology insights, and knowledge worth sharing.
//                 Explore what keeps our community learning and creating.
//               </p>
//             </div>
//           </div>
//         </section>

//         <WeeklyCube />

//         <Footer />
//       </main>
//     </>
//   );
// }




import HomeClient from "./HomeClient";

export const metadata = {
  title: {
    absolute:
      "IETE Students' Forum, BIT Sindri | Electronics & Telecommunication",
  },

  description:
    "Welcome to the official website of IETE Students' Forum, BIT Sindri. Explore our activities, events, members, and initiatives in electronics and telecommunication engineering.",

  alternates: {
    canonical: "https://ietebit.com/",
  },

  robots: {
    index: process.env.SEO_INDEXING_ENABLED === "true",
    follow: true,
  },
};

export default function HomePage() {
  return <HomeClient />;
}
