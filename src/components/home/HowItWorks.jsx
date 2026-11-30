"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, PackageCheck, Search } from "lucide-react";

const HowItWorks = () => {
  const reduceMotion = useReducedMotion();

  const steps = [
    {
      number: "01",
      title: "Find your equipment",
      description:
        "Explore equipment by category, location, and price. Check the details and rental terms to find the right fit.",
      icon: Search,
      color: "bg-sky-100 text-sky-700",
    },
    {
      number: "02",
      title: "Choose dates. Book it.",
      description:
        "Select your rental dates and quantity, check availability, and complete your payment securely.",
      icon: CalendarDays,
      color: "bg-violet-100 text-violet-700",
    },
    {
      number: "03",
      title: "Put your plans in motion",
      description:
        "Use your equipment, track your booking from your dashboard, and return it according to the rental terms.",
      icon: PackageCheck,
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl scroll-mt-28 px-5 py-12 sm:px-8 lg:py-20"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
          How it works
        </p>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          From browsing to doing.
          <br />
          In three simple steps.
        </h2>

        <p className="mt-5 leading-7 text-stone-600">
          Spend less time figuring out rentals and more time bringing your plans
          to life.
        </p>
      </motion.div>

      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <motion.li
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              whileHover={reduceMotion ? {} : { y: -5 }}
              className="group rounded-3xl border border-stone-200 bg-white p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex size-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none ${step.color}`}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </span>

                <span
                  aria-hidden="true"
                  className="text-4xl font-extrabold tracking-tight text-stone-200"
                >
                  {step.number}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-bold">{step.title}</h3>

              <p className="mt-3 text-sm leading-7 text-stone-600">
                {step.description}
              </p>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
};

export default HowItWorks;
