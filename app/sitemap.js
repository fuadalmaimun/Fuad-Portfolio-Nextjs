const BASE = "https://fuad-al-maimun.vercel.app";

export default function sitemap() {
  const now = new Date();
  return [
    {
      url: `${BASE}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${BASE}/images/og-image.png`,
        `${BASE}/images/Fuad2.png`,
        `${BASE}/images/profile.png.jpeg`,
      ],
    },
    { url: `${BASE}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/skills`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/education`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
