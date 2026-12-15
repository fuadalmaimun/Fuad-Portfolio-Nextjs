import Navbar from "@/components/Navbar";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Education",
  alternates: { canonical: "/education" },
  description: "Academic and professional education journey of Fuad Al Maimun.",
};

export default function EducationPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#020604] text-zinc-100">
      <Navbar />
      <div className="lg:pl-[84px]">
      <main className="pt-20 lg:pt-8">
        <Education />
      </main>
      <Footer />
      </div>
    </div>
  );
}
