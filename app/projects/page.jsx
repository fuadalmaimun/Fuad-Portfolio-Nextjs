import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description:
    "Explore full-stack and frontend applications built by Fuad Al Maimun.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#020604] text-zinc-100">
      <Navbar />
      <div className="lg:pl-[84px]">
      <main className="pt-20 lg:pt-8">
        <Projects />
      </main>
      <Footer />
      </div>
    </div>
  );
}
