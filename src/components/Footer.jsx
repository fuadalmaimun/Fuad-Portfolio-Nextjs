"use client";

import React, { useState, useEffect } from "react";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { ArrowUp, Heart, Mail } from "lucide-react";
import { SITE, SOCIALS } from "../data/site";

export const Footer = () => {
  const [socials, setSocials] = useState(SOCIALS);
  const [email, setEmail] = useState(SITE.email);

  useEffect(() => {
    fetch("/api/public/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && res?.data?.socials) {
          setSocials({ ...SOCIALS, ...res.data.socials });
        }
        if (res?.success && res?.data?.socials?.email) {
          setEmail(res.data.socials.email);
        }
      })
      .catch(() => {});
  }, []);

  const links = [
    { label: "LinkedIn", href: socials.linkedin, Icon: FaLinkedin },
    { label: "WhatsApp", href: socials.whatsapp, Icon: FaWhatsapp },
    { label: "Email", href: `mailto:${email}`, Icon: Mail, lucide: true },
    { label: "Facebook", href: socials.facebook, Icon: FaFacebook },
    { label: "Instagram", href: socials.instagram, Icon: FaInstagram },
    { label: "GitHub", href: socials.github, Icon: FaGithub },
  ].filter((l) => l.href);

  return (
    <footer id="footer" className="relative overflow-hidden px-6 pb-10 pt-4 sm:px-10 lg:px-14">
      {/* green wave lines */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full text-emerald-400/25"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {[0, 16, 32, 48, 64].map((dy) => (
          <path
            key={dy}
            d={`M0 ${96 + dy} C 240 ${30 + dy}, 420 ${150 + dy}, 720 ${92 + dy} C 1020 ${34 + dy}, 1200 ${140 + dy}, 1440 ${80 + dy}`}
            stroke="currentColor"
            strokeWidth="1.2"
            opacity={1 - dy / 110}
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/35 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1360px]">
        <div className="flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-bold text-white">
              Fuad Al <span className="text-[#2ee66b]">Maimun</span>
            </p>
            <p className="mt-1.5 text-sm text-zinc-400">
              Full Stack Developer — React, Next.js &amp; Node.js
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {links.map(({ label, href, Icon, lucide }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="social-ring !h-10 !w-10"
              >
                {lucide ? <Icon size={16} /> : <Icon size={16} />}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="social-ring !h-10 !w-10"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] pb-6 pt-6 text-[13px] text-zinc-400 sm:flex-row sm:items-center">
          <p>© 2026 Fuad Al Maimun. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with
            <Heart size={14} className="fill-red-500 text-red-500" aria-label="love" />
            in Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
