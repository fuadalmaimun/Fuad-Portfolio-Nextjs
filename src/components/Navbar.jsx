"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { NAV_ITEMS } from "./navbar/navData";

export { NAV_ITEMS };

const ICONS = {
  home: Home,
  about: User,
  projects: Briefcase,
  skills: Sparkles,
  education: GraduationCap,
  contact: Mail,
};

function Logo() {
  return (
    <span
      aria-hidden="true"
      className="font-display text-[34px] font-black italic leading-none text-[#2ee66b] drop-shadow-[0_0_14px_rgba(46,230,107,0.55)]"
    >
      F
    </span>
  );
}

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/projects")) setActiveSection("projects");
    else if (pathname === "/about") setActiveSection("about");
    else if (pathname === "/skills") setActiveSection("skills");
    else if (pathname === "/education") setActiveSection("education");
    else if (pathname === "/contact") setActiveSection("contact");
    else if (pathname === "/") setActiveSection("home");
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }
      const pos = window.scrollY + window.innerHeight * 0.38;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= pos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleNavClick = (e, item) => {
    setIsMobileMenuOpen(false);
    if (pathname === "/" && item.href.startsWith("/#")) {
      e.preventDefault();
      document
        .getElementById(item.id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(item.id);
      window.history.replaceState(null, "", item.href);
    }
  };

  return (
    <>
      {/* Desktop slim sidebar */}
      <header className="fixed inset-y-0 left-0 z-50 hidden w-[84px] flex-col items-center border-r border-emerald-400/10 bg-[#020604]/95 py-6 backdrop-blur-xl lg:flex">
        <Link href="/" aria-label="Fuad Al Maimun — home" className="mb-12">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="flex flex-col items-stretch gap-1.5 self-stretch">
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.id] || Home;
            const active = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={active ? "true" : undefined}
                className={`group relative flex flex-col items-center gap-1.5 py-3 text-[11px] font-medium transition-colors ${
                  active ? "text-[#2ee66b]" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-9 w-[3px] -translate-y-1/2 rounded-r bg-[#2ee66b] shadow-[0_0_12px_rgba(46,230,107,0.9)]" />
                )}
                <Icon size={19} strokeWidth={active ? 2.4 : 2} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col items-center gap-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#2ee66b] shadow-[0_0_10px_rgba(46,230,107,0.9)]" />
          <span className="text-[9px] uppercase tracking-[0.22em] text-zinc-500 [writing-mode:vertical-rl]">
            Open to work
          </span>
        </div>
      </header>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-emerald-400/10 bg-[#020604]/95 backdrop-blur-xl lg:hidden">
        <div className="flex h-16 items-center justify-between px-5">
          <Link href="/" aria-label="Fuad Al Maimun — home">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/25 text-zinc-100 transition hover:bg-emerald-400/10"
          >
            {isMobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <div
          id="mobile-navigation"
          aria-hidden={!isMobileMenuOpen}
          className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
            isMobileMenuOpen ? "max-h-[420px] opacity-100" : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-2 px-5 pb-5">
            {NAV_ITEMS.map((item) => {
              const Icon = ICONS[item.id] || Home;
              const active = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  className={`flex min-h-12 items-center gap-2.5 rounded-2xl border px-4 text-sm font-medium transition ${
                    active
                      ? "border-emerald-400/50 bg-emerald-400/10 text-[#2ee66b]"
                      : "border-white/10 bg-white/[0.03] text-zinc-200"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
};

export default Navbar;
