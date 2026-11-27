"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  HardHat,
  Monitor,
  PartyPopper,
  Tractor,
  Truck,
} from "lucide-react";

const Categories = () => {
  const reduceMotion = useReducedMotion();

  const categories = [
    {
      name: "Construction Equipment",
      description: "Tools for builds, repairs, and renovations.",
      icon: HardHat,
      color: "bg-orange-100 text-orange-600",
    },
    {
      name: "Photography Equipment",
      description: "Cameras and accessories for your next shoot.",
      icon: Camera,
      color: "bg-violet-100 text-violet-600",
    },
    {
      name: "Vehicles & Transportation",
      description: "Equipment to help move people and goods.",
      icon: Truck,
      color: "bg-blue-100 text-blue-600",
    },
    {
      name: "Agriculture Equipment",
      description: "Practical equipment for farms and gardens.",
      icon: Tractor,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      name: "Electronics",
      description: "Technology for work, learning, and creativity.",
      icon: Monitor,
      color: "bg-cyan-100 text-cyan-700",
    },
    {
      name: "Event Equipment",
      description: "Essentials for celebrations and gatherings.",
      icon: PartyPopper,
      color: "bg-rose-100 text-rose-600",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
            Explore by category
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Whatever the plan,
            <br />
            find your equipment.
          </h2>
        </div>

        <Link
          href="/all-equipment"
          className="group inline-flex items-center gap-2 text-sm font-bold text-stone-900 hover:text-amber-700"
        >
          Browse all equipment
          <ArrowUpRight
            size={18}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
          />
        </Link>
      </motion.div>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.name}
              initial={reduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: reduceMotion ? 0 : index * 0.06,
              }}
              whileHover={reduceMotion ? {} : { y: -5 }}
              className="h-full"
            >
              <Link
                href={{
                  pathname: "/all-equipment",
                  query: { category: category.name },
                }}
                className="group flex h-full flex-col rounded-3xl border border-stone-200 bg-white p-6 transition-colors hover:border-amber-400 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex size-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none ${category.color}`}
                  >
                    <Icon size={28} strokeWidth={1.8} />
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="text-stone-400 transition-colors group-hover:text-amber-700"
                  />
                </div>

                <h3 className="mt-6 text-lg font-bold">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm leading-7 text-stone-600">
                  {category.description}
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;