"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Send } from "lucide-react";
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiMongodb,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { SHOWCASE_SKILLS } from "../data/showcase-skills";

const VsCodeIcon = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#2aa7e0" aria-hidden="true">
    <path d="M17.5 2 7 11.5 2.5 8 1 9.2l4.2 3.3L1 15.8 2.5 17 7 13.5 17.5 23 22 20.8V4.2L17.5 2Zm0 16.2-7.3-5.7 7.3-5.7v11.4Z" />
  </svg>
);

const WANTED = [
  { name: "React", match: ["react", "react.js"], Icon: SiReact, color: "#61dafb" },
  { name: "Next.js", match: ["next.js", "next"], Icon: SiNextdotjs, color: "#ffffff" },
  { name: "TypeScript", match: ["typescript"], Icon: SiTypescript, color: "#3b9be0" },
  { name: "Tailwind CSS", match: ["tailwind css", "tailwind"], Icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Node.js", match: ["node.js", "node"], Icon: FaNodeJs, color: "#6cc24a" },
  { name: "Express", match: ["express", "express.js"], Icon: SiExpress, color: "#e5e7eb" },
  { name: "MongoDB", match: ["mongodb", "mongo"], Icon: SiMongodb, color: "#47a248" },
  { name: "Git", match: ["git", "git & github"], Icon: SiGit, color: "#f05032" },
  { name: "GitHub", match: ["github", "git & github"], Icon: SiGithub, color: "#ffffff" },
  { name: "VS Code", match: ["vs code", "vscode", "visual studio code"], Icon: VsCodeIcon, color: "#2aa7e0" },
];

export default function SkillsShowcase() {
  const [skills, setSkills] = useState(SHOWCASE_SKILLS);
  const ref = useRef(null);

  useEffect(() => {
    fetch("/api/public/skills", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((result) => {
        if (Array.isArray(result?.data) && result.data.length > 0) {
          setSkills(result.data);
        }
      })
      .catch(() => {});
  }, []);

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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cmsNames = new Set(
    skills.map((s) => String(s.name || "").trim().toLowerCase())
  );
  // Show the mockup's ten technologies; CMS entries confirm availability,
  // and the static showcase list is the fallback when the CMS is empty.
  // CMS confirms the skill set; the design's ten are always shown so the
  // row never collapses if a CMS entry is renamed.
  const visible = WANTED.filter(
    (w) => cmsNames.size === 0 || w.match.some((m) => cmsNames.has(m)) || w.name === "VS Code" || w.name === "GitHub"
  );

  return (
    <div ref={ref} className="reveal grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="neon-panel rounded-[32px] px-6 py-9 sm:px-9 lg:rounded-[40px]">
        <div className="grid items-center gap-8 lg:grid-cols-[240px_1fr]">
          <div>
            <p className="text-[13px] font-medium text-zinc-300">Skills &amp; Expertise</p>
            <h2 className="font-display mt-2 text-4xl font-bold leading-[1.12] text-white">
              Technologies
              <span className="block text-[#2ee66b]">I Work With</span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              A toolkit of modern technologies I use to bring ideas to life.
            </p>
          </div>
          <ul className="grid grid-cols-5 gap-x-1 gap-y-7 sm:gap-x-2" aria-label="Technologies">
            {visible.map(({ name, Icon, color }) => (
              <li
                key={name}
                className="group flex min-w-0 flex-col items-center gap-2.5 text-center"
              >
                <span className="transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-110">
                  <Icon size={32} color={color} aria-hidden="true" />
                </span>
                <span className="max-w-full break-words text-[11px] font-medium leading-tight text-zinc-300 sm:text-xs">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[32px] border border-emerald-400/35 bg-[linear-gradient(150deg,rgba(46,230,107,0.14),rgba(4,18,9,0.92)_58%)] px-7 py-9 lg:rounded-[40px]">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#2ee66b]/18 blur-[70px]" aria-hidden="true" />
        <div className="relative flex items-start gap-4">
          <Send size={44} className="mt-1 shrink-0 -rotate-12 text-[#2ee66b]" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-bold text-white">Let&apos;s Work Together!</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-300">
              Have a project in mind? Let&apos;s discuss how I can help you.
            </p>
            <a href="#contact" className="btn-neon mt-5 !min-h-11 px-6 text-sm">
              Contact Me <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <svg className="pointer-events-none absolute bottom-3 right-5 h-10 w-28 text-emerald-300/50" viewBox="0 0 112 40" fill="none" aria-hidden="true">
          <path d="M4 34 C 34 6, 62 38, 88 14 C 98 5, 108 12, 102 22 C 97 30, 86 26, 90 17" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
    </div>
  );
}
