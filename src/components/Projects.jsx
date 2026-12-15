"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectsData } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectDetailsModal from "./ProjectDetailsModal";
import { sortProjectsByDisplayOrder } from "@/lib/project-sorting";

export const Projects = ({
  initialProjects = null,
  limit = null,
  showAllProjectsButton = false,
}) => {
  // Start with skeletons (not the static fallback) so visitors never see
  // fallback projects flash before the CMS data swaps in. The fallback is
  // only used if the CMS fetch fails, is empty, or times out.
  const [projectsList, setProjectsList] = useState(() =>
    initialProjects ? sortProjectsByDisplayOrder(initialProjects) : null
  );
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (initialProjects) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    fetch("/api/public/projects", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
          setProjectsList(sortProjectsByDisplayOrder(res.data));
        } else {
          setProjectsList(sortProjectsByDisplayOrder(projectsData));
        }
      })
      .catch(() => {
        setProjectsList(sortProjectsByDisplayOrder(projectsData));
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [initialProjects]);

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
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isLoading = projectsList === null;
  const visibleProjects = isLoading
    ? []
    : limit
      ? projectsList.slice(0, limit)
      : projectsList;
  const isHome = Boolean(limit);
  const skeletonCount = limit || 6;

  const skeletonCards = (
    <>
      <span className="sr-only" role="status">
        Loading projects…
      </span>
      {Array.from({ length: skeletonCount }).map((_, i) => (
        <div
          key={`skeleton-${i}`}
          aria-hidden="true"
          className="overflow-hidden rounded-[22px] border border-white/10 bg-[#07130c]"
        >
          <div className="project-skeleton aspect-[16/10]" />
          <div className="space-y-3 px-5 pb-6 pt-5">
            <div className="project-skeleton h-5 w-2/3 rounded-full" />
            <div className="project-skeleton h-3.5 w-1/2 rounded-full" />
            <div className="flex gap-1.5 pt-1">
              <div className="project-skeleton h-6 w-16 rounded-full" />
              <div className="project-skeleton h-6 w-20 rounded-full" />
              <div className="project-skeleton h-6 w-14 rounded-full" />
            </div>
            <div className="project-skeleton mt-2 h-4 w-3/4 rounded-full" />
          </div>
        </div>
      ))}
    </>
  );

  const heading = (
    <div className={isHome ? "" : "max-w-2xl"}>
      <p className="eyebrow">My Projects</p>
      <h2 className="font-display mt-4 text-4xl font-bold leading-[1.1] text-white sm:text-5xl">
        Some of my
        <span className="block text-[#2ee66b]">Best Work</span>
      </h2>
      <p className="mt-4 max-w-[420px] text-[15px] leading-7 text-zinc-300">
        A collection of projects that showcase my skills and passion for
        development.
      </p>
      {showAllProjectsButton && (
        <Link href="/projects" className="btn-outline-green mt-7">
          View All Projects <ArrowRight size={17} aria-hidden="true" />
        </Link>
      )}
    </div>
  );

  return (
    <section id="projects" className="relative overflow-hidden px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
      <div
        ref={ref}
        className="reveal neon-panel relative mx-auto max-w-[1360px] rounded-[36px] px-6 py-12 sm:px-10 lg:rounded-[48px] lg:px-14 lg:py-16"
      >
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#2ee66b]/8 blur-[100px]" aria-hidden="true" />
        {isHome ? (
          <div className="relative grid items-center gap-10 xl:grid-cols-[320px_1fr]">
            {heading}
            <div
              className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              aria-busy={isLoading || undefined}
            >
              {isLoading && skeletonCards}
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id || index}
                  project={project}
                  index={index}
                  onViewDetails={(p) => {
                    setSelectedProject(p);
                    setIsModalOpen(true);
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="relative">
            {heading}
            <div
              className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              aria-busy={isLoading || undefined}
            >
              {isLoading && skeletonCards}
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id || index}
                  project={project}
                  index={index}
                  onViewDetails={(p) => {
                    setSelectedProject(p);
                    setIsModalOpen(true);
                  }}
                />
              ))}
            </div>
            <p className="mt-10 text-center text-sm text-zinc-400">
              More source code and experiments on{" "}
              <a
                href="https://github.com/fuadalmaimun"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#57f287] hover:text-white"
              >
                my GitHub profile
              </a>
              .
            </p>
          </div>
        )}
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Projects;
