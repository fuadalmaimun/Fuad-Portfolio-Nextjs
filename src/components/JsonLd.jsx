
export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://fuad-al-maimun.vercel.app/#website",
        name: "Fuad Portfolio",
        alternateName: ["Fuad Al Maimun", "Fuad Al Maimun Portfolio"],
        inLanguage: "en",
        url: "https://fuad-al-maimun.vercel.app/",
        publisher: {
          "@id": "https://fuad-al-maimun.vercel.app/#person",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://fuad-al-maimun.vercel.app/#profilepage",
        url: "https://fuad-al-maimun.vercel.app/",
        name: "Fuad Al Maimun | Full Stack Developer — Fuad Portfolio",
        isPartOf: { "@id": "https://fuad-al-maimun.vercel.app/#website" },
        mainEntity: { "@id": "https://fuad-al-maimun.vercel.app/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://fuad-al-maimun.vercel.app/#person",
        name: "Fuad Al Maimun",
        alternateName: "fuadalmaimun",
        url: "https://fuad-al-maimun.vercel.app/",
        image: [
          "https://fuad-al-maimun.vercel.app/profile.png.jpeg",
          "https://fuad-al-maimun.vercel.app/images/Fuad2.png",
          "https://fuad-al-maimun.vercel.app/images/og-image.png",
        ],
        jobTitle: "Full Stack Developer",
        description:
          "Fuad Al Maimun is a Full Stack Developer from Dhaka, Bangladesh building web applications with React, Next.js, TypeScript, Node.js, Express and MongoDB. Projects include PizzaHub, ParcelPro, StyleNest and HireLoop.",
        email: "mailto:fuadmaymun0@gmail.com",
        address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
        knowsAbout: ["React","Next.js","TypeScript","JavaScript","Node.js","Express.js","MongoDB","Tailwind CSS","REST APIs","Full Stack Web Development"],
        sameAs: [
          "https://github.com/fuadalmaimun",
          "https://www.instagram.com/fuadalmaimun/",
          "https://www.linkedin.com/in/fuad-al-maimun",
          "https://www.facebook.com/fuadalmaimun1",
        ],
      },
    ],
    
  };

  

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
