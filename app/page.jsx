"use client";

import Navbar from "../src/components/Navbar";
import Hero from "../src/components/Hero";
import About from "../src/components/About";
import Projects from "../src/components/Projects";
import SkillsSection from "../src/components/SkillsSection";
import Education from "../src/components/Education";
import Contact from "../src/components/Contact";
import Footer from "../src/components/Footer";

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#020604] text-zinc-100">
      <Navbar />
      <div className="lg:pl-[84px]">
        <main className="relative">
          <Hero />
          <About />
          <Projects limit={3} showAllProjectsButton />
          <SkillsSection />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
