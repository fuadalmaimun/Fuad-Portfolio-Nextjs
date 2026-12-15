import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Me",
  alternates: { canonical: "/about" },
  description:
    "Learn more about Fuad Al Maimun, full-stack web developer background, principles, and journey.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#020604] text-zinc-100">
      <Navbar />
      <div className="lg:pl-[84px]">
      <main className="pt-20 lg:pt-8">
        <About />
      </main>
      <Footer />
      </div>
    </div>
  );
}
