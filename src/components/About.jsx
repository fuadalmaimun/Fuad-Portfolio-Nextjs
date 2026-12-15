"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight, Briefcase, Code2, Crown, Heart, Rocket, Sparkles } from "lucide-react";
import { PORTRAIT_SRC } from "../data/hero-assets";

const STATS = [
  { Icon: Code2, value: "6+", label: "Months Coding Experience" },
  { Icon: Rocket, value: "5+", label: "Projects Completed" },
  { Icon: Heart, value: "100%", label: "Dedication" },
  { Icon: Briefcase, value: "Open", label: "For Opportunities" },
];

const About = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
      <div
        ref={ref}
        className="reveal neon-panel relative mx-auto max-w-[1360px] rounded-[36px] px-6 py-12 sm:px-10 lg:rounded-[48px] lg:px-14 lg:py-16"
      >
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#2ee66b]/8 blur-[100px]" aria-hidden="true" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[300px_1fr_380px] xl:gap-16">
          {/* Tilted photo card */}
          <div className="relative mx-auto w-[min(78vw,290px)] lg:w-full">
            <Crown
              className="absolute -top-9 left-2 z-20 -rotate-12 text-zinc-100"
              size={40}
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <Sparkles
              className="absolute -right-3 top-2 z-20 text-amber-300"
              size={26}
              aria-hidden="true"
            />
            <div className="relative -rotate-6 overflow-hidden rounded-[26px] border border-white/25 bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-700 shadow-[0_36px_70px_-28px_rgba(0,0,0,0.9)]">
              <img
                src={PORTRAIT_SRC}
                alt="Fuad Al Maimun portrait"
                width={640}
                height={922}
                loading="lazy"
                className="aspect-[4/4.7] w-full object-cover object-[50%_12%] grayscale contrast-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10" aria-hidden="true" />
            </div>
            <span className="absolute -right-2 bottom-10 z-20 -rotate-6 rounded-xl bg-[#2ee66b] px-4 py-2.5 text-center text-[15px] font-extrabold leading-tight text-[#04140a] shadow-[0_16px_36px_-10px_rgba(46,230,107,0.8)] sm:-right-8">
              Full Stack
              <span className="block">Developer</span>
            </span>
            <svg className="absolute -bottom-8 -left-4 h-14 w-24 text-zinc-300/70" viewBox="0 0 100 56" fill="none" aria-hidden="true">
              <path d="M6 4 C 2 34, 30 52, 82 46" stroke="currentColor" strokeWidth="1.6" />
              <path d="M72 38 L84 46 L70 50" stroke="currentColor" strokeWidth="1.6" fill="none" />
            </svg>
          </div>

          {/* Copy */}
          <div>
            <p className="eyebrow">About Me</p>
            <h2 className="font-display mt-4 text-4xl font-bold italic leading-[1.12] text-white sm:text-5xl">
              Turning Ideas Into
              <span className="block">
                Powerful <span className="text-[#2ee66b]">Solutions</span>
              </span>
            </h2>
            <p className="mt-5 max-w-[520px] text-[15px] leading-7 text-zinc-300 sm:text-base">
              I&apos;m Fuad Al Maimun, a passionate Full Stack Developer from
              Kishoreganj, Bangladesh. I love solving real-world problems with
              clean code and modern technologies.
            </p>
            <a href="#projects" className="btn-outline-green mt-7">
              Know More About Me <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 overflow-hidden rounded-[26px] border border-white/10 bg-black/35">
            {STATS.map(({ Icon, value, label }, i) => (
              <div
                key={label}
                className={`flex flex-col items-center px-4 py-7 text-center transition-colors hover:bg-[#2ee66b]/[0.05] ${
                  i % 2 === 0 ? "border-r border-white/10" : ""
                } ${i < 2 ? "border-b border-white/10" : ""}`}
              >
                <Icon size={26} className="text-[#2ee66b]" aria-hidden="true" />
                <span className="font-display mt-2.5 text-[34px] font-bold leading-none text-white">
                  {value}
                </span>
                <span className="mt-2 text-[12.5px] leading-snug text-zinc-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
