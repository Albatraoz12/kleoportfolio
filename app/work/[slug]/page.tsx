import Image from "next/image";
import { notFound } from "next/navigation";
import projects from "@/app/utils/projects";
import { gloock } from "@/fonts/fonts";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  // Empty strings are hidden until the content is filled in
  const details = [
    { label: "Role", text: project.Role },
    { label: "Responsibilities", text: project.Responsibilities },
    { label: "Tools", text: project.Tools },
  ].filter((detail) => detail.text);

  const sections = [
    { heading: "My Role", text: project.MyRole },
    { heading: "Impact", text: project.Impact },
    { heading: "Some of the features", text: project.Features },
  ].filter((section) => section.text);

  return (
    <main
      data-theme="dark"
      className="w-full px-4 md:px-14 pt-[88px] md:pt-[114px]"
    >
      <section className="grid gap-12 lg:grid-cols-2 lg:items-center lg:min-h-[calc(100vh-114px)]">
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
            className={`${gloock.className} mb-10 lg:mb-16 text-center text-3xl lg:text-[42px]`}
          >
            {project.sideTitle || project.title}
          </h1>
          {project.Introduction && (
            <p className="text-lg lg:text-[26px] leading-snug">
              {project.Introduction}
            </p>
          )}
          <dl className="mt-12 lg:mt-16 flex flex-col gap-5">
            {details.map((detail) => (
              <div key={detail.label}>
                <dt className="font-bold">{detail.label}:</dt>
                <dd>{detail.text}</dd>
              </div>
            ))}
          </dl>
        </article>
      </section>
      <div className="flex flex-col gap-20 mx-auto mt-20 max-w-[774px] empty:hidden">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className={`${gloock.className} mb-6 text-2xl`}>
              {section.heading}
            </h2>
            <p className="text-lg">{section.text}</p>
          </section>
        ))}
        {project.Images.map((image) => (
          <section key={image.image}>
            <h2 className={`${gloock.className} mb-6 text-2xl`}>
              {image.title}
            </h2>
            <figure className="flex justify-center">
              <Image
                height={914}
                width={610}
                src={image.image}
                alt={image.title}
              />
            </figure>
          </section>
        ))}
      </div>
    </main>
  );
};

export default page;
