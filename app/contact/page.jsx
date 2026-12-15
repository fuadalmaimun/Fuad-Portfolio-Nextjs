import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact",
  description:
    "Contact Fuad Al Maimun, Full Stack Developer from Dhaka, Bangladesh, for web development projects and opportunities.",
  alternates: { canonical: "/contact" },
};

export function ContactSeoSchema() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Fuad", 
    "url": "https://fuad-al-maimun.vercel.app", 
    "jobTitle": "Full Stack Developer",
    "sameAs": [
      "https://github.com/fuadalmaimun",
      "https://www.linkedin.com/in/fuad-al-maimun",
      "https://www.facebook.com/fuadalmaimun1"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "fuadmaymun0@gmail.com",
      "contactType": "customer support"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#020604] text-zinc-100">
      <Navbar />
      <div className="lg:pl-[84px]">
      <main className="pt-20 lg:pt-8">
        <Contact />
      </main>
      <Footer />
      </div>
    </div>
  );
}
