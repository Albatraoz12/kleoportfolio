import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import projects from "@/app/utils/projects";
import { gloock } from "@/fonts/fonts";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  // Wraps around, so the first and last projects link to each other
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  // Empty strings are hidden until the content is filled in
  const details = [
    { label: "Role", text: project.Role },
    { label: "Responsibilities", text: project.Responsibilities },
    { label: "Tools", text: project.Tools },
  ].filter((detail) => detail.text);

  return (
    <main
      data-theme="dark"
      className="w-full px-4 md:px-14 pt-[88px] md:pt-[114px]"
    >
      <section className="grid gap-12 lg:grid-cols-2 lg:items-center lg:min-h-[calc(100vh-300px)]">
        <figure className="flex justify-center">
          <Image
            className="w-full max-w-[610px]"
            height={914}
            width={610}
            src={project.introImg || project.cardImage}
            alt={project.title}
            priority
          />
        </figure>
        <article className="w-full max-w-[640px] mx-auto">
          <h1
            className={`${gloock.className} mb-10 lg:mb-16 text-center text-3xl lg:text-4xl text-balance`}
          >
            {project.sideTitle || project.title}
          </h1>
          {project.Introduction && (
            <p className="text-base md:text-lg xl:text-xl leading-relaxed">
              {project.Introduction}
            </p>
          )}
          <dl className="mt-12 lg:mt-16 flex flex-col gap-5 text-base md:text-lg">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="font-bold">{detail.label}:</dt>
                <dd>{detail.text}</dd>
              </div>
            ))}
          </dl>
        </article>
      </section>
      <nav
        aria-label="Projects"
        className="flex justify-between gap-6 border-t border-cream/30 mt-8 pt-6"
      >
        <Link href={`/work/${previous.slug}`} className="group py-2">
          <span className="block text-sm whitespace-nowrap">
            <span aria-hidden="true">&larr; </span>Previous project
          </span>
          <span
            className={`${gloock.className} block text-lg md:text-xl lg:text-2xl underline-offset-8 group-hover:underline`}
          >
            {previous.title}
          </span>
        </Link>
        <Link href={`/work/${next.slug}`} className="group py-2 text-right">
          <span className="block text-sm whitespace-nowrap">
            Next project<span aria-hidden="true"> &rarr;</span>
          </span>
          <span
            className={`${gloock.className} block text-lg md:text-xl lg:text-2xl underline-offset-8 group-hover:underline`}
          >
            {next.title}
          </span>
        </Link>
      </nav>
    </main>
  );
};

export default page;
