import Link from "next/link";
import type { Work } from "@/lib/projects";
import { ProjectArt } from "./project-art";
import { Arrow } from "./marks";
import { T } from "./text";
export function ProjectCard({ project }: { project: Work }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project-card print-${project.slug}`}
    >
      <div className="project-card-image">
        <ProjectArt slug={project.slug} />
        <span className="project-open glass">
          <Arrow diagonal />
        </span>
      </div>
      <div className="project-card-info">
        <div>
          <h3><span className="project-number">{project.number} /</span> {project.name}</h3>
          <p>
            <T {...project.category} />
          </p>
        </div>
        <span className="platform">
          {typeof project.platform === "string" ? project.platform : <T {...project.platform} />}
        </span>
      </div>
    </Link>
  );
}
