import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/app/interface/Project";
import { gloock } from "@/fonts/fonts";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block aspect-[4/3]"
    >
      <Image
        src={project.cardImage}
        alt=""
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-contain mix-blend-multiply"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <span
        className={`${gloock.className} absolute inset-0 flex justify-center items-center px-4 text-center text-3xl lg:text-[42px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100`}
      >
        {project.title}
      </span>
    </Link>
  );
};

export default ProjectCard;
