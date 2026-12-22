import type { Metadata } from "next";
import Image from "next/image";
import LinkedInLink from "@/components/LinkedInLink";
import { gloock } from "@/fonts/fonts";

export const metadata: Metadata = {
  title: "Contact | Kleopatra Emmanouil",
};

const EMAIL = "cleopapadopoulou@gmail.com";

export default function Contact() {
  return (
    <main className="flex flex-col md:flex-row gap-10 md:items-start mx-auto w-full max-w-[1000px] px-4 pt-[88px] md:pt-[114px]">
      <Image
        className="w-full max-w-[370px] self-center md:self-start object-cover"
        src="/IMG_1848.JPG"
        width={470}
        height={536}
        alt="A picture of Kleopatra with a smile on her face"
        priority
      />
      <article className="flex flex-col items-start gap-6 text-lg">
        <h1 className={`${gloock.className} text-3xl lg:text-[42px]`}>
          Contact
        </h1>
        <p>
          I am a UX/UI designer based in Stockholm. Passionate about
          understanding user needs and crafting exceptional interfaces. With a
          focus on continuous growth and a user-centric approach, I place the
          user at the heart of every design decision, striving to create
          captivating and delightful experiences.
        </p>
        <p>
          Get in touch at{" "}
          <a href={`mailto:${EMAIL}`} className="inline-block max-w-full underline break-words">
            {EMAIL}
          </a>
        </p>
        <a
          href="/Kleopatra Emmanouil CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          My resume
        </a>
        <LinkedInLink />
      </article>
    </main>
  );
}
