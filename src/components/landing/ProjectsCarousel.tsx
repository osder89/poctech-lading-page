"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { projects } from "@/data/site";

export function ProjectsCarousel() {
  const [paused, setPaused] = useState(false);
  const items = useMemo(() => [...projects, ...projects], []);

  return (
    <div className="projects-carousel" aria-label="Carrusel de proyectos hechos">
      <div className="projects-carousel-header">
        <div className="project-counter">
          <strong>{projects.length}</strong>
          <span>trabajos destacados</span>
        </div>
        <div className="carousel-actions" aria-hidden>
          <button type="button" onClick={() => setPaused((value) => !value)}>
            {paused ? "Continuar" : "Pausar"}
          </button>
          <span>
            <ArrowLeft size={16} />
            <ArrowRight size={16} />
          </span>
        </div>
      </div>

      <div
        className="projects-viewport"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={`projects-track ${paused ? "is-paused" : ""}`}>
          {items.map((project, index) => {
            return (
              <article className="project-slide" key={`${project.title}-${index}`}>
                <div className="project-visual">
                  <Image
                    src={project.image}
                    alt={`Captura del proyecto ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 90vw, 430px"
                    className="object-cover"
                  />
                </div>
                <div className="project-slide-body">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <strong>{project.result}</strong>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
