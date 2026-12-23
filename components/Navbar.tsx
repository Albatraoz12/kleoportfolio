"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LinkedInLink from "@/components/LinkedInLink";
import { gloock } from "@/fonts/fonts";

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    {
      name: "Work",
      url: "/",
      isActive: pathname === "/" || pathname.startsWith("/work"),
    },
    {
      name: "Contact",
      url: "/contact",
      isActive: pathname === "/contact",
    },
  ];

  return (
    <nav
      onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
      className="relative top-0 inset-x-0 z-20 flex justify-between items-center h-[88px] md:h-[114px] px-4 md:px-14 bg-transparent"
    >
      <Link href="/" className={`${gloock.className} text-base md:text-md`}>
        Kleopatra Emmanouil
      </Link>
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="nav-menu"
        onClick={() => setIsOpen(!isOpen)}
        className={`md:hidden relative z-10 flex size-11 items-center justify-center cursor-pointer transition-colors duration-300 ${
          isOpen ? "text-ink" : ""
        }`}
      >
        <svg
          className="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d={isOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <div
        id="nav-menu"
        data-open={isOpen}
        onClick={() => setIsOpen(false)}
        className={`${
          isOpen ? "visible opacity-100" : "invisible opacity-0 -translate-y-4"
        } fixed inset-0 flex flex-col items-center justify-start pt-32 gap-8 bg-white text-ink transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none md:visible md:static md:translate-y-0 md:flex-row md:gap-6 md:pt-0 md:bg-transparent md:text-inherit md:opacity-100 md:transition-none`}
      >
        <ul className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-6">
          {links.map((link) => (
            <li key={link.url}>
              <Link
                href={link.url}
                aria-current={link.isActive ? "page" : undefined}
                className={`text-lg md:text-sm underline-offset-8 hover:underline ${
                  link.isActive ? "underline" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <LinkedInLink />
      </div>
    </nav>
  );
};

export default Navbar;
