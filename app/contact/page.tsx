import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Kleopatra Emmanouil",
};

export default function Contact() {
  return (
    <main className="flex flex-col items-center gap-10 mx-auto w-full max-w-[1000px] px-4 pt-[88px] md:pt-[114px]">
      <h1 className="sr-only">Contact</h1>
      <Image
        className="w-full max-w-[420px] h-auto aspect-3/4 object-cover"
        src="/IMG_1848.JPG"
        // Intrinsic size of the 4:3 source, so the portrait crop stays sharp
        width={747}
        height={560}
        alt="A picture of Kleopatra with a smile on her face"
        priority
      />
      <div className="flex max-w-[560px] flex-col items-center gap-4 text-center text-lg">
        <p>
          Kleopatra Emmanouil is a Stockholm-based Product Designer, passionate
          about understanding user needs and crafting exceptional interfaces.
          With a focus on continuous growth and a user-centric approach, she
          places the users at the heart of every design decision, striving to
          create captivating and delightful experiences.
        </p>
        <a
          href="/Kleopatra Emmanouil CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-base underline"
        >
          My resume
        </a>
      </div>
      <ContactForm />
    </main>
  );
}
