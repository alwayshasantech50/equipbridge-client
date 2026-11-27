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
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#faf8f3]">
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
                  ? "text-stone-950 underline decoration-amber-400 decoration-3 underline-offset-8"
                  : "text-stone-600 hover:text-stone-950"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <Link
            href="/login"
            className="text-sm font-bold hover:text-amber-700"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="inline-flex items-center gap-3 rounded-xl bg-stone-900 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-stone-700"
          >
            Get started
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex size-11 items-center justify-center rounded-xl border border-stone-300 lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="space-y-2 border-t border-stone-200 px-5 py-5 lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3 font-semibold hover:bg-stone-100"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/login"
            onClick={closeMenu}
            className="block rounded-xl px-4 py-3 font-semibold hover:bg-stone-100"
          >
            Log in
          </Link>

          <Link
            href="/register"
            onClick={closeMenu}
            className="block rounded-xl bg-amber-400 px-4 py-3 text-center font-bold text-stone-950"
          >
            Get started
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
