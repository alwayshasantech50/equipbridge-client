"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "All Equipment", href: "/all-equipment" },
    { name: "Why Choose Us", href: "/#why-choose-us" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#434643] text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-22 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Logo />

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`text-sm font-semibold transition-colors ${
                pathname === link.href
                  ? "text-amber-300 underline decoration-amber-300 decoration-2 underline-offset-8"
                  : "text-stone-200 hover:text-amber-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <Link
            href="/login"
            className="text-sm font-bold transition-colors hover:text-amber-300"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="group inline-flex items-center gap-3 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
          >
            Get started
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/25 transition-colors hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="space-y-2 border-t border-white/15 px-5 py-5 lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`block rounded-xl px-4 py-3 font-semibold transition-colors hover:bg-white/10 ${
                pathname === link.href ? "text-amber-300" : "text-stone-200"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/login"
            onClick={closeMenu}
            className="block rounded-xl px-4 py-3 font-semibold transition-colors hover:bg-white/10"
          >
            Log in
          </Link>

          <Link
            href="/register"
            onClick={closeMenu}
            className="block rounded-xl bg-amber-400 px-4 py-3 text-center font-bold text-stone-950 transition-colors hover:bg-amber-300"
          >
            Get started
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
