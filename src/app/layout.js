
// import { Geist_Mono, Space_Grotesk, Manrope } from "next/font/google";
// import "./globals.css";

// const manrope = Manrope({
//   variable: "--font-manrope",
//   subsets: ["latin"],
// });

// const spaceGrotesk = Space_Grotesk({
//   variable: "--font-space-grotesk",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title: "IETE-SF · BIT Sindri",
//   description: "Official website of IETE-SF, BIT Sindri.",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html
//       lang="en"
//       className={`${manrope.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-full antialiased">
//         <div id="iete-road-glyph-portal" className="techworld-svg-portal" />
//         {children}
//       </body>
//     </html>
//   );
// }

import SmoothScroll from "./components/SmoothScroll";
import { Geist_Mono, Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "IETE Students' Forum | BIT Sindri",
    template: "%s | IETE-SF BIT Sindri",
  },

  description:
    "Official website of IETE Students' Forum, BIT Sindri. Discover our events, technical initiatives, innovations, student community and activities in electronics and technology.",

    applicationName: "IETE Students' Forum, BIT Sindri",

 icons: {
  icon: "/iete-favicon.png",
  shortcut: "/iete-favicon.png",
  apple: "/iete-favicon.png",
},
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "IETE Students' Forum, BIT Sindri",
    title: "IETE Students' Forum | BIT Sindri",
    description:
      "Explore the official platform of IETE-SF BIT Sindri, connecting technology, innovation, learning and student collaboration.",
  },

  twitter: {
    card: "summary_large_image",
    title: "IETE Students' Forum | BIT Sindri",
    description:
      "Official platform of IETE-SF, BIT Sindri. Discover technology, innovation and student initiatives.",
  },

robots: {
  index: process.env.SEO_INDEXING_ENABLED === "true",
  follow: true,
},
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
     <body className="min-h-full antialiased">

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "IETE Students' Forum, BIT Sindri",
        alternateName: "IETE-SF",
        url: "https://ietebit.com",
        description:
          "The official website of IETE Students' Forum, BIT Sindri, showcasing student activities, technical events, innovation and initiatives in electronics and technology.",
      }),
    }}
  />

  <SmoothScroll>
  {children}
  </SmoothScroll>
</body>
    </html>
  );
}
