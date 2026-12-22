"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LinkedInLink from "@/components/LinkedInLink";
import { gloock } from "@/fonts/fonts";

const Navbar = () => {
  const pathname = usePathname();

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
    <nav className="fixed top-0 inset-x-0 z-20 flex justify-between items-center h-[88px] md:h-[114px] px-4 md:px-14 bg-transparent">
      <Link href="/" className={`${gloock.className} text-base md:text-xl`}>
        Kleopatra Emmanouil
      </Link>
      <div className="flex items-center gap-3 md:gap-6">
        <ul className="flex items-center gap-3 md:gap-6">
          {links.map((link) => (
            <li key={link.url}>
              <Link
                href={link.url}
                aria-current={link.isActive ? "page" : undefined}
                className={`text-sm md:text-base underline-offset-8 hover:underline ${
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
