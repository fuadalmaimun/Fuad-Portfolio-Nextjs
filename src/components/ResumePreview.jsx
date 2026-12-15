"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Briefcase,
  Code2,
  Download,
  Eye,
  FileText,
  GraduationCap,
  User,
  X,
} from "lucide-react";
import { SITE } from "../data/site";

const POINTS = [
  { label: "Professional Summary", Icon: User },
  { label: "Skills & Technologies", Icon: Code2 },
  { label: "Projects & Experience", Icon: Briefcase },
  { label: "Education & More", Icon: GraduationCap },
];

/**
 * "View Resume" button + picture-style preview card.
 * The card is fixed in the viewport (stays in place while the page scrolls
 * behind it) and opens/closes smoothly. Right side shows the resume itself;
 * the green button downloads the PDF.
 */
export default function ResumePreview() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [assets, setAssets] = useState(null);

  // Lazy-load the embedded resume preview/PDF only when first opened.
  useEffect(() => {
    if (open && !assets) {
      import("../data/resume-assets")
        .then((mod) => setAssets(mod))
        .catch(() => {});
    }
  }, [open, assets]);
  const closeTimer = useRef(null);
  const closeButtonRef = useRef(null);

  const close = useCallback(() => {
    setClosing(true);
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 260);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-ghost"
        aria-haspopup="dialog"
      >
        <Eye size={17} aria-hidden="true" /> View Resume
      </button>

      {/* Portal to body: the hero's rise animation transform would otherwise
          become the containing block and collapse the fixed modal. */}
      {open &&
        createPortal(
        <div
          className={`resume-modal-backdrop fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-md sm:p-6 ${
            closing ? "is-closing" : ""
          }`}
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Preview My Resume"
            onClick={(event) => event.stopPropagation()}
            className={`resume-modal-card relative my-auto w-full max-w-6xl overflow-hidden rounded-[26px] border border-emerald-400/35 bg-[#04120a]/95 shadow-[0_0_70px_rgba(46,230,107,0.28),0_40px_90px_-30px_rgba(0,0,0,0.95)] ${
              closing ? "is-closing" : ""
            }`}
          >
            {/* glow + waves decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 55% 60% at 18% 30%, rgba(46,230,107,0.16), transparent 62%), radial-gradient(ellipse 50% 55% at 88% 20%, rgba(46,230,107,0.14), transparent 60%), linear-gradient(150deg, rgba(10,38,22,0.85), rgba(2,10,5,0.96) 55%, rgba(6,28,16,0.9))",
              }}
            />
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-28 w-full text-emerald-400/25"
              viewBox="0 0 1200 160"
              preserveAspectRatio="none"
              fill="none"
            >
              <path d="M0 110 C 220 40, 420 150, 640 95 S 1040 30, 1200 90" stroke="currentColor" strokeWidth="1.4" />
              <path d="M0 135 C 240 70, 460 165, 680 115 S 1060 60, 1200 115" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <path d="M0 85 C 200 20, 400 125, 620 70 S 1020 10, 1200 65" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
            </svg>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label="Close resume preview"
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur transition hover:rotate-90 hover:border-emerald-300/70 hover:text-emerald-300"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="relative z-10 grid max-h-[92dvh] grid-cols-1 overflow-y-auto lg:grid-cols-[0.92fr_1.08fr] lg:overflow-visible">
              {/* Left copy */}
              <div className="flex flex-col justify-center px-6 pb-2 pt-8 sm:px-10 lg:py-12 lg:pr-4">
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-100">
                  <FileText size={15} className="text-emerald-300" aria-hidden="true" />
                  Resume Preview
                </p>

                <h2 className="font-display mt-5 text-5xl font-extrabold leading-[1.04] text-white sm:text-6xl">
                  Preview My
                  <span className="relative block w-fit text-[#2ee66b] drop-shadow-[0_0_24px_rgba(46,230,107,0.4)]">
                    Resume
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-[3px] w-3/5 rounded bg-gradient-to-r from-[#2ee66b] to-transparent"
                    />
                  </span>
                </h2>

                {/* curved arrow toward the resume */}
                <svg
                  aria-hidden="true"
                  className="ml-40 mt-1 hidden h-12 w-44 text-emerald-300/90 lg:block"
                  viewBox="0 0 180 52"
                  fill="none"
                >
                  <path d="M4 44 C 60 4, 130 2, 168 30" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M154 26 L169 32 L160 45" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                <p className="mt-4 max-w-[400px] text-[15px] leading-7 text-zinc-200 sm:text-base">
                  Check out my professional resume before downloading it.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3.5 min-[420px]:grid-cols-2 lg:grid-cols-1">
                  {POINTS.map(({ label, Icon }) => (
                    <li key={label} className="flex items-center gap-3.5 text-[15px] text-zinc-100">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-400/10 text-emerald-300 shadow-[0_0_18px_rgba(46,230,107,0.22)]">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>

                <a
                  href={assets?.RESUME_PDF_DATA_URI || SITE.resume.url}
                  download={SITE.resume.downloadName}
                  className="btn-neon mt-8 w-fit !px-8 !py-3.5 !text-[15px]"
                >
                  <Download size={18} aria-hidden="true" /> Download Resume
                </a>
              </div>

              {/* Right: the resume itself */}
              <div className="relative px-4 pb-6 pt-4 sm:px-8 lg:py-10 lg:pl-2 lg:pr-10">
                <div className="relative overflow-hidden rounded-[20px] border border-emerald-400/35 bg-white shadow-[0_30px_70px_-25px_rgba(0,0,0,0.9),0_0_45px_rgba(46,230,107,0.18)]">
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-[#2ee66b] px-3.5 py-1 text-xs font-bold text-[#04140a] shadow-[0_8px_22px_rgba(46,230,107,0.55)]">
                    New
                  </span>
                  <div className="resume-scroll max-h-[52dvh] overflow-y-auto lg:max-h-[74dvh]">
                    {assets ? (
                      <img
                        src={assets.RESUME_PREVIEW_SRC}
                        alt="Fuad Al Maimun — Full Stack Developer resume preview"
                        width={1000}
                        height={1413}
                        className="block h-auto w-full"
                      />
                    ) : (
                      <div className="project-skeleton aspect-[1000/1413] w-full" aria-hidden="true" />
                    )}
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-zinc-400 lg:text-left">
                  Scroll inside the card to read the full resume.
                </p>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
