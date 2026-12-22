import ProjectCard from "@/components/ProjectCard";
import projects from "./utils/projects";

export default function Home() {
  return (
    <main className="px-4 md:px-14 pt-[88px] md:pt-[114px]">
      <h1 className="sr-only">Work</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </main>
  );
}
