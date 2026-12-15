"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import BrandText from "./BrandText";

export default function ProjectCard({ project, index = 0, onViewDetails }) {
  const githubUrl = project.githubUrl || project.githubLink;
  const liveUrl = project.liveUrl || project.liveLink;
  const hasGithub = githubUrl && githubUrl !== "#";
  const hasLiveDemo = liveUrl && liveUrl !== "#";
  const title = String(project.title || "Project").split("—")[0].trim();
  const subtitle =
    project.category ||
    String(project.title || "").split("—")[1]?.trim() ||
    "Web Application";
  const tags = (project.technologies || []).slice(0, 3);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#07130c] shadow-[0_26px_60px_-30px_rgba(0,0,0,0.95)] transition duration-500 hover:-translate-y-1.5 hover:border-emerald-400/45 hover:shadow-[0_34px_70px_-28px_rgba(46,230,107,0.35)]">
      <Link
        href={`/projects/${project.id}`}
        className="relative block overflow-hidden"
        aria-label={`${title} — view case study`}
      >
        <div className="aspect-[16/10] overflow-hidden bg-[#0a1a10]">
          {project.image ? (
            <img
              src={project.image}
              alt={`${title} project preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(46,230,107,0.28),transparent_65%)] px-6 text-center">
              <span className="font-display text-2xl font-bold text-emerald-200"><BrandText text={title} /></span>
            </div>
          )}
        </div>
        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-200 backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07130c] via-transparent to-transparent opacity-80" aria-hidden="true" />
      </Link>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[19px] font-bold tracking-tight text-white">
              <Link href={`/projects/${project.id}`} className="transition-colors hover:text-[#57f287]">
                <BrandText text={title} />
              </Link>
            </h3>
            <p className="mt-0.5 truncate text-[13px] text-zinc-400">{subtitle}</p>
          </div>
          <Link
            href={`/projects/${project.id}`}
            aria-label={`${title} case study`}
            className="mt-0.5 shrink-0 rounded-full border border-white/10 p-1.5 text-zinc-300 transition hover:border-emerald-400/60 hover:text-[#2ee66b]"
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4 text-[13px] font-semibold">
          <Link href={`/projects/${project.id}`} className="text-[#57f287] transition hover:text-white">
            Case Study
          </Link>
          {hasLiveDemo && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-200 transition hover:text-[#57f287]"
            >
              <Globe size={14} aria-hidden="true" /> Live Demo
            </a>
          )}
          {hasGithub && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-200 transition hover:text-[#57f287]"
            >
              <FaGithub size={15} aria-hidden="true" /> Source
            </a>
          )}
          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(project)}
              className="ml-auto text-zinc-400 transition hover:text-white"
            >
              Quick View
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
