"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

const navItems = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Projects",
    href: "/projects",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
      <nav className="relative flex items-center gap-2 rounded-full border border-neutral-800 bg-black/80 p-2 backdrop-blur-md">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative"
            >
              {/* ACTIVE PILL */}
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              {/* TEXT */}
              <span
                className={`relative z-10 block px-5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "text-black"
                    : "text-white hover:text-neutral-300"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}