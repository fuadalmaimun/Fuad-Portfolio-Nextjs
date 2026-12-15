import Navbar from "@/components/Navbar";
import SkillsShowcase from "@/components/SkillsShowcase";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Skills",
  alternates: { canonical: "/skills" },
  description: "Technical skills and technologies Fuad Al Maimun specializes in.",
};

export default function SkillsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#020604] text-zinc-100">
      <Navbar />
      <div className="lg:pl-[84px]">
      <main className="pt-20 lg:pt-8">
        <SkillsShowcase />
      </main>
      <Footer />
      </div>
    </div>
  );
}
