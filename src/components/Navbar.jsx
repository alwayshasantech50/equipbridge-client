"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import UserMenu from "@/components/UserMenu";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "All Equipment",
    href: "/all-equipment",
  },
  {
    name: "Why Choose Us",
    href: "/#why-choose-us",
  },
];

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#343b35] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex min-h-22 items-center justify-between gap-3">
          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`text-sm font-semibold transition-colors hover:text-amber-300 ${
                  pathname === link.href ? "text-amber-300" : "text-stone-200"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <UserMenu />

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/20 transition-colors hover:bg-white/10 lg:hidden"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="space-y-1 border-t border-white/10 py-4 lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  pathname === link.href
                    ? "bg-white/10 text-amber-300"
                    : "text-stone-200 hover:bg-white/10 hover:text-amber-300"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
