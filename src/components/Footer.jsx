import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";

const Footer = () => {
  return (
    <footer className="bg-[#2d302d] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Logo />

            <p className="mt-5 max-w-sm text-sm leading-7 text-stone-300">
              Great projects start with the right equipment. Find what you need,
              rent it your way, and make it happen.
            </p>
          </div>

          <div className="md:justify-self-end">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              Make room for your next big idea
            </p>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Own less. Do more.
            </h2>

            <Link
              href="/all-equipment"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-200"
            >
              Explore equipment
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EquipBridge. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="/" className="hover:text-white">
              Home
            </Link>

            <Link href="/all-equipment" className="hover:text-white">
              All Equipment
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
