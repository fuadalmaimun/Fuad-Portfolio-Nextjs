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
  const [projectsList, setProjectsList] = useState(() =>
    sortProjectsByDisplayOrder(initialProjects || projectsData)
  );
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!initialProjects) {
      fetch("/api/public/projects")
        .then((r) => (r.ok ? r.json() : null))
        .then((res) => {
          if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
            setProjectsList(sortProjectsByDisplayOrder(res.data));
          }
        })
        .catch(() => {});
    }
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

  const visibleProjects = limit ? projectsList.slice(0, limit) : projectsList;
  const isHome = Boolean(limit);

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
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
