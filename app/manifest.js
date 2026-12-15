export default function manifest() {
  return {
    name: "Fuad Portfolio",
    short_name: "Fuad Portfolio",
    description:
      "Fuad Al Maimun — Full Stack Developer portfolio with React, Next.js and Node.js projects.",
    start_url: "/",
    display: "standalone",
    background_color: "#020604",
    theme_color: "#020604",
    icons: [
      {
        src: "/images/profile.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
