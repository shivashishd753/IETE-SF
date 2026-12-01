
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/dashboard/"],
    },
    sitemap: "https://ietebit.com/sitemap.xml",
    host: "https://ietebit.com",
  };
}
