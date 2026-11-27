"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Search,
  Shapes,
  Sparkles,
} from "lucide-react";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold">
              <Sparkles size={15} className="text-amber-700" />
              Less ownership. More possibilities.
            </div>

            <h1 className="mt-7 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl xl:text-7xl">
              Big <span className="text-amber-700">ideas.</span>
              <br />
              The right{" "}
              <span className="text-amber-700">equipment.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-stone-600 sm:text-lg">
              Find equipment for construction, agriculture, photography,
              electronics, transportation, and events—all in one place.
              Choose what you need, set your rental period, and turn
              your plans into action.
            </p>

            <form
              action="/all-equipment"
              method="GET"
              className="mt-8 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
                <Search
                  size={21}
                  aria-hidden="true"
                  className="shrink-0 text-stone-400"
                />

                <label htmlFor="hero-search" className="sr-only">
                  Search equipment by name or location
                </label>

                <input
                  id="hero-search"
                  name="search"
                  type="search"
                  placeholder="What do you need to rent?"
                  className="h-11 min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-stone-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
              >
                Find equipment
                <ArrowUpRight size={18} />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-600">
              <span className="font-semibold">Popular:</span>

              <Link
                href="/all-equipment?search=camera"
                className="underline decoration-stone-300 underline-offset-4 hover:text-stone-950"
              >
                Cameras
              </Link>

              <Link
                href="/all-equipment?search=drill"
                className="underline decoration-stone-300 underline-offset-4 hover:text-stone-950"
              >
                Power tools
              </Link>

              <Link
                href="/all-equipment?search=projector"
                className="underline decoration-stone-300 underline-offset-4 hover:text-stone-950"
              >
                Projectors
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative pb-5 pr-4 sm:pb-7 sm:pr-7"
          >
            <div className="absolute bottom-0 right-0 h-3/4 w-3/4 rounded-4xl bg-amber-300" />

            <div className="group relative overflow-hidden rounded-4xl bg-stone-200">
              <Image
                src="/images/hero-equipment.jpg"
                alt="Equipment available for rent through EquipBridge"
                width={1000}
                height={1100}
                loading="eager"
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="h-[380px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none sm:h-[480px] lg:h-[550px]"
              />

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="text-xs font-medium uppercase tracking-widest text-amber-300">
                  Create without limits
                </p>

                <p className="mt-3 max-w-xs text-3xl font-bold leading-tight">
                  Your next great idea starts here.
                </p>

                <Link
                  href="/all-equipment"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-amber-300"
                >
                  Explore the collection
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-stone-200 pt-6 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Shapes size={18} className="text-amber-700" />
            One marketplace. Endless possibilities.
          </p>

          <Link
            href="/all-equipment"
            className="inline-flex items-center gap-2 font-bold text-stone-900 hover:text-amber-700"
          >
            Discover equipment
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;