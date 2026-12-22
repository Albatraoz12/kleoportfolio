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

  const sections = [
    { heading: "Introduction", text: project.Introduction },
    { heading: "My Role", text: project.Role },
    { heading: "Impact", text: project.Impact },
    { heading: "Some of the features", text: project.Features },
  ].filter((section) => section.text);

  return (
    <main className="flex flex-col gap-20 items-center mx-auto w-full px-4 pt-[88px] md:pt-[114px] lg:max-w-[774px] xl:max-w-[1196px]">
      <section className="flex flex-col items-center text-center">
        <h1 className={`${gloock.className} my-6 text-3xl lg:text-[42px]`}>
          {project.sideTitle ?? project.title}
        </h1>
        <Image
          height={914}
          width={610}
          src={project.introImg ?? project.cardImage}
          alt={project.title}
        />
      </section>
      {sections.map((section) => (
        <section key={section.heading} className="w-full">
          <h2 className={`${gloock.className} mb-6 text-2xl`}>
            {section.heading}
          </h2>
          <p className="text-lg">{section.text}</p>
        </section>
      ))}
      {project.Images?.map((image) => (
        <section key={image.image} className="w-full">
          <h2 className={`${gloock.className} mb-6 text-2xl`}>{image.title}</h2>
          <figure className="flex justify-center">
            <Image height={914} width={610} src={image.image} alt={image.title} />
          </figure>
        </section>
      ))}
    </main>
  );
};

export default page;
