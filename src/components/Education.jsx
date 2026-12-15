"use client";

import React, { useEffect, useRef, useState } from "react";
import { Award, BookOpen, Calendar, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { educationData } from "../data/education";

// CMS copy may store "Ai-Driven"; display the correct "AI-Driven" casing
// without editing the database.
const displayText = (value) =>
  typeof value === "string" ? value.replace(/\bAi-/g, "AI-") : value;

const Education = ({ initialEducation = null }) => {
  const [eduList, setEduList] = useState(initialEducation || educationData);
  const ref = useRef(null);

  useEffect(() => {
    if (!initialEducation) {
      fetch("/api/public/education")
        .then((r) => (r.ok ? r.json() : null))
        .then((res) => {
          if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
            setEduList(res.data);
          }
        })
        .catch(() => {});
    }
  }, [initialEducation]);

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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getIcon = (iconName) => {
    if (iconName === "Award") return <Award size={24} className="text-[#57f287]" />;
    if (iconName === "BookOpen") return <BookOpen size={24} className="text-[#57f287]" />;
    return <GraduationCap size={24} className="text-[#57f287]" />;
  };

  return (
    <section id="education" className="relative overflow-hidden px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
      <div
        ref={ref}
        className="reveal neon-panel relative mx-auto max-w-[1360px] rounded-[36px] px-6 py-12 sm:px-10 lg:rounded-[48px] lg:px-14 lg:py-16"
      >
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#2ee66b]/8 blur-[100px]" aria-hidden="true" />
        <div className="relative">
          <p className="eyebrow">Education</p>
          <h2 className="font-display mt-4 text-4xl font-bold leading-[1.1] text-white sm:text-5xl">
            My Learning
            <span className="text-[#2ee66b]"> Journey</span>
          </h2>

          <div className="relative mt-12">
            <div className="absolute bottom-6 left-[27px] top-6 hidden w-px bg-gradient-to-b from-emerald-400/50 via-emerald-400/20 to-transparent md:block" aria-hidden="true" />
            <div className="space-y-6">
              {eduList.map((item, index) => (
                <article key={item.id || index} className="relative md:pl-20">
                  <span className="absolute left-[27px] top-8 z-10 hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#2ee66b] shadow-[0_0_16px_rgba(46,230,107,0.9)] md:block" aria-hidden="true" />
                  <div className="group rounded-[24px] border border-white/10 bg-black/35 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40 sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex min-w-0 items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/10">
                          {getIcon(item.icon)}
                        </div>
                        <div className="min-w-0">
                          {item.type && (
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57f287]">
                              {item.type}
                            </p>
                          )}
                          <h3 className="font-display mt-1 text-[22px] font-bold leading-snug text-white sm:text-2xl">
                            {displayText(item.degree)}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-zinc-300">{item.institution}</p>
                          {item.grade && (
                            <p className="mt-1.5 text-sm font-semibold text-[#57f287]">{item.grade}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 sm:shrink-0">
                        {item.period && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
                            <Calendar size={13} aria-hidden="true" /> {item.period}
                          </span>
                        )}
                        {item.location && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-zinc-400">
                            <MapPin size={12} aria-hidden="true" /> {item.location}
                          </span>
                        )}
                      </div>
                    </div>
                    {item.description && (
                      <p className="mt-5 text-sm leading-7 text-zinc-300">{displayText(item.description)}</p>
                    )}
                    {item.skills?.length > 0 && (
                      <div className="mt-5">
                        <h4 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#57f287]">
                          <CheckCircle2 size={14} aria-hidden="true" /> Key Focus &amp; Learnings
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-200"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
