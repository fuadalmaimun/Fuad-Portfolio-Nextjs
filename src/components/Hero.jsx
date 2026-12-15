"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SITE, SOCIALS } from "../data/site";
import { PORTRAIT_SRC, ROCK_SRC, TREE_SRC } from "../data/hero-assets";

const Hero = ({ initialProfile = null }) => {
  const [profile, setProfile] = useState(initialProfile);

  useEffect(() => {
    if (!initialProfile) {
      fetch("/api/public/profile")
        .then((r) => (r.ok ? r.json() : null))
        .then((res) => {
          if (res?.success && res?.data) setProfile(res.data);
        })
        .catch(() => {});
    }
  }, [initialProfile]);

  const email = profile?.email || SITE.email;
  const resumeUrl = profile?.resumeUrl || SITE.resume.url;
  const resumeName = profile?.resumeDownloadName || SITE.resume.downloadName;

  const socials = [
    { label: "GitHub", href: SOCIALS.github, Icon: FaGithub },
    { label: "LinkedIn", href: SOCIALS.linkedin, Icon: FaLinkedin },
    { label: "Instagram", href: SOCIALS.instagram, Icon: FaInstagram },
    { label: "Email", href: `mailto:${email}`, Icon: Mail, lucide: true },
  ];

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 px-5 pb-0 pt-24 sm:px-10 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:pt-10 xl:px-20">
        {/* Copy */}
        <div className="relative z-20 flex flex-col justify-center pb-4 pt-2 lg:pb-28 lg:pt-16">
          <p className="rise inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-zinc-200 backdrop-blur">
            <span aria-hidden="true">👋</span> Hello, I&apos;m
          </p>

          <h1 className="rise rise-1 font-display mt-5 text-[17vw] font-extrabold leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[92px] xl:text-[108px]">
            Fuad Al
            <span className="block text-[#2ee66b] drop-shadow-[0_0_26px_rgba(46,230,107,0.35)]">
              Maimun
            </span>
          </h1>

          <p className="rise rise-2 font-display mt-4 text-2xl font-semibold text-zinc-100 sm:text-[32px]">
            Full Stack Developer{" "}
            <span className="text-[#2ee66b]" aria-hidden="true">—</span>
          </p>

          <p className="rise rise-2 mt-4 max-w-[520px] text-[15px] leading-7 text-zinc-300 sm:text-base">
            I craft modern, high-performance web applications with React,
            Next.js, and Node.js to build better digital experiences.
          </p>

          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3.5">
            <a href="#projects" className="btn-neon">
              Explore My Work <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={resumeUrl} download={resumeName} className="btn-ghost">
              <Download size={17} aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className="rise rise-4 mt-8 flex items-center gap-3">
            {socials.map(({ label, href, Icon, lucide }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="social-ring"
              >
                {lucide ? <Icon size={18} /> : <Icon size={18} />}
              </a>
            ))}
          </div>
        </div>

        {/* Portrait scene */}
        <div className="relative z-10 mx-auto w-full max-w-[620px] lg:max-w-none">
          <div className="relative h-[480px] sm:h-[560px] lg:h-full lg:min-h-[100svh]">
            <div
              className="moon absolute right-[-12%] top-[-4%] aspect-square w-[88%] max-w-[620px] lg:right-[-6%] lg:top-[2%] lg:w-[112%]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-[6%] top-[38%] h-64 w-64 rounded-full bg-[#2ee66b]/20 blur-[90px]"
              aria-hidden="true"
            />
            {/* orbit arc */}
            <svg
              className="pointer-events-none absolute right-[2%] top-[16%] h-[62%] w-[92%] text-emerald-300/50"
              viewBox="0 0 400 400"
              fill="none"
              aria-hidden="true"
            >
              <ellipse cx="200" cy="200" rx="196" ry="150" transform="rotate(-24 200 200)" stroke="currentColor" strokeWidth="1.4" />
            </svg>

            <p className="font-hand absolute right-1 top-[24%] max-w-[46vw] z-20 -rotate-6 text-[26px] leading-tight text-zinc-100 sm:right-4 sm:text-[32px] lg:top-[27%]">
              Build. Innovate.
              <span className="block pl-8">Grow.</span>
              <span className="mt-1 block h-[2px] w-24 rotate-[-4deg] rounded bg-[#2ee66b]/80" aria-hidden="true" />
            </p>

            {/* clouds */}
            <div className="pointer-events-none absolute bottom-[13%] left-[-6%] h-28 w-72 rounded-full bg-zinc-400/14 blur-2xl" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-[17%] left-[8%] h-20 w-52 rounded-full bg-zinc-300/10 blur-xl" aria-hidden="true" />

            <img
              src={PORTRAIT_SRC}
              alt="Fuad Al Maimun wearing a black suit and white shirt"
              width={640}
              height={922}
              fetchPriority="high"
              className="absolute bottom-[6%] left-1/2 z-10 h-[82%] w-auto max-w-[88%] -translate-x-1/2 object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.65)] lg:h-[86%]"
            />

            <img
              src={TREE_SRC}
              alt=""
              aria-hidden="true"
              width={424}
              height={388}
              className="hero-tree float-soft absolute bottom-[16%] right-0 z-10 w-32 sm:w-40 lg:bottom-[18%] lg:right-[1%] lg:w-48"
            />

            <img
              src={ROCK_SRC}
              alt=""
              aria-hidden="true"
              width={740}
              height={126}
              className="hero-rock absolute -bottom-2 left-1/2 z-20 w-[150%] max-w-none -translate-x-1/2 lg:w-[165%]"
            />

            <a
              href="#about"
              className="absolute bottom-5 left-2 z-30 hidden flex-col items-center gap-1.5 text-[11px] text-zinc-300 transition hover:text-[#2ee66b] sm:flex lg:left-6"
              aria-label="Scroll down to About section"
            >
              <span className="flex h-9 w-[22px] items-start justify-center rounded-full border-[1.5px] border-zinc-300/80 pt-1.5">
                <span className="scroll-dot h-2 w-1 rounded-full bg-zinc-100" />
              </span>
              Scroll Down
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
